<?php
declare(strict_types=1);

/** Shared helpers for the Visit Jimma backend: storage, database and limits. */

ini_set('display_errors', '0');
date_default_timezone_set('UTC');

function storage_dir(): string
{
    return getenv('VISIT_JIMMA_STORAGE') ?: __DIR__ . '/storage';
}

/** Settings written by setup.php, or null before the first setup. */
function config(): ?array
{
    $file = storage_dir() . '/config.php';
    return is_file($file) ? require $file : null;
}

function db(): PDO
{
    static $db = null;
    if ($db) return $db;

    $db = new PDO('sqlite:' . storage_dir() . '/site.sqlite', null, null, [
        PDO::ATTR_ERRMODE => PDO::ERRMODE_EXCEPTION,
        PDO::ATTR_DEFAULT_FETCH_MODE => PDO::FETCH_ASSOC,
    ]);
    $db->exec('PRAGMA busy_timeout = 4000');
    $db->exec('
        CREATE TABLE IF NOT EXISTS messages (
            id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL,
            subject TEXT NOT NULL, message TEXT NOT NULL,
            done INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS trips (
            id INTEGER PRIMARY KEY AUTOINCREMENT, name TEXT NOT NULL, email TEXT NOT NULL,
            arrival TEXT NOT NULL, days INTEGER NOT NULL, people INTEGER NOT NULL,
            places TEXT NOT NULL, notes TEXT NOT NULL,
            done INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS reviews (
            id INTEGER PRIMARY KEY AUTOINCREMENT, place TEXT NOT NULL, name TEXT NOT NULL,
            rating INTEGER NOT NULL, comment TEXT NOT NULL,
            approved INTEGER NOT NULL DEFAULT 0, created_at TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS tours (
            id INTEGER PRIMARY KEY AUTOINCREMENT, place TEXT NOT NULL, title TEXT NOT NULL,
            file TEXT NOT NULL UNIQUE, created_at TEXT NOT NULL);
        CREATE TABLE IF NOT EXISTS hits (kind TEXT NOT NULL, visitor TEXT NOT NULL, at INTEGER NOT NULL);
        CREATE INDEX IF NOT EXISTS hits_lookup ON hits (kind, visitor, at);
    ');
    return $db;
}

function query(string $sql, array $values = []): PDOStatement
{
    $statement = db()->prepare($sql);
    $statement->execute($values);
    return $statement;
}

function insert(string $table, array $row): void
{
    $row['created_at'] = gmdate('Y-m-d H:i:s');
    $columns = array_keys($row);
    query(
        "INSERT INTO $table (" . implode(', ', $columns) . ') VALUES (:' . implode(', :', $columns) . ')',
        $row,
    );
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
    return (int) query(
        'SELECT COUNT(*) FROM hits WHERE kind = ? AND visitor = ? AND at > ?',
        [$kind, visitor_key(), time() - $seconds],
    )->fetchColumn();
}

function add_hit(string $kind): void
{
    query('DELETE FROM hits WHERE at < ?', [time() - 86400]);
    query('INSERT INTO hits (kind, visitor, at) VALUES (?, ?, ?)', [$kind, visitor_key(), time()]);
}
