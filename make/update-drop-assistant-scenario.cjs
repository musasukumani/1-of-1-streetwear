const { spawnSync } = require('child_process');
const fs = require('fs');
const path = require('path');

const apiKey = process.argv[2];
if (!apiKey) {
  console.error('Usage: node make/update-drop-assistant-scenario.cjs <MAKE_API_KEY>');
  process.exit(1);
}

const scenarioId = '9494058';
const cli = 'C:\\Users\\Admin\\AppData\\Roaming\\npm\\node_modules\\@makehq\\cli\\dist\\index.js';
const blueprintPath = path.join(__dirname, 'drop-assistant-working-blueprint.json');
const blueprint = fs.readFileSync(blueprintPath, 'utf8');

const args = [
  cli,
  'scenarios',
  'update',
  scenarioId,
  '--name',
  '1 OF 1 Drop Assistant Automation',
  '--blueprint',
  blueprint,
  '--scheduling',
  JSON.stringify({ type: 'immediately', maximum_runs_per_minute: 100 }),
  '--zone',
  'eu2.make.com',
  '--api-key',
  apiKey,
  '--confirmed',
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
