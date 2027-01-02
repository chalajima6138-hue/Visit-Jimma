<?php
declare(strict_types=1);

/** Public JSON API used by the website. Admin pages live in admin.php. */

require __DIR__ . '/lib.php';

const MAX_BODY = 20000;
const POSTS_PER_HOUR = 6;

header('X-Content-Type-Options: nosniff');

function respond(int $status, array $body): never
{
    http_response_code($status);
    header('Content-Type: application/json; charset=utf-8');
    header('Cache-Control: no-store');
    echo json_encode($body, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_INVALID_UTF8_SUBSTITUTE);
    exit;
}

/** Reads the JSON body. Asking for JSON also stops other sites posting plain forms here. */
function body(): array
{
    if (!str_starts_with($_SERVER['CONTENT_TYPE'] ?? '', 'application/json')) respond(415, ['error' => 'Send JSON.']);
    $raw = (string) file_get_contents('php://input', false, null, 0, MAX_BODY + 1);
    if (strlen($raw) > MAX_BODY) respond(413, ['error' => 'That is too long to send.']);
    $data = json_decode($raw, true);
    if (!is_array($data)) respond(400, ['error' => 'The form could not be read.']);
    // Hidden field that people never see. Bots fill it in, and get a polite nothing.
    if (!empty($data['website'])) respond(201, ['ok' => true]);
    return $data;
}

function text(array $data, string $key): string
{
    $value = $data[$key] ?? '';
    return is_string($value) && mb_check_encoding($value, 'UTF-8') ? trim($value) : '';
}

function whole(array $data, string $key): int
{
    return filter_var($data[$key] ?? null, FILTER_VALIDATE_INT) ?: 0;
}

/** Checks a list of [field, passes, message] and stops with the messages that failed. */
function check(array $rules): void
{
    $errors = [];
    foreach ($rules as [$field, $passes, $message]) {
        if (!$passes) $errors[$field] ??= $message;
    }
    if ($errors) respond(422, ['errors' => $errors]);
}

function between(string $value, int $min, int $max): bool
{
    $length = mb_strlen($value);
    return $length >= $min && $length <= $max;
}

function person_rules(string $name, string $email): array
{
    return [
        ['name', between($name, 2, 80), 'Enter your name, up to 80 characters.'],
        ['email', strlen($email) <= 200 && filter_var($email, FILTER_VALIDATE_EMAIL), 'Enter an email address, like name@example.com.'],
    ];
}

function save(string $table, array $row): never
{
    if (hit_count('post', 3600) >= POSTS_PER_HOUR) {
        respond(429, ['error' => 'You have sent several forms already. Try again in an hour.']);
    }
    insert($table, $row);
    add_hit('post');
    respond(201, ['ok' => true]);
}

function list_tours(): never
{
    $tours = [];
    foreach (query('SELECT id, place, title, file FROM tours ORDER BY place, id') as $tour) {
        $tours[] = ['id' => $tour['id'], 'place' => $tour['place'], 'title' => $tour['title'], 'src' => '/api/360/' . $tour['file']];
    }
    respond(200, ['tours' => $tours]);
}

function send_tour_file(string $name): never
{
    $known = query('SELECT file FROM tours WHERE file = ?', [$name])->fetchColumn();
    $path = storage_dir() . '/360/' . $known;
    if (!$known || !is_file($path)) respond(404, ['error' => 'Not found.']);
    $types = ['jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp'];
    header('Content-Type: ' . $types[pathinfo($known, PATHINFO_EXTENSION)]);
    header('Content-Length: ' . filesize($path));
    header('Cache-Control: public, max-age=31536000, immutable');
    readfile($path);
    exit;
}

function list_reviews(): never
{
    $place = is_string($_GET['place'] ?? null) ? $_GET['place'] : '';
    $summary = query('SELECT COUNT(*) AS count, AVG(rating) AS average FROM reviews WHERE approved = 1 AND place = ?', [$place])->fetch();
    respond(200, [
        'count' => (int) $summary['count'],
        'average' => $summary['average'] === null ? null : round((float) $summary['average'], 1),
        'reviews' => query(
            'SELECT id, name, rating, comment, substr(created_at, 1, 10) AS date FROM reviews
             WHERE approved = 1 AND place = ? ORDER BY id DESC LIMIT 30',
            [$place],
        )->fetchAll(),
    ]);
}

function add_message(): never
{
    $data = body();
    $row = ['name' => text($data, 'name'), 'email' => text($data, 'email'), 'subject' => text($data, 'subject'), 'message' => text($data, 'message')];
    check([
        ...person_rules($row['name'], $row['email']),
        ['subject', between($row['subject'], 3, 150), 'Enter a subject of 3 to 150 characters.'],
        ['message', between($row['message'], 10, 4000), 'Write a message of 10 to 4,000 characters.'],
    ]);
    save('messages', $row);
}

function add_trip(): never
{
    $data = body();
    $name = text($data, 'name');
    $email = text($data, 'email');
    $notes = text($data, 'notes');
    $arrival = text($data, 'arrival');
    $date = DateTimeImmutable::createFromFormat('!Y-m-d', $arrival);
    $days = whole($data, 'days');
    $people = whole($data, 'people');
    $chosen = is_array($data['places'] ?? null) ? array_filter($data['places'], 'is_string') : [];
    $chosen = array_values(array_intersect(array_keys(places()), $chosen));
    check([
        ['places', $chosen !== [], 'Choose at least one place.'],
        // One day of slack, because the visitor's today can be behind UTC.
        ['arrival', $date && $date->format('Y-m-d') === $arrival && $date >= new DateTimeImmutable('yesterday') && $date <= new DateTimeImmutable('+3 years'), 'Choose a date from today onwards.'],
        ['days', $days >= 1 && $days <= 60, 'Enter 1 to 60 days.'],
        ['people', $people >= 1 && $people <= 100, 'Enter 1 to 100 people.'],
        ...person_rules($name, $email),
        ['notes', between($notes, 0, 2000), 'Keep your notes under 2,000 characters.'],
    ]);
    save('trips', compact('name', 'email', 'arrival', 'days', 'people', 'notes') + ['places' => implode(',', $chosen)]);
}

function add_review(): never
{
    $data = body();
    $row = ['place' => text($data, 'place'), 'name' => text($data, 'name'), 'rating' => whole($data, 'rating'), 'comment' => text($data, 'comment')];
    check([
        ['place', isset(places()[$row['place']]), 'We do not know that place.'],
        ['rating', $row['rating'] >= 1 && $row['rating'] <= 5, 'Choose 1 to 5 stars.'],
        ['name', between($row['name'], 2, 80), 'Enter your name, up to 80 characters.'],
        ['comment', between($row['comment'], 10, 1500), 'Write 10 to 1,500 characters.'],
    ]);
    save('reviews', $row);
}

try {
    $path = (string) preg_replace('~^.*?/api(?=/|$)~', '', (string) parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH));
    $route = $_SERVER['REQUEST_METHOD'] . ' ' . rtrim($path, '/');

    if (!config()) respond(503, ['error' => 'The site is not set up yet. Run: php api/setup.php']);
    if (preg_match('~^GET /360/([a-z0-9-]+\.(?:jpg|png|webp))$~', $route, $match)) send_tour_file($match[1]);

    match ($route) {
        'GET /tours' => list_tours(),
        'GET /reviews' => list_reviews(),
        'POST /messages' => add_message(),
        'POST /trips' => add_trip(),
        'POST /reviews' => add_review(),
        default => respond(404, ['error' => 'Not found.']),
    };
} catch (Throwable $error) {
    error_log((string) $error);
    respond(500, ['error' => 'Something went wrong on our side. Try again later.']);
}
