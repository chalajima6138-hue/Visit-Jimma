<?php
/** Used only by PHP's own server during development. Apache uses .htaccess. */
$path = rtrim((string) parse_url($_SERVER['REQUEST_URI'], PHP_URL_PATH), '/');
require __DIR__ . (in_array($path, ['/api/admin', '/api/admin.php'], true) ? '/admin.php' : '/index.php');
