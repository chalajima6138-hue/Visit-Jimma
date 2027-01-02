<?php
declare(strict_types=1);

/** Public JSON API used by the website. Admin pages live in admin.php. */

require __DIR__ . '/lib.php';

const MAX_BODY = 20000;
const POSTS_PER_HOUR = 6;
const WRONG_LOOKUPS = 10;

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

function save(string $collection, array $row, array $reply = []): never
{
    if (hit_count('post', 3600) >= POSTS_PER_HOUR) {
        respond(429, ['error' => 'You have sent several forms already. Try again in an hour.']);
    }
    insert($collection, $row);
    add_hit('post');
    respond(201, ['ok' => true] + $reply);
}

function list_tours(): never
{
    $tours = array_map(
        fn($tour) => ['id' => (string) $tour['_id'], 'place' => $tour['place'], 'title' => $tour['title'], 'src' => '/api/360/' . $tour['file']],
        find('tours', [], ['sort' => ['place' => 1, '_id' => 1]]),
    );
    respond(200, ['tours' => $tours]);
}

function send_tour_file(string $name): never
{
    $path = find_one('tours', ['file' => $name]) ? local_file($name) : null;
    if (!$path) respond(404, ['error' => 'Not found.']);
    $types = ['jpg' => 'image/jpeg', 'png' => 'image/png', 'webp' => 'image/webp'];
    header('Content-Type: ' . $types[pathinfo($name, PATHINFO_EXTENSION)]);
    header('Content-Length: ' . filesize($path));
    header('Cache-Control: public, max-age=31536000, immutable');
    readfile($path);
    exit;
}

function list_reviews(): never
{
    $place = is_string($_GET['place'] ?? null) ? $_GET['place'] : '';
    $shown = ['place' => $place, 'approved' => true];
    $summary = command([
        'aggregate' => 'reviews',
        'pipeline' => [['$match' => $shown], ['$group' => ['_id' => null, 'count' => ['$sum' => 1], 'average' => ['$avg' => '$rating']]]],
        'cursor' => new stdClass(),
    ])[0] ?? null;
    respond(200, [
        'count' => $summary['count'] ?? 0,
        'average' => $summary ? round($summary['average'], 1) : null,
        'reviews' => array_map(fn($review) => [
            'id' => (string) $review['_id'],
            'name' => $review['name'],
            'rating' => $review['rating'],
            'comment' => $review['comment'],
            'date' => $review['created_at']->toDateTime()->format('Y-m-d'),
        ], find('reviews', $shown, ['sort' => ['_id' => -1], 'limit' => 30])),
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
    save('messages', $row + ['done' => false]);
}

/** Easy to read aloud: no 0, O, 1, I or L. */
function booking_code(): string
{
    $letters = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
    $code = '';
    for ($i = 0; $i < 8; $i++) $code .= $letters[random_int(0, strlen($letters) - 1)];
    return "JM-$code";
}

function add_booking(): never
{
    $data = body();
    $name = text($data, 'name');
    $email = text($data, 'email');
    $phone = text($data, 'phone');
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
        ['phone', $phone === '' || preg_match('~^\+?[0-9 ()./-]{6,30}$~', $phone), 'Enter a phone number, like +251 91 234 5678.'],
        ['notes', between($notes, 0, 2000), 'Keep your notes under 2,000 characters.'],
    ]);
    $code = booking_code();
    save(
        'bookings',
        compact('code', 'name', 'email', 'phone', 'arrival', 'days', 'people', 'notes')
            + ['places' => $chosen, 'status' => 'waiting', 'reply' => ''],
        ['code' => $code],
    );
}

/** Shows a booking to someone who knows both its number and the email it was made with. */
function find_booking(): never
{
    $data = body();
    $code = preg_replace('~[^A-Z0-9]~', '', strtoupper(text($data, 'code')));
    $email = text($data, 'email');
    check([
        ['code', preg_match('~^(JM)?[A-Z0-9]{8}$~', $code), 'Enter the number you were given, like JM-ABCD2345.'],
        ['email', $email !== '', 'Enter the email you booked with.'],
    ]);
    if (hit_count('lookup', 900) >= WRONG_LOOKUPS) {
        respond(429, ['error' => 'Too many tries. Wait 15 minutes and try again.']);
    }
    $booking = find_one('bookings', ['code' => 'JM-' . substr($code, -8)]);
    if (!$booking || mb_strtolower($booking['email']) !== mb_strtolower($email)) {
        add_hit('lookup');
        check([['code', false, 'We found no booking with this number and email.']]);
    }
    respond(200, ['booking' => array_intersect_key(
        $booking,
        array_flip(['code', 'places', 'arrival', 'days', 'people', 'status', 'reply']),
    )]);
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
    save('reviews', $row + ['approved' => false]);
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
        'POST /bookings' => add_booking(),
        'POST /bookings/find' => find_booking(),
        'POST /reviews' => add_review(),
        default => respond(404, ['error' => 'Not found.']),
    };
} catch (Throwable $error) {
    error_log((string) $error);
    respond(500, ['error' => 'Something went wrong on our side. Try again later.']);
}
