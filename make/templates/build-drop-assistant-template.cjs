const fs = require("fs");
const path = require("path");

const configPath = process.argv[2] || path.join(__dirname, "drop-assistant-template.config.example.json");
const templatePath = path.join(__dirname, "drop-assistant-template.blueprint.json");

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

const config = readJson(configPath);
const template = readJson(templatePath);

const replacements = {
  __SCENARIO_NAME__: config.scenarioName,
  __WEBHOOK_ID__: config.webhookId,
  __WEBHOOK_LABEL__: config.webhookLabel,
  __DATASTORE_ID__: config.dataStoreId,
  __BRAND_NAME__: config.brandName,
  __SHOP_URL__: config.shopUrl
};

for (const [key, value] of Object.entries(replacements)) {
  if (value === undefined || value === null || value === "") {
    throw new Error(`Missing required config value for ${key}`);
  }
}

function replacePlaceholders(value) {
  if (Array.isArray(value)) {
    return value.map(replacePlaceholders);
  }

  if (value && typeof value === "object") {
    return Object.fromEntries(
      Object.entries(value).map(([key, child]) => [key, replacePlaceholders(child)])
    );
  }

  if (typeof value !== "string") {
    return value;
  }

  if (Object.prototype.hasOwnProperty.call(replacements, value)) {
    return replacements[value];
  }

  return Object.entries(replacements).reduce((text, [key, replacement]) => {
    return text.split(key).join(String(replacement));
  }, value);
}

const blueprint = replacePlaceholders(template);
const outputPath = path.resolve(process.cwd(), config.output || "make/generated/drop-assistant-blueprint.json");

fs.mkdirSync(path.dirname(outputPath), { recursive: true });
fs.writeFileSync(outputPath, `${JSON.stringify(blueprint, null, 2)}\n`);

console.log(`Drop Assistant blueprint created: ${outputPath}`);
