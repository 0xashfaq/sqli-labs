<?php
/*
 * PHP 7 / PHP 8 compatibility layer for SQLI-LABS.
 *
 * The labs were written against the legacy ext/mysql API (mysql_*), which was
 * removed in PHP 7.0, and against get_magic_quotes_gpc(), removed in PHP 8.0.
 * This file re-implements those functions on top of mysqli so the original
 * lesson code (and its intentionally vulnerable behaviour) keeps working
 * unchanged on modern PHP.
 *
 * It is loaded from db-creds.inc, which every lesson includes, and is safe to
 * include multiple times.
 */

// PHP 8.1+ makes mysqli throw exceptions on SQL errors by default. The labs
// rely on errors being returned (error-based injection, "or die(...)"), so
// restore the classic behaviour.
if (function_exists('mysqli_report')) {
    mysqli_report(MYSQLI_REPORT_OFF);
}

// PHP 8 turned many former notices (undefined variable / array key) into
// warnings, which would be printed into the lesson pages. Only ever *remove*
// bits so pages that already call error_reporting(0) stay silent.
error_reporting(error_reporting() & ~(E_WARNING | E_NOTICE | E_DEPRECATED | E_USER_DEPRECATED));

if (!function_exists('mysql_connect')) {

    if (!defined('MYSQL_ASSOC')) define('MYSQL_ASSOC', MYSQLI_ASSOC);
    if (!defined('MYSQL_NUM'))   define('MYSQL_NUM',   MYSQLI_NUM);
    if (!defined('MYSQL_BOTH'))  define('MYSQL_BOTH',  MYSQLI_BOTH);

    $GLOBALS['__sqli_labs_link'] = null;
    $GLOBALS['__sqli_labs_connect_error'] = '';

    // Resolve the link to use: an explicit one, or the last opened link
    // (ext/mysql semantics).
    function __sqli_labs_link($link = null)
    {
        if ($link instanceof mysqli) {
            return $link;
        }
        return $GLOBALS['__sqli_labs_link'] ?? null;
    }

    function mysql_connect($server = null, $username = null, $password = null, $new_link = false, $client_flags = 0)
    {
        $server = $server ?? ini_get('mysqli.default_host');
        $port = null;
        $socket = null;
        // ext/mysql accepted "host:port" or "host:/path/to/socket".
        if (is_string($server) && substr_count($server, ':') === 1) {
            list($h, $p) = explode(':', $server, 2);
            if ($p !== '' && $p[0] === '/') {
                $socket = $p;
            } elseif (ctype_digit($p)) {
                $port = (int) $p;
            }
            $server = $h;
        }
        $link = @mysqli_connect($server, $username, $password, '', $port, $socket);
        if (!$link) {
            $GLOBALS['__sqli_labs_connect_error'] = (string) mysqli_connect_error();
            return false;
        }
        $GLOBALS['__sqli_labs_connect_error'] = '';
        $GLOBALS['__sqli_labs_link'] = $link;
        return $link;
    }

    function mysql_pconnect($server = null, $username = null, $password = null, $client_flags = 0)
    {
        return mysql_connect($server, $username, $password);
    }

    function mysql_select_db($database_name, $link_identifier = null)
    {
        $link = __sqli_labs_link($link_identifier);
        return $link ? mysqli_select_db($link, $database_name) : false;
    }

    function mysql_query($query, $link_identifier = null)
    {
        $link = __sqli_labs_link($link_identifier);
        return $link ? mysqli_query($link, $query) : false;
    }

    function mysql_error($link_identifier = null)
    {
        $link = __sqli_labs_link($link_identifier);
        if (!$link) {
            return $GLOBALS['__sqli_labs_connect_error'];
        }
        return mysqli_error($link);
    }

    function mysql_errno($link_identifier = null)
    {
        $link = __sqli_labs_link($link_identifier);
        return $link ? mysqli_errno($link) : (int) mysqli_connect_errno();
    }

    // ext/mysql returned false (with a warning) when handed a non-result;
    // mysqli throws a TypeError, so guard every result-taking function.
    function mysql_fetch_array($result, $result_type = MYSQLI_BOTH)
    {
        if (!($result instanceof mysqli_result)) return false;
        $row = mysqli_fetch_array($result, $result_type);
        return $row === null ? false : $row;
    }

    function mysql_fetch_assoc($result)
    {
        if (!($result instanceof mysqli_result)) return false;
        $row = mysqli_fetch_assoc($result);
        return $row === null ? false : $row;
    }

    function mysql_fetch_row($result)
    {
        if (!($result instanceof mysqli_result)) return false;
        $row = mysqli_fetch_row($result);
        return $row === null ? false : $row;
    }

    function mysql_num_rows($result)
    {
        return ($result instanceof mysqli_result) ? mysqli_num_rows($result) : false;
    }

    function mysql_free_result($result)
    {
        if ($result instanceof mysqli_result) {
            mysqli_free_result($result);
            return true;
        }
        return false;
    }

    function mysql_affected_rows($link_identifier = null)
    {
        $link = __sqli_labs_link($link_identifier);
        return $link ? mysqli_affected_rows($link) : -1;
    }

    function mysql_insert_id($link_identifier = null)
    {
        $link = __sqli_labs_link($link_identifier);
        return $link ? mysqli_insert_id($link) : false;
    }

    function mysql_real_escape_string($unescaped_string, $link_identifier = null)
    {
        $link = __sqli_labs_link($link_identifier);
        if (!$link) {
            return mysql_escape_string($unescaped_string);
        }
        return mysqli_real_escape_string($link, (string) $unescaped_string);
    }

    // Charset-unaware escaping, exactly like the removed mysql_escape_string().
    function mysql_escape_string($unescaped_string)
    {
        return strtr((string) $unescaped_string, array(
            "\\"   => "\\\\",
            "\0"   => "\\0",
            "\n"   => "\\n",
            "\r"   => "\\r",
            "'"    => "\\'",
            '"'    => '\\"',
            "\x1a" => "\\Z",
        ));
    }

    function mysql_close($link_identifier = null)
    {
        $link = __sqli_labs_link($link_identifier);
        if (!$link) return false;
        if ($link === $GLOBALS['__sqli_labs_link']) {
            $GLOBALS['__sqli_labs_link'] = null;
        }
        return mysqli_close($link);
    }
}

// Magic quotes no longer exist; they are always "off".
if (!function_exists('get_magic_quotes_gpc')) {
    function get_magic_quotes_gpc()
    {
        return false;
    }
}
