<?php
declare(strict_types=1);

/** Sets or changes the admin password. Run in a terminal: php api/setup.php */

if (PHP_SAPI !== 'cli') {
    http_response_code(404);
    exit;
}

require __DIR__ . '/lib.php';

echo 'Choose an admin password (at least 10 characters): ';
$password = trim((string) fgets(STDIN));
if (strlen($password) < 10) {
    fwrite(STDERR, "\nThat is too short. Nothing was changed.\n");
    exit(1);
}

$dir = storage_dir();
if (!is_dir("$dir/360")) mkdir("$dir/360", 0775, true);

$settings = [
    'admin_hash' => password_hash($password, PASSWORD_DEFAULT),
    'secret' => config()['secret'] ?? bin2hex(random_bytes(32)),
];
file_put_contents("$dir/config.php", "<?php\nreturn " . var_export($settings, true) . ";\n", LOCK_EX);
db();
echo "\nDone. Sign in at /api/admin\n";
