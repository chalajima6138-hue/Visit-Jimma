# Visit Jimma backend

Plain PHP 8.1 or newer with SQLite. It stores messages, trip requests, reviews
and 360° pictures. There is nothing else to install.

## Start it on your computer

1. Run `npm install`.
2. Run `npm run api:setup` once and choose the admin password.
3. Run `npm run api` in one terminal and `npm run dev` in another.
4. Open the site at http://localhost:5173 and the admin page at
   http://localhost:5173/api/admin.

If PHP is not found, open a new terminal, or set `PHP_BIN` to the full path of
`php.exe`.

## Add a 360° picture

Open the admin page, choose "360° pictures", pick the place and upload. The
picture must be a JPG, PNG or WebP that is exactly twice as wide as it is tall,
at least 2000 pixels wide and under 40 MB. 6000 × 3000 JPG is a good size. It
shows on the 360° page, on the place's own page and on the home page.

## Put it online

The site needs hosting that runs PHP with the `pdo_sqlite` and `mbstring`
extensions. Hosting for static files only will show the pages, but the forms,
reviews and 360° views will not work.

1. Run `npm run build`.
2. Upload everything inside `dist/` to the public folder of the host.
3. Upload the `api/` folder next to it, without the files inside `api/storage/`
   from your own computer, apart from `.htaccess`.
4. Run `php api/setup.php` on the host to choose the admin password.
5. Use HTTPS, and check that `/api/storage/site.sqlite` does not open in a
   browser.

`api/storage/` must be writable by PHP and closed to visitors. The `.htaccess`
files do this on Apache. On other servers, send `/api/*` to `api/index.php`,
`/api/admin` to `api/admin.php`, block `api/storage/`, and send every other
unknown address to `index.html`. You can also keep the data outside the public
folder by setting `VISIT_JIMMA_STORAGE` to another folder.

Back up `api/storage/`. It holds every message, review and 360° picture.
