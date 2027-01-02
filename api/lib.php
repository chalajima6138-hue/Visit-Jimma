<?php
declare(strict_types=1);

/** Shared helpers for the Visit Jimma backend: storage, MongoDB and limits. */

use MongoDB\BSON\{Binary, ObjectId, UTCDateTime};
use MongoDB\Driver\{BulkWrite, Command, Manager, Query};

ini_set('display_errors', '0');
date_default_timezone_set('UTC');

const TYPE_MAP = ['root' => 'array', 'document' => 'array', 'array' => 'array'];
const CHUNK = 8 * 1024 * 1024; // MongoDB keeps at most 16 MB in one document

/** Holds the settings file and copies of the 360° pictures. */
function storage_dir(): string
{
    return getenv('VISIT_JIMMA_STORAGE') ?: __DIR__ . '/storage';
}

/** Settings written by setup.php, or null before the first setup. */
function config(): ?array
{
    $file = storage_dir() . '/config.php';
    $config = is_file($file) ? require $file : null;
    return isset($config['mongodb']) ? $config : null;
}

/** The driver puts the whole address, password included, in its message. Never let that reach a log. */
function connect(string $address): Manager
{
    try {
        return new Manager($address, ['serverSelectionTimeoutMS' => 5000, 'serverSelectionTryOnce' => false]);
    } catch (MongoDB\Driver\Exception\InvalidArgumentException) {
        throw new RuntimeException('The MongoDB address is not valid.');
    }
}

function db(): Manager
{
    static $db = null;
    return $db ??= connect(getenv('MONGODB_URI') ?: config()['mongodb']);
}

function db_name(): string
{
    return getenv('MONGODB_DB') ?: 'visit_jimma';
}

function command(array $command): array
{
    $cursor = db()->executeCommand(db_name(), new Command($command));
    $cursor->setTypeMap(TYPE_MAP);
    return $cursor->toArray();
}

function find(string $collection, array $filter = [], array $options = []): array
{
    $cursor = db()->executeQuery(db_name() . '.' . $collection, new Query($filter, $options));
    $cursor->setTypeMap(TYPE_MAP);
    return $cursor->toArray();
}

function find_one(string $collection, array $filter): ?array
{
    return find($collection, $filter, ['limit' => 1])[0] ?? null;
}

function total(string $collection, array $filter): int
{
    return (int) command(['count' => $collection, 'query' => (object) $filter])[0]['n'];
}

function write(string $collection, callable $fill): void
{
    $bulk = new BulkWrite();
    $fill($bulk);
    db()->executeBulkWrite(db_name() . '.' . $collection, $bulk);
}

function insert(string $collection, array $row): void
{
    write($collection, fn($bulk) => $bulk->insert($row + ['created_at' => new UTCDateTime()]));
}

function update(string $collection, ObjectId $id, array $change): void
{
    write($collection, fn($bulk) => $bulk->update(['_id' => $id], $change));
}

function remove(string $collection, array $filter): void
{
    write($collection, fn($bulk) => $bulk->delete($filter));
}

/** An id from a form, or null when it is not one. */
function object_id(mixed $value): ?ObjectId
{
    return is_string($value) && preg_match('~^[a-f0-9]{24}$~', $value) ? new ObjectId($value) : null;
}

function create_indexes(): void
{
    $indexes = [
        'bookings' => ['key' => ['code' => 1], 'name' => 'code', 'unique' => true],
        'reviews' => ['key' => ['place' => 1, 'approved' => 1], 'name' => 'place'],
        'tours' => ['key' => ['file' => 1], 'name' => 'file', 'unique' => true],
        'files' => ['key' => ['file' => 1, 'part' => 1], 'name' => 'part', 'unique' => true],
        // MongoDB removes these by itself after a day.
        'hits' => ['key' => ['at' => 1], 'name' => 'expire', 'expireAfterSeconds' => 86400],
    ];
    foreach ($indexes as $collection => $index) command(['createIndexes' => $collection, 'indexes' => [$index]]);
}

/** Pictures live in the database, so they are safe on hosts that empty their disk. */
function save_file(string $name, string $path): void
{
    $source = fopen($path, 'rb');
    try {
        for ($part = 0; ($bytes = (string) stream_get_contents($source, CHUNK)) !== ''; $part++) {
            insert('files', ['file' => $name, 'part' => $part, 'bytes' => new Binary($bytes, Binary::TYPE_GENERIC)]);
        }
    } catch (Throwable $error) {
        remove('files', ['file' => $name]);
        throw $error;
    } finally {
        fclose($source);
    }
}

/** Path of a copy on this server, fetched from the database the first time. */
function local_file(string $name): ?string
{
    $dir = storage_dir() . '/360';
    if (is_file("$dir/$name")) return "$dir/$name";
    if (!is_dir($dir)) mkdir($dir, 0775, true);

    // Written under another name first, so nobody is ever sent half a picture.
    $draft = tempnam($dir, 'new');
    $target = fopen($draft, 'wb');
    for ($part = 0; $chunk = find_one('files', ['file' => $name, 'part' => $part]); $part++) {
        fwrite($target, $chunk['bytes']->getData());
    }
    fclose($target);
    if ($part > 0 && rename($draft, "$dir/$name")) return "$dir/$name";
    unlink($draft);
    return null;
}

/** slug => name of every place, exported from src/data/destinations.js. */
function places(): array
{
    static $places = null;
    return $places ??= json_decode((string) file_get_contents(__DIR__ . '/places.json'), true, 8, JSON_THROW_ON_ERROR);
}

/** The address is stored only as a keyed hash, and only for a day. */
function visitor_key(): string
{
    return hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', config()['secret'] ?? 'not-set-up');
}

function hit_count(string $kind, int $seconds): int
{
    $since = new UTCDateTime((time() - $seconds) * 1000);
    return total('hits', ['kind' => $kind, 'visitor' => visitor_key(), 'at' => ['$gt' => $since]]);
}

function add_hit(string $kind): void
{
    write('hits', fn($bulk) => $bulk->insert(['kind' => $kind, 'visitor' => visitor_key(), 'at' => new UTCDateTime()]));
}
