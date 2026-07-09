const { spawnSync } = require('child_process');

const apiKey = process.argv[2];
if (!apiKey) {
  console.error('Usage: node make/create-google-sheets-credential-request.cjs <MAKE_API_KEY>');
  process.exit(1);
}

const cli = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules\\@makehq\\cli\\dist\\index.js';
const credentials = [
  {
    appName: 'google-sheets',
    appVersion: 2,
    appModules: ['addRow']
  }
];

const args = [
  cli,
  'credential-requests',
  'create',
  '--name',
  '1 OF 1 Google Sheets Restock List',
  '--description',
  'Authorize Google Sheets so the Drop Assistant can add restock alert leads to the owner waitlist.',
  '--team-id',
  '1143204',
  '--credentials',
  JSON.stringify(credentials),
  '--zone',
  'eu2.make.com',
  '--api-key',
  apiKey,
  '--output',
  'json'
];

const result = spawnSync(process.execPath, args, {
  encoding: 'utf8',
  shell: false
});

if (result.stdout) process.stdout.write(result.stdout);
if (result.stderr) process.stderr.write(result.stderr);
if (result.error) console.error(result.error.message);

process.exit(result.status ?? 1);
