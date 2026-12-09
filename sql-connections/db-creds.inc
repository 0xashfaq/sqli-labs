<?php

// PHP 7/8 compatibility (mysql_* functions, magic quotes, mysqli error mode).
require_once __DIR__ . '/mysql-compat.php';

//give your mysql connection username n password
// Values can be overridden with environment variables (used by the Docker image).
$dbuser = getenv('DB_USER') !== false ? getenv('DB_USER') : 'root';
$dbpass = getenv('DB_PASS') !== false ? getenv('DB_PASS') : '';
$dbname = "security";
$host   = getenv('DB_HOST') !== false ? getenv('DB_HOST') : 'localhost';
$dbname1 = "challenges";



?>
