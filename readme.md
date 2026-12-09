README
================

> **Credit:** SQLI-LABS was created by **Audi-1 (Dhakkan)** — original project:
> https://github.com/Audi-1/sqli-labs. All lessons, the database and the
> learning material are their work. This fork only ports the labs to PHP 8,
> adds a Docker image and gives the pages a new UI; the lessons and their
> vulnerabilities are unchanged.

**Warning:** this application is intentionally vulnerable. Run it only on your
own machine (the commands below bind it to 127.0.0.1) and never on a public server.

Quick start with Docker:

    git clone -b php8-docker https://github.com/0xashfaq/sqli-labs.git
    cd sqli-labs
    docker compose up -d
    # open http://localhost:8080/

| Home page | Lesson 1 — UNION injection | Lesson 5 — error-based injection |
|---|---|---|
| ![Home page](docs/screenshots/home.png) | ![Lesson 1](docs/screenshots/less-1-union.png) | ![Lesson 5](docs/screenshots/less-5-error.png) |

================
SQLI-LABS is a platform to learn SQLI 
Following labs are covered for GET and POST scenarios:

1. Error Based Injections (Union Select)
	1. String
	2. Intiger
2. Error Based Injections (Double Injection Based)

3. BLIND Injections:
	1.Boolian Based
	2.Time Based
4. Update Query Injection.
5. Insert Query Injections.
6. Header Injections.
	1.Referer based.
	2.UserAgent based.
	3.Cookie based.
7. Second Order Injections
8. Bypassing WAF
	1. Bypassing Blacklist filters
		Stripping comments
		Stripping OR & AND
		Stripping SPACES and COMMENTS
		Stripping UNION & SELECT
	2. Impidence mismatch
9. Bypass addslashes()
10. Bypassing mysql_real_escape_string. (under special conditions)
11. Stacked SQL injections.
12. Secondary channel extraction

========================================================================================
Running on modern PHP (PHP 7.x / 8.x) and Docker:

The labs were written for the old mysql_* API, which PHP 7 removed. The file
sql-connections/mysql-compat.php re-implements mysql_*, mysql_escape_string()
and get_magic_quotes_gpc() on top of mysqli, and turns off PHP 8.1's mysqli
exceptions. Every lesson still shows SQL errors, so all the injection
techniques keep working. db-creds.inc loads this file automatically. You need
the PHP mysqli extension (php-mysql package).

Docker (Apache + PHP 8.4 + MariaDB in one container, database is set up automatically):

    docker build -t sqli-labs:php8 .
    docker run -d --name sqli-labs -p 127.0.0.1:8080:80 -v sqli-labs-db:/var/lib/mysql sqli-labs:php8
    # or: docker compose up -d

Then browse to http://localhost:8080/ . The database credentials inside the
container are root/toor (set with the DB_USER / DB_PASS environment variables).

========================================================================================
Install Instructions:

1. Unzip the contents inside the apache folder, for example under /var/www
2. This will create a folder sql-labs under it. else you can use git command from within /var/www folder.
/var/www folder and then use following command> git clone https://github.com/Audi-1/sqli-labs.git sqli-labs
3. Open the file "db-creds.inc" which is under sql-connections folder inside the sql-labs folder.
4. Update your MYSQL database username and password.(default for Backtrack are used root:toor)
5. From your browser access the sql-labs folder to load index.html
6. Click on the link setup/resetDB to create database, create tables and populate Data.
7. Labs ready to be used, click on lesson number to open the lesson page.
8. Enjoy the labs

==========================================================================================

Corrosponding walkthrough video tutorials and explainations can be found at:

1. http://dummy2dummies.blogspot.com 
2. http://www.securitytube.net/user/Audi
3. https://www.facebook.com/sqlilabs

you can also find the read along book at https://leanpub.com/SQLI-LABS, work is under process.

==========================================================================================

Challenge Section added:
Less-54 to Less - 61 special challenge lessons added to repository for testing skills learnt from the other Lab lessons.

==========================================================================================


