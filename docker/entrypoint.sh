#!/bin/sh
set -e

DB_USER="${DB_USER:-root}"
DB_PASS="${DB_PASS:-toor}"

mkdir -p /run/mysqld && chown mysql:mysql /run/mysqld

if [ ! -d /var/lib/mysql/mysql ]; then
    echo "[sqli-labs] Initialising MariaDB data directory..."
    mariadb-install-db --user=mysql --datadir=/var/lib/mysql >/dev/null
fi

echo "[sqli-labs] Starting MariaDB..."
mariadbd-safe --user=mysql --datadir=/var/lib/mysql >/dev/null 2>&1 &

i=0
until mariadb-admin --protocol=socket ping >/dev/null 2>&1 \
   || mariadb-admin -h 127.0.0.1 -u"$DB_USER" -p"$DB_PASS" ping >/dev/null 2>&1; do
    i=$((i+1))
    if [ "$i" -ge 60 ]; then echo "[sqli-labs] MariaDB did not start" >&2; exit 1; fi
    sleep 1
done

# Configure the account PHP uses (only possible while root still has socket auth, i.e. first run).
if mariadb --protocol=socket -uroot -e 'SELECT 1' >/dev/null 2>&1; then
    mariadb --protocol=socket -uroot <<SQL
CREATE USER IF NOT EXISTS '${DB_USER}'@'localhost' IDENTIFIED BY '${DB_PASS}';
CREATE USER IF NOT EXISTS '${DB_USER}'@'127.0.0.1' IDENTIFIED BY '${DB_PASS}';
ALTER USER '${DB_USER}'@'localhost' IDENTIFIED BY '${DB_PASS}';
ALTER USER '${DB_USER}'@'127.0.0.1' IDENTIFIED BY '${DB_PASS}';
GRANT ALL PRIVILEGES ON *.* TO '${DB_USER}'@'localhost' WITH GRANT OPTION;
GRANT ALL PRIVILEGES ON *.* TO '${DB_USER}'@'127.0.0.1' WITH GRANT OPTION;
FLUSH PRIVILEGES;
SQL
fi

# Create and populate the lab databases on first start (same as clicking "Setup/reset Database").
if ! mariadb -h 127.0.0.1 -u"$DB_USER" -p"$DB_PASS" -e 'USE security' >/dev/null 2>&1; then
    echo "[sqli-labs] Creating lab databases..."
    (cd /var/www/html/sql-connections && php setup-db.php >/dev/null)
fi

echo "[sqli-labs] Ready on http://localhost/"
exec docker-php-entrypoint "$@"
