const { spawnSync } = require('child_process');

const apiKey = process.argv[2];
if (!apiKey) {
  console.error('Usage: node make-cli-runner.cjs <MAKE_API_KEY>');
  process.exit(1);
}

const cli = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules\\@makehq\\cli\\dist\\index.js';
const args = [
  cli,
  'credential-requests',
  'create-by-credentials',
  '--name',
  'My VS Code Make Connection',
  '--team-id',
  '1143204',
  '--keys',
  JSON.stringify([{ type: 'basicauth' }]),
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
