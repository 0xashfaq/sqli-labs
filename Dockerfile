# SQLI-LABS on modern PHP (8.4) + Apache + MariaDB, all in one container.
FROM php:8.4-apache

RUN apt-get update \
 && DEBIAN_FRONTEND=noninteractive apt-get install -y --no-install-recommends mariadb-server \
 && rm -rf /var/lib/apt/lists/* \
 && docker-php-ext-install mysqli

COPY docker/php.ini      /usr/local/etc/php/conf.d/sqli-labs.ini
COPY docker/mariadb.cnf  /etc/mysql/mariadb.conf.d/99-sqli-labs.cnf
COPY docker/entrypoint.sh /usr/local/bin/sqli-labs-entrypoint
COPY . /var/www/html/

# Lessons write a result.txt log next to their index.php.
RUN chmod +x /usr/local/bin/sqli-labs-entrypoint \
 && rm -rf /var/www/html/docker /var/www/html/Dockerfile \
 && chown -R www-data:www-data /var/www/html \
 && echo "ServerName localhost" > /etc/apache2/conf-enabled/servername.conf

ENV DB_HOST=127.0.0.1 \
    DB_USER=root \
    DB_PASS=toor

EXPOSE 80
VOLUME ["/var/lib/mysql"]
ENTRYPOINT ["sqli-labs-entrypoint"]
CMD ["apache2-foreground"]
