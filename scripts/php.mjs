/**
 * Runs PHP with what the backend needs, so php.ini does not have to be edited.
 *   npm run api         start the backend on port 8000
 *   npm run api:setup   connect MongoDB and choose the admin password
 */
import { execFileSync, spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const php = process.env.PHP_BIN || 'php'
const ask = (code) => execFileSync(php, ['-r', code], { encoding: 'utf8' }).trim()

const options = ['-d', 'upload_max_filesize=40M', '-d', 'post_max_size=42M']
let info
try {
  info = JSON.parse(ask(
    'echo json_encode(["binary" => PHP_BINARY, "version" => PHP_MAJOR_VERSION . "." . PHP_MINOR_VERSION, "threads" => PHP_ZTS ? "ts" : "nts", "missing" => array_values(array_filter(["mbstring", "openssl", "mongodb"], fn($x) => !extension_loaded($x)))]);',
  ))
} catch {
  console.error('PHP was not found. Install PHP 8.1 or newer, open a new terminal and try again.')
  process.exit(1)
}

// Looks next to PHP first, then in api/ext for files added by hand.
const folders = [join(dirname(info.binary), 'ext'), join(root, 'api', 'ext')]
for (const name of info.missing) {
  const file = folders.map((folder) => join(folder, `php_${name}.dll`)).find(existsSync)
  if (file) options.push('-d', `extension="${file}"`)
  else {
    console.error(`PHP is missing its "${name}" extension (this is PHP ${info.version} ${info.threads}).`)
    console.error('The steps are in api/README.md under "Start it on your computer".')
    process.exit(1)
  }
}

const port = process.env.API_PORT || 8000
const task = process.argv[2] === 'setup' ? ['api/setup.php'] : ['-S', `localhost:${port}`, '-t', 'api', 'api/router.php']
spawn(php, [...options, ...task], { cwd: root, stdio: 'inherit' }).on('exit', (code) => process.exit(code ?? 0))
