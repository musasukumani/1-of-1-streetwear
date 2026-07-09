const fs = require("fs");
const path = require("path");
const { spawnSync } = require("child_process");

const TEAM_ID = "1143204";
const SCENARIO_ID = "9494058";
const ZONE = process.env.MAKE_ZONE || "eu2.make.com";
const API_KEY = process.env.MAKE_API_KEY;
const MAKE_CLI_ENTRY = path.join(
  process.env.APPDATA || "",
  "npm",
  "node_modules",
  "@makehq",
  "cli",
  "dist",
  "index.js"
);

if (!API_KEY) {
  console.error("MAKE_API_KEY is missing. Set it in the current shell or Windows user environment first.");
  process.exit(1);
}

function make(args, options = {}) {
  const command = process.platform === "win32" && fs.existsSync(MAKE_CLI_ENTRY) ? process.execPath : "make-cli";
  const commandArgs = process.platform === "win32" && fs.existsSync(MAKE_CLI_ENTRY)
    ? [MAKE_CLI_ENTRY, ...args, `--zone=${ZONE}`, `--api-key=${API_KEY}`]
    : [...args, `--zone=${ZONE}`, `--api-key=${API_KEY}`];

  const result = spawnSync(command, commandArgs, {
    encoding: "utf8",
    windowsHide: true,
    shell: false
  });

  if (result.error) {
    console.error(result.error.message);
    process.exit(1);
  }

  if (result.status !== 0) {
    console.error(result.stderr || result.stdout || `make-cli exited with status ${result.status}`);
    process.exit(result.status || 1);
  }

  if (options.raw) return result.stdout;
  return JSON.parse(result.stdout);
}

function addStyleRoute(blueprint, dataStoreId) {
  const router = blueprint.flow.find(module => module.module === "builtin:BasicRouter");
  if (!router) throw new Error("Could not find BasicRouter in scenario blueprint.");

  router.routes = router.routes.filter(route => {
    return !route.flow.some(module => module.filter && module.filter.name === "style_discovery_events");
  });

  router.routes.push({
    flow: [
      {
        id: 8,
        module: "datastore:AddRecord",
        version: 1,
        parameters: {
          datastore: dataStoreId
        },
        filter: {
          name: "style_discovery_events",
          conditions: [
            [
              {
                a: "{{2.event}}",
                b: "style_page_viewed",
                o: "text:equal"
              }
            ],
            [
              {
                a: "{{2.event}}",
                b: "style_product_viewed",
                o: "text:equal"
              }
            ],
            [
              {
                a: "{{2.event}}",
                b: "style_recommendation_clicked",
                o: "text:equal"
              }
            ]
          ]
        },
        mapper: {
          key: "",
          overwrite: true,
          data: {
            timestamp: "{{2.timestamp}}",
            event: "{{2.event}}",
            sessionId: "{{2.sessionId}}",
            productId: "{{2.payload.productId}}",
            productName: "{{2.payload.productName}}",
            category: "{{2.payload.category}}",
            tags: "{{2.payload.tags}}",
            source: "{{2.payload.source}}",
            pageUrl: "{{2.url}}"
          }
        },
        metadata: {
          designer: {
            x: 600,
            y: 600
          },
          parameters: [
            {
              name: "datastore",
              type: "datastore",
              label: "Data store",
              required: true
            }
          ],
          restore: {
            overwrite: {
              mode: "chose"
            }
          },
          expect: [
            {
              name: "data",
              type: "collection",
              label: "Record",
              spec: [
                { name: "timestamp", type: "text", label: "Timestamp", required: true },
                { name: "event", type: "text", label: "Event", required: true },
                { name: "sessionId", type: "text", label: "Session ID", required: true },
                { name: "productId", type: "text", label: "Product ID", required: false },
                { name: "productName", type: "text", label: "Product Name", required: false },
                { name: "category", type: "text", label: "Category", required: false },
                { name: "tags", type: "text", label: "Tags", required: false },
                { name: "source", type: "text", label: "Source", required: false },
                { name: "pageUrl", type: "text", label: "Page URL", required: false }
              ]
            },
            { name: "key", type: "text", label: "Key" },
            { name: "overwrite", type: "boolean", label: "Overwrite an existing record", required: true }
          ]
        }
      },
      {
        id: 9,
        module: "gateway:WebhookRespond",
        version: 1,
        parameters: {},
        mapper: {
          status: "200",
          body: "{\n  \"handled\": true,\n  \"source\": \"make\",\n  \"feature\": \"product_discovery\"\n}",
          headers: [
            {
              key: "Content-Type",
              value: "application/json"
            }
          ]
        },
        metadata: {
          designer: {
            x: 900,
            y: 600
          },
          restore: {
            expect: {
              headers: {
                mode: "chose"
              }
            }
          },
          expect: [
            {
              name: "status",
              type: "uinteger",
              label: "Status",
              required: true,
              validate: {
                min: 100
              }
            },
            {
              name: "body",
              type: "any",
              label: "Body"
            },
            {
              name: "headers",
              type: "array",
              label: "Custom headers",
              validate: {
                maxItems: 16
              },
              spec: [
                { name: "key", type: "text", label: "Key", required: true, validate: { max: 256 } },
                { name: "value", type: "text", label: "Value", required: true, validate: { max: 4096 } }
              ]
            }
          ]
        }
      }
    ]
  });

  return blueprint;
}

const spec = [
  { name: "timestamp", type: "text", label: "Timestamp", required: true },
  { name: "event", type: "text", label: "Event", required: true },
  { name: "sessionId", type: "text", label: "Session ID", required: true },
  { name: "productId", type: "text", label: "Product ID", required: false },
  { name: "productName", type: "text", label: "Product Name", required: false },
  { name: "category", type: "text", label: "Category", required: false },
  { name: "tags", type: "text", label: "Tags", required: false },
  { name: "source", type: "text", label: "Source", required: false },
  { name: "pageUrl", type: "text", label: "Page URL", required: false }
];

console.log("Creating style discovery data structure...");
const structure = make([
  "data-structures",
  "create",
  `--team-id=${TEAM_ID}`,
  "--name=1 OF 1 Style Discovery Event",
  "--strict",
  `--spec=${JSON.stringify(spec)}`
]);

console.log("Creating style discovery data store...");
const dataStore = make([
  "data-stores",
  "create",
  "--name=1 OF 1 Style Discovery Events",
  `--team-id=${TEAM_ID}`,
  "--max-size-m-b=1",
  `--datastructure-id=${structure.id}`
]);

console.log("Fetching current scenario blueprint...");
const scenario = make(["scenarios", "get", SCENARIO_ID]);
const updatedBlueprint = addStyleRoute(scenario.blueprint, dataStore.id);

console.log("Updating scenario with Product Discovery route...");
make([
  "scenarios",
  "update",
  SCENARIO_ID,
  "--name=1 OF 1 Drop Assistant + Product Discovery Automation",
  `--blueprint=${JSON.stringify(updatedBlueprint)}`,
  "--confirmed"
], { raw: true });

const output = {
  feature: "AI-Powered Personalized Product Discovery",
  scenarioId: Number(SCENARIO_ID),
  scenarioName: "1 OF 1 Drop Assistant + Product Discovery Automation",
  dataStructureId: structure.id,
  dataStoreId: dataStore.id,
  events: ["style_page_viewed", "style_product_viewed", "style_recommendation_clicked"]
};

const outputPath = path.join(__dirname, "product-discovery-backend.json");
fs.writeFileSync(outputPath, `${JSON.stringify(output, null, 2)}\n`);

console.log(`Done. Backend details written to ${outputPath}`);
