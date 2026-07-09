const { spawnSync } = require('child_process');

const apiKey = process.argv[2];
if (!apiKey) {
  console.error('Usage: node make/create-email-credential-request.cjs <MAKE_API_KEY>');
  process.exit(1);
}

const cli = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules\\@makehq\\cli\\dist\\index.js';
const credentials = [
  {
    appName: 'email',
    appVersion: 7,
    appModules: ['ActionSendEmail:account']
  }
];

const args = [
  cli,
  'credential-requests',
  'create',
  '--name',
  '1 OF 1 Owner Email Notifications',
  '--description',
  'Authorize an email account so Make can notify the owner when a Drop Assistant restock alert is saved.',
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
