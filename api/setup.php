<?php
declare(strict_types=1);

/** Connects the database and sets the admin password. Run in a terminal: php api/setup.php */

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

require __DIR__ . '/lib.php';

function ask(string $question): string
{
    echo $question;
    return trim((string) fgets(STDIN));
}

function stop(string $reason): never
{
    fwrite(STDERR, "\n$reason Nothing was changed.\n");
    exit(1);
}

if (!extension_loaded('mongodb')) stop('PHP needs its "mongodb" extension. See api/README.md.');

$old = config() ?? [];
$keep = $old ? ', or press Enter to keep the current one' : '';

$address = ask("MongoDB connection string$keep: ") ?: ($old['mongodb'] ?? '');
if (!preg_match('~^mongodb(\+srv)?://~', $address)) stop('It should start with mongodb:// or mongodb+srv://.');

echo "Connecting...\n";
putenv("MONGODB_URI=$address");
try {
    command(['ping' => 1]);
    create_indexes();
} catch (MongoDB\Driver\Exception\AuthenticationException) {
    stop('MongoDB refused the user name or password.');
} catch (MongoDB\Driver\Exception\ConnectionException) {
    stop('MongoDB did not answer. Check the address, and that your IP address is allowed in Atlas under Network Access.');
} catch (Throwable $error) {
    stop('MongoDB refused the connection (' . ($error instanceof RuntimeException && !$error instanceof MongoDB\Driver\Exception\Exception ? $error->getMessage() : 'error ' . $error->getCode()) . '). Check the user name, password and access rights.');
}
echo "Connected.\n\n";

$password = ask('Admin password, at least 10 characters' . $keep . ': ');
if ($password === '' && !$old || $password !== '' && strlen($password) < 10) stop('That is too short.');

$dir = storage_dir();
if (!is_dir("$dir/360")) mkdir("$dir/360", 0775, true);

$settings = [
    'mongodb' => $address,
    'admin_hash' => $password === '' ? $old['admin_hash'] : password_hash($password, PASSWORD_DEFAULT),
    'secret' => $old['secret'] ?? bin2hex(random_bytes(32)),
];
if (!file_put_contents("$dir/config.php", "<?php\nreturn " . var_export($settings, true) . ";\n", LOCK_EX)) stop("The folder $dir cannot be written.");
@chmod("$dir/config.php", 0600);
echo "\nDone. Sign in at /api/admin\n";
