# Visit Jimma backend

PHP 8.1 or newer with a MongoDB Atlas cloud database. It stores messages,
bookings, reviews and 360° pictures.

## Create the cloud database

1. Sign up at https://www.mongodb.com/atlas and create a free cluster.
2. Under Database Access, add a user with a strong password and the
   "Read and write to any database" role.
3. Under Network Access, add the IP address of your computer, and later the one
   of your hosting. Allowing every address (0.0.0.0/0) works too, but then the
   password is the only protection.
4. Choose Connect, then Drivers, and copy the connection string. Put the user's
   password in place of `<db_password>`. Write special characters in it the web
   way, for example `%40` for `@`.

Never put the connection string in a file that goes to GitHub. The setup below
keeps it in `api/storage/config.php`, which git ignores.

## Start it on your computer

1. Run `npm install`.
2. Add the `mongodb` extension to PHP. On Windows, download the zip for your PHP
   version from https://downloads.php.net/~windows/pecl/releases/mongodb/ and
   put `php_mongodb.dll` in `api/ext/`. `php -i` shows your version, and whether
   Thread Safety is on (ts) or off (nts). On Linux or Mac run
   `pecl install mongodb`.
3. Run `npm run api:setup`. Paste the connection string, then choose the admin
   password. Run it again to change either one.
4. Run `npm run api` in one terminal and `npm run dev` in another.
5. Open the site at http://localhost:5173 and the admin page at
   http://localhost:5173/api/admin.

If PHP is not found, open a new terminal, or set `PHP_BIN` to the full path of
`php.exe`.

## Answer bookings

Visitors book at `/book` and get a number like JM-ABCD2345. In the admin page,
under Bookings, confirm or decline each one and add a reply if you like. The
visitor sees the answer at `/my-booking` with the number and their email. The
site does not send emails or take payments, so look at the admin page often.

## Add a 360° picture

Open the admin page, choose "360° pictures", pick the place and upload. The
picture must be a JPG, PNG or WebP that is exactly twice as wide as it is tall,
at least 2000 pixels wide and under 40 MB. 6000 × 3000 JPG is a good size. It
shows on the Digital resources page, on the place's own page and on the home page.

The free Atlas cluster holds 512 MB, so about 80 pictures of 6 MB.

## Put it online

The site needs hosting that runs PHP with the `mongodb`, `openssl` and
`mbstring` extensions, and that lets PHP connect to other servers. Many cheap
shared hosts do not offer `mongodb`, so ask first. Hosting for static files only
will show the pages, but bookings, forms, reviews and your 360° views will not
work.

1. Run `npm run build`.
2. Upload everything inside `dist/` to the public folder of the host.
3. Upload the `api/` folder next to it, without `api/ext/` and without the files
   inside `api/storage/` from your own computer, apart from `.htaccess`.
4. Run `php api/setup.php` on the host. You can also give the connection string
   as the `MONGODB_URI` environment variable.
5. Use HTTPS, and check that `/api/storage/config.php` does not open in a
   browser.

`api/storage/` must be writable by PHP and closed to visitors. The `.htaccess`
files do this on Apache. On other servers, send `/api/*` to `api/index.php`,
`/api/admin` to `api/admin.php`, block `api/storage/`, and send every other
unknown address to `index.html`. You can also keep this folder outside the
public one by setting `VISIT_JIMMA_STORAGE` to another path.
