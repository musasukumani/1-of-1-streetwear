const fs = require("fs");
const { spawnSync } = require("child_process");

const [, , blueprintPath, teamId] = process.argv;
const apiKey = process.env.MAKE_API_KEY;
const zone = process.env.MAKE_ZONE || "eu2.make.com";

if (!blueprintPath || !teamId) {
  console.error("Usage: node make\\templates\\create-scenario-from-blueprint.cjs <blueprint-path> <team-id>");
  process.exit(1);
}

if (!apiKey) {
  console.error("Set MAKE_API_KEY first. Do not save it inside this file.");
  process.exit(1);
}

const blueprint = fs.readFileSync(blueprintPath, "utf8");
const scheduling = JSON.stringify({
  type: "immediately",
  maximum_runs_per_minute: 100
});

const result = spawnSync(
  "make-cli",
  [
    "scenarios",
    "create",
    `--team-id=${teamId}`,
    `--scheduling=${scheduling}`,
    `--blueprint=${blueprint}`,
    "--confirmed",
    `--zone=${zone}`,
    `--api-key=${apiKey}`
  ],
  {
    stdio: "inherit",
    shell: true
  }
);

process.exit(result.status ?? 1);
