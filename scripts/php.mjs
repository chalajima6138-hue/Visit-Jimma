/**
 * Runs PHP with what the backend needs, so php.ini does not have to be edited.
 *   npm run api         start the backend on port 8000
 *   npm run api:setup   choose the admin password
 */
import { execFileSync, spawn } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('..', import.meta.url))
const php = process.env.PHP_BIN || 'php'
const ask = (code) => execFileSync(php, ['-r', code], { encoding: 'utf8' }).trim()

let options = ['-d', 'upload_max_filesize=40M', '-d', 'post_max_size=42M']
try {
  const [binary, missing] = ask(
    'echo PHP_BINARY, "\\n", implode(",", array_filter(["pdo_sqlite", "mbstring"], fn($x) => !extension_loaded($x)));',
  ).split('\n')
  const extensions = join(dirname(binary.trim()), 'ext')
  if (missing && existsSync(extensions)) {
    options.push('-d', `extension_dir=${extensions}`, ...missing.split(',').flatMap((name) => ['-d', `extension=${name}`]))
  } else if (missing) {
    console.error(`PHP is missing: ${missing}. Turn these on in php.ini.`)
    process.exit(1)
  }
} catch {
  console.error('PHP was not found. Install PHP 8.1 or newer, open a new terminal and try again.')
  process.exit(1)
}

const port = process.env.API_PORT || 8000
const task = process.argv[2] === 'setup' ? ['api/setup.php'] : ['-S', `localhost:${port}`, '-t', 'api', 'api/router.php']
spawn(php, [...options, ...task], { cwd: root, stdio: 'inherit' }).on('exit', (code) => process.exit(code ?? 0))
