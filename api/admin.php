<?php
declare(strict_types=1);

/** Private page: answer messages and bookings, approve reviews, upload 360° pictures. */

require __DIR__ . '/lib.php';

const MAX_TRIES = 5;
const MAX_IMAGE = 40 * 1024 * 1024;
const STATUS = ['waiting' => 'Waiting for your answer', 'confirmed' => 'Confirmed', 'declined' => 'Declined'];
const TABS = ['bookings' => 'Bookings', 'messages' => 'Messages', 'reviews' => 'Reviews', 'tours' => '360° pictures'];

header("Content-Security-Policy: default-src 'none'; img-src 'self'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'; base-uri 'none'");
header('X-Content-Type-Options: nosniff');
header('Referrer-Policy: same-origin');
header('X-Robots-Tag: noindex');
header('Cache-Control: no-store');

session_name('visit_jimma_admin');
session_set_cookie_params(['httponly' => true, 'samesite' => 'Strict', 'secure' => !empty($_SERVER['HTTPS']) && $_SERVER['HTTPS'] !== 'off']);
ini_set('session.use_strict_mode', '1');
session_start();
$_SESSION['token'] ??= bin2hex(random_bytes(32));

$config = config();
$tab = array_key_exists((string) ($_GET['tab'] ?? ''), TABS) ? $_GET['tab'] : 'bookings';

function e(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

set_exception_handler(function (Throwable $error): void {
    error_log((string) $error);
    http_response_code(503);
    echo '<!doctype html><title>Visit Jimma admin</title><p>The database did not answer. Wait a moment and reload. '
        . 'If it keeps happening, check that this server is allowed in MongoDB Atlas under Network Access.';
});

/** Returns to a tab with a note, so reloading does not repeat the action. */
function finish(string $note, bool $bad = false): never
{
    global $tab;
    $_SESSION['note'] = [$note, $bad];
    header('Location: ?tab=' . $tab, true, 303);
    exit;
}

function upload_tour(): never
{
    $place = (string) ($_POST['place'] ?? '');
    $title = trim((string) ($_POST['title'] ?? ''));
    $file = $_FILES['picture'] ?? null;

    if (!isset(places()[$place])) finish('Choose a place.', true);
    if ($title === '' || mb_strlen($title) > 80) finish('Enter a short name for the view, up to 80 characters.', true);
    if (!$file || is_array($file['error']) || $file['error'] !== UPLOAD_ERR_OK) {
        $large = in_array($file['error'] ?? null, [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true);
        finish($large ? 'That picture is larger than this server allows.' : 'Choose a picture to upload.', true);
    }
    if ($file['size'] > MAX_IMAGE) finish('The picture must be under 40 MB.', true);

    // Trust the file's contents, never its name.
    $info = @getimagesize($file['tmp_name']);
    $extension = [IMAGETYPE_JPEG => 'jpg', IMAGETYPE_PNG => 'png', IMAGETYPE_WEBP => 'webp'][$info[2] ?? 0] ?? null;
    if (!$extension) finish('Use a JPG, PNG or WebP picture.', true);
    [$width, $height] = $info;
    if ($height < 1 || abs($width / $height - 2) > 0.05) {
        finish("A 360° picture must be twice as wide as it is tall. This one is $width × $height.", true);
    }
    if ($width < 2000) finish('The picture must be at least 2000 pixels wide.', true);

    $name = $place . '-' . bin2hex(random_bytes(6)) . '.' . $extension;
    save_file($name, $file['tmp_name']);
    insert('tours', ['place' => $place, 'title' => $title, 'file' => $name]);
    finish('The 360° view is now on the site.');
}

function delete_row(string $collection, MongoDB\BSON\ObjectId $id): never
{
    $tour = $collection === 'tours' ? find_one('tours', ['_id' => $id]) : null;
    remove($collection, ['_id' => $id]);
    if ($tour) {
        remove('files', ['file' => $tour['file']]);
        @unlink(storage_dir() . '/360/' . $tour['file']);
    }
    finish('Deleted.');
}

/** The visitor sees the status and the reply when they check their booking. */
function answer_booking(MongoDB\BSON\ObjectId $id): never
{
    $status = (string) ($_POST['status'] ?? '');
    $reply = trim((string) ($_POST['reply'] ?? ''));
    if (!isset(STATUS[$status])) finish('Nothing was changed.', true);
    if (mb_strlen($reply) > 1000) finish('Keep the reply under 1,000 characters.', true);
    update('bookings', $id, ['$set' => ['status' => $status, 'reply' => $reply]]);
    finish('Saved: ' . lcfirst(STATUS[$status]) . '.');
}

// When an upload is over post_max_size, PHP drops the whole form, token included.
if ($_SERVER['REQUEST_METHOD'] === 'POST' && !$_POST && (int) ($_SERVER['CONTENT_LENGTH'] ?? 0) > 0) {
    finish('That picture is larger than this server allows.', true);
}

if ($config && $_SERVER['REQUEST_METHOD'] === 'POST') {
    if (!hash_equals($_SESSION['token'], (string) ($_POST['token'] ?? ''))) finish('The page had expired. Try again.', true);
    $action = (string) ($_POST['action'] ?? '');

    if ($action === 'login') {
        if (hit_count('login', 900) >= MAX_TRIES) finish('Too many tries. Wait 15 minutes.', true);
        if (!password_verify((string) ($_POST['password'] ?? ''), $config['admin_hash'])) {
            add_hit('login');
            finish('That password is not right.', true);
        }
        session_regenerate_id(true);
        // Tied to the password, so changing it signs every device out.
        $_SESSION['admin'] = hash('sha256', $config['admin_hash']);
        $_SESSION['token'] = bin2hex(random_bytes(32));
        finish('You are signed in.');
    }
}

$signedIn = $config && hash_equals(hash('sha256', $config['admin_hash']), (string) ($_SESSION['admin'] ?? ''));

if ($signedIn && $_SERVER['REQUEST_METHOD'] === 'POST') {
    $id = object_id($_POST['id'] ?? null);
    if (!$id && !in_array($action, ['logout', 'upload'], true)) finish('Nothing was changed.', true);
    match ($action) {
        'logout' => (function () {
            unset($_SESSION['admin']);
            finish('You are signed out.');
        })(),
        'upload' => upload_tour(),
        'delete' => delete_row($tab, $id),
        'answer' => answer_booking($id),
        'toggle' => (function () use ($tab, $id) {
            $field = ['messages' => 'done', 'reviews' => 'approved'][$tab] ?? null;
            // The list around the change makes MongoDB read the old value as it writes.
            if ($field) update($tab, $id, [['$set' => [$field => ['$not' => ['$' . $field]]]]]);
            finish('Saved.');
        })(),
        default => finish('Nothing was changed.', true),
    };
}

$note = $_SESSION['note'] ?? null;
unset($_SESSION['note']);

function hidden(string $action, ?string $id = null): string
{
    return '<input type="hidden" name="token" value="' . e($_SESSION['token']) . '">'
        . '<input type="hidden" name="action" value="' . e($action) . '">'
        . ($id === null ? '' : '<input type="hidden" name="id" value="' . e($id) . '">');
}

function row_actions(array $row, ?string $toggle): string
{
    $id = (string) $row['_id'];
    return '<div class="actions">'
        . ($toggle ? '<form method="post">' . hidden('toggle', $id) . '<button>' . e($toggle) . '</button></form>' : '')
        . '<details><summary>Delete</summary><form method="post">' . hidden('delete', $id)
        . '<button class="danger">Delete for good</button></form></details></div>';
}

function when(array $row): string
{
    return $row['created_at']->toDateTime()->format('j M Y, H:i') . ' UTC';
}

$counts = $signedIn ? [
    'bookings' => total('bookings', ['status' => 'waiting']),
    'messages' => total('messages', ['done' => false]),
    'reviews' => total('reviews', ['approved' => false]),
] : [];

// What still needs an answer comes first.
$first = ['messages' => ['done' => 1], 'reviews' => ['approved' => 1], 'bookings' => ['status' => -1]][$tab] ?? [];
$rows = $signedIn ? find($tab, [], ['sort' => $first + ['_id' => -1], 'limit' => 300, 'allowDiskUse' => true]) : [];
?>
<!doctype html>
<html lang="en">
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Visit Jimma admin</title>
<style>
  * { box-sizing: border-box; }
  body { margin: 0; font: 1rem/1.55 system-ui, sans-serif; color: #14261b; background: #eef2ed; }
  header, main { max-width: 60rem; margin: auto; padding: 1.25rem; }
  header { display: flex; flex-wrap: wrap; gap: 1rem; justify-content: space-between; align-items: center; }
  h1 { font: 400 1.75rem Georgia, serif; margin: 0; } h2 { font-size: 1.125rem; margin: 0; }
  nav { display: flex; flex-wrap: wrap; gap: .5rem; margin-bottom: 1.25rem; }
  nav a { padding: .6rem 1rem; border-radius: 99px; background: #fff; color: inherit; text-decoration: none; }
  nav a[aria-current] { background: #14261b; color: #fff; }
  article, .box { background: #fff; border-radius: 10px; padding: 1.25rem; margin-bottom: 1rem; }
  article.quiet { opacity: .72; } article p { margin: .5rem 0; white-space: pre-line; overflow-wrap: anywhere; }
  a { color: #a3122a; } .meta { color: #506056; } .note { background: #1d4d31; color: #fff; padding: .8rem 1.25rem; border-radius: 10px; } .note.bad { background: #a3122a; }
  label { display: block; font-weight: 600; margin-bottom: 1rem; }
  input:not([type=hidden]), select, textarea { display: block; width: 100%; font: inherit; padding: .65rem; margin-top: .3rem; border: 1px solid #83938a; border-radius: 6px; background: #fff; }
  button, summary { font: inherit; font-weight: 600; min-height: 2.75rem; padding: .5rem 1.1rem; border-radius: 99px; border: 1px solid #14261b; background: #fff; color: #14261b; cursor: pointer; }
  button.main { background: #a3122a; border-color: #a3122a; color: #fff; } .danger { border-color: #a3122a; color: #a3122a; margin-top: .5rem; }
  .actions { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: 1rem; } summary { list-style: none; } summary::-webkit-details-marker { display: none; }
  .waiting, .declined { color: #a3122a; } .confirmed { color: #1d4d31; }
  .pano { width: 100%; aspect-ratio: 2; object-fit: cover; border-radius: 6px; } .pair { display: grid; gap: 1rem; grid-template-columns: repeat(auto-fit, minmax(17rem, 1fr)); }
  :focus-visible { outline: 2px solid #a3122a; outline-offset: 2px; }
</style>
<header>
  <h1>Visit Jimma admin</h1>
  <?php if ($signedIn): ?><form method="post"><?= hidden('logout') ?><button>Sign out</button></form><?php endif ?>
</header>
<main>
<?php if ($note): ?><p role="status" class="note<?= $note[1] ? ' bad' : '' ?>"><?= e($note[0]) ?></p><?php endif ?>

<?php if (!$config): ?>
  <div class="box"><h2>Connect the database first</h2><p>In a terminal, in the project folder, run <code>npm run api:setup</code>. Then reload this page.</p></div>

<?php elseif (!$signedIn): ?>
  <form method="post" class="box">
    <?= hidden('login') ?>
    <label>Password <input type="password" name="password" autocomplete="current-password" required autofocus></label>
    <button class="main">Sign in</button>
  </form>

<?php else: ?>
  <nav aria-label="Sections">
    <?php foreach (TABS as $key => $label): ?>
      <a href="?tab=<?= $key ?>"<?= $key === $tab ? ' aria-current="page"' : '' ?>><?= e($label) ?><?= !empty($counts[$key]) ? ' (' . (int) $counts[$key] . ')' : '' ?></a>
    <?php endforeach ?>
  </nav>

  <?php if ($tab === 'tours'): ?>
    <form method="post" enctype="multipart/form-data" class="box">
      <?= hidden('upload') ?>
      <label>Place
        <select name="place" required><option value="">Choose a place</option>
          <?php foreach (places() as $slug => $name): ?><option value="<?= e($slug) ?>"><?= e($name) ?></option><?php endforeach ?>
        </select>
      </label>
      <label>Name of this view <input name="title" maxlength="80" placeholder="Main courtyard" required></label>
      <label>360° picture, twice as wide as tall, up to 40 MB <input type="file" name="picture" accept="image/jpeg,image/png,image/webp" required></label>
      <button class="main">Upload</button>
    </form>
  <?php endif ?>

  <?php if (!$rows): ?><p class="box">Nothing here yet.</p><?php endif ?>
  <?= $tab === 'tours' ? '<div class="pair">' : '' ?>
  <?php foreach ($rows as $row): ?>
    <article<?= !empty($row['done']) || ($row['status'] ?? '') === 'declined' ? ' class="quiet"' : '' ?>>
      <?php if ($tab === 'messages'): ?>
        <h2><?= e($row['subject']) ?></h2>
        <div class="meta"><?= e($row['name']) ?>, <a href="mailto:<?= e($row['email']) ?>"><?= e($row['email']) ?></a>, <?= e(when($row)) ?></div>
        <p><?= e($row['message']) ?></p>
        <?= row_actions($row, $row['done'] ? 'Mark as not answered' : 'Mark as answered') ?>
      <?php elseif ($tab === 'bookings'): ?>
        <h2><?= e($row['name']) ?>, <?= e($row['people']) ?> <?= $row['people'] === 1 ? 'person' : 'people' ?></h2>
        <div class="meta"><strong class="<?= e($row['status']) ?>"><?= e(STATUS[$row['status']]) ?></strong>. Number <?= e($row['code']) ?>, sent <?= e(when($row)) ?></div>
        <p>Arrives <?= e(date('j F Y', strtotime($row['arrival']))) ?> for <?= e($row['days']) ?> <?= $row['days'] === 1 ? 'day' : 'days' ?>: <?= e(implode(', ', array_map(fn($slug) => places()[$slug] ?? $slug, $row['places']))) ?></p>
        <?php if ($row['notes']): ?><p><?= e($row['notes']) ?></p><?php endif ?>
        <p><a href="mailto:<?= e($row['email']) ?>?subject=<?= e(rawurlencode('Your Jimma booking ' . $row['code'])) ?>"><?= e($row['email']) ?></a><?= $row['phone'] ? ', ' . e($row['phone']) : '' ?></p>
        <form method="post">
          <?= hidden('answer', (string) $row['_id']) ?>
          <label>Reply the visitor will see (optional) <textarea name="reply" rows="2" maxlength="1000"><?= e($row['reply']) ?></textarea></label>
          <div class="actions">
            <button class="main" name="status" value="confirmed"><?= $row['status'] === 'confirmed' ? 'Save reply' : 'Confirm' ?></button>
            <button name="status" value="declined"><?= $row['status'] === 'declined' ? 'Save reply' : 'Decline' ?></button>
          </div>
        </form>
        <?= row_actions($row, null) ?>
      <?php elseif ($tab === 'reviews'): ?>
        <h2><?= e(places()[$row['place']] ?? $row['place']) ?>: <?= e($row['rating']) ?> of 5</h2>
        <div class="meta"><?= e($row['name']) ?>, <?= e(when($row)) ?>. <?= $row['approved'] ? 'Shown on the site' : 'Waiting for you' ?></div>
        <p><?= e($row['comment']) ?></p>
        <?= row_actions($row, $row['approved'] ? 'Hide from the site' : 'Show on the site') ?>
      <?php else: ?>
        <img class="pano" src="/api/360/<?= e($row['file']) ?>" alt="" loading="lazy">
        <h2><?= e($row['title']) ?></h2>
        <div class="meta"><?= e(places()[$row['place']] ?? $row['place']) ?></div>
        <?= row_actions($row, null) ?>
      <?php endif ?>
    </article>
  <?php endforeach ?>
  <?= $tab === 'tours' ? '</div>' : '' ?>
<?php endif ?>
</main>
</html>
