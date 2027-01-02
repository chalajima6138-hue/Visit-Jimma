<?php
declare(strict_types=1);

/** Private page: read messages and trip requests, approve reviews, upload 360° pictures. */

require __DIR__ . '/lib.php';

const MAX_TRIES = 5;
const MAX_IMAGE = 40 * 1024 * 1024;
const TABS = ['messages' => 'Messages', 'trips' => 'Trip requests', 'reviews' => 'Reviews', 'tours' => '360° pictures'];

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
$tab = array_key_exists((string) ($_GET['tab'] ?? ''), TABS) ? $_GET['tab'] : 'messages';

function e(mixed $value): string
{
    return htmlspecialchars((string) $value, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
}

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
    if (!move_uploaded_file($file['tmp_name'], storage_dir() . '/360/' . $name)) finish('The server could not save the picture.', true);
    insert('tours', ['place' => $place, 'title' => $title, 'file' => $name]);
    finish('The 360° view is now on the site.');
}

function delete_row(string $table, int $id): never
{
    if ($table === 'tours') {
        $name = query('SELECT file FROM tours WHERE id = ?', [$id])->fetchColumn();
        if ($name) @unlink(storage_dir() . '/360/' . $name);
    }
    query("DELETE FROM $table WHERE id = ?", [$id]);
    finish('Deleted.');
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
    $id = (int) ($_POST['id'] ?? 0);
    match ($action) {
        'logout' => (function () {
            unset($_SESSION['admin']);
            finish('You are signed out.');
        })(),
        'upload' => upload_tour(),
        'delete' => delete_row($tab, $id),
        'toggle' => (function () use ($tab, $id) {
            $column = ['messages' => 'done', 'trips' => 'done', 'reviews' => 'approved'][$tab] ?? null;
            if ($column) query("UPDATE $tab SET $column = 1 - $column WHERE id = ?", [$id]);
            finish('Saved.');
        })(),
        default => finish('Nothing was changed.', true),
    };
}

$note = $_SESSION['note'] ?? null;
unset($_SESSION['note']);

function hidden(string $action, ?int $id = null): string
{
    return '<input type="hidden" name="token" value="' . e($_SESSION['token']) . '">'
        . '<input type="hidden" name="action" value="' . e($action) . '">'
        . ($id === null ? '' : '<input type="hidden" name="id" value="' . $id . '">');
}

function row_actions(array $row, ?string $toggle): string
{
    $id = (int) $row['id'];
    return '<div class="actions">'
        . ($toggle ? '<form method="post">' . hidden('toggle', $id) . '<button>' . e($toggle) . '</button></form>' : '')
        . '<details><summary>Delete</summary><form method="post">' . hidden('delete', $id)
        . '<button class="danger">Delete for good</button></form></details></div>';
}

$counts = $signedIn ? [
    'messages' => query('SELECT COUNT(*) FROM messages WHERE done = 0')->fetchColumn(),
    'trips' => query('SELECT COUNT(*) FROM trips WHERE done = 0')->fetchColumn(),
    'reviews' => query('SELECT COUNT(*) FROM reviews WHERE approved = 0')->fetchColumn(),
] : [];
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
  input:not([type=hidden]), select { display: block; width: 100%; font: inherit; padding: .65rem; margin-top: .3rem; border: 1px solid #83938a; border-radius: 6px; background: #fff; }
  button, summary { font: inherit; font-weight: 600; min-height: 2.75rem; padding: .5rem 1.1rem; border-radius: 99px; border: 1px solid #14261b; background: #fff; color: #14261b; cursor: pointer; }
  button.main { background: #a3122a; border-color: #a3122a; color: #fff; } .danger { border-color: #a3122a; color: #a3122a; margin-top: .5rem; }
  .actions { display: flex; flex-wrap: wrap; gap: .5rem; margin-top: 1rem; } summary { list-style: none; } summary::-webkit-details-marker { display: none; }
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
  <div class="box"><h2>Set a password first</h2><p>In a terminal, in the project folder, run <code>php api/setup.php</code>. Then reload this page.</p></div>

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

  <?php $rows = query("SELECT * FROM $tab ORDER BY " . ($tab === 'tours' ? 'id DESC' : ($tab === 'reviews' ? 'approved, id DESC' : 'done, id DESC')) . ' LIMIT 300')->fetchAll() ?>
  <?php if (!$rows): ?><p class="box">Nothing here yet.</p><?php endif ?>
  <?= $tab === 'tours' ? '<div class="pair">' : '' ?>
  <?php foreach ($rows as $row): ?>
    <article<?= !empty($row['done']) ? ' class="quiet"' : '' ?>>
      <?php if ($tab === 'messages'): ?>
        <h2><?= e($row['subject']) ?></h2>
        <div class="meta"><?= e($row['name']) ?>, <a href="mailto:<?= e($row['email']) ?>"><?= e($row['email']) ?></a>, <?= e($row['created_at']) ?> UTC</div>
        <p><?= e($row['message']) ?></p>
        <?= row_actions($row, $row['done'] ? 'Mark as not answered' : 'Mark as answered') ?>
      <?php elseif ($tab === 'trips'): ?>
        <h2><?= e($row['name']) ?>, <?= e($row['people']) ?> <?= $row['people'] == 1 ? 'person' : 'people' ?></h2>
        <div class="meta">Arrives <?= e($row['arrival']) ?> for <?= e($row['days']) ?> <?= $row['days'] == 1 ? 'day' : 'days' ?>. <a href="mailto:<?= e($row['email']) ?>"><?= e($row['email']) ?></a></div>
        <p><?= e(implode(', ', array_map(fn($slug) => places()[$slug] ?? $slug, explode(',', $row['places'])))) ?></p>
        <?php if ($row['notes']): ?><p><?= e($row['notes']) ?></p><?php endif ?>
        <?= row_actions($row, $row['done'] ? 'Mark as not answered' : 'Mark as answered') ?>
      <?php elseif ($tab === 'reviews'): ?>
        <h2><?= e(places()[$row['place']] ?? $row['place']) ?>: <?= e($row['rating']) ?> of 5</h2>
        <div class="meta"><?= e($row['name']) ?>, <?= e($row['created_at']) ?> UTC. <?= $row['approved'] ? 'Shown on the site' : 'Waiting for you' ?></div>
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
