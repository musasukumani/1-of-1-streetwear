$ErrorActionPreference = "Stop"

$TeamId = "1143204"
$ScenarioId = "9494058"
$Zone = if ($env:MAKE_ZONE) { $env:MAKE_ZONE } else { "eu2.make.com" }

if (-not $env:MAKE_API_KEY) {
  $env:MAKE_API_KEY = [Environment]::GetEnvironmentVariable("MAKE_API_KEY", "User")
}

if (-not $env:MAKE_API_KEY) {
  throw "MAKE_API_KEY is missing. Set it in the current shell or Windows user environment first."
}

function Invoke-MakeJson {
  param([string[]]$ArgsList)

  $output = & make-cli @ArgsList --zone $Zone --api-key $env:MAKE_API_KEY
  if ($LASTEXITCODE -ne 0) {
    throw "make-cli failed: $output"
  }

  return ($output | ConvertFrom-Json)
}

$spec = @(
  @{ name = "timestamp"; type = "text"; label = "Timestamp"; required = $true },
  @{ name = "event"; type = "text"; label = "Event"; required = $true },
  @{ name = "sessionId"; type = "text"; label = "Session ID"; required = $true },
  @{ name = "productId"; type = "text"; label = "Product ID"; required = $false },
  @{ name = "productName"; type = "text"; label = "Product Name"; required = $false },
  @{ name = "category"; type = "text"; label = "Category"; required = $false },
  @{ name = "tags"; type = "text"; label = "Tags"; required = $false },
  @{ name = "source"; type = "text"; label = "Source"; required = $false },
  @{ name = "pageUrl"; type = "text"; label = "Page URL"; required = $false }
) | ConvertTo-Json -Depth 20 -Compress

Write-Output "Creating style discovery data structure..."
$structure = Invoke-MakeJson @(
  "data-structures",
  "create",
  "--team-id",
  $TeamId,
  "--name",
  "1 OF 1 Style Discovery Event",
  "--strict",
  "--spec",
  $spec
)

Write-Output "Creating style discovery data store..."
$dataStore = Invoke-MakeJson @(
  "data-stores",
  "create",
  "--name",
  "1 OF 1 Style Discovery Events",
  "--team-id",
  $TeamId,
  "--max-size-m-b",
  "1",
  "--datastructure-id",
  "$($structure.id)"
)

Write-Output "Fetching current scenario blueprint..."
$scenario = Invoke-MakeJson @("scenarios", "get", $ScenarioId)
$blueprint = $scenario.blueprint
$router = $blueprint.flow | Where-Object { $_.module -eq "builtin:BasicRouter" } | Select-Object -First 1

if (-not $router) {
  throw "Could not find BasicRouter in scenario blueprint."
}

$routeJson = @"
{
  "flow": [
    {
      "id": 8,
      "module": "datastore:AddRecord",
      "version": 1,
      "parameters": {
        "datastore": __DATASTORE_ID__
      },
      "filter": {
        "name": "style_discovery_events",
        "conditions": [
          [
            {
              "a": "{{2.event}}",
              "b": "style_page_viewed",
              "o": "text:equal"
            }
          ],
          [
            {
              "a": "{{2.event}}",
              "b": "style_product_viewed",
              "o": "text:equal"
            }
          ],
          [
            {
              "a": "{{2.event}}",
              "b": "style_recommendation_clicked",
              "o": "text:equal"
            }
          ]
        ]
      },
      "mapper": {
        "key": "",
        "overwrite": true,
        "data": {
          "timestamp": "{{2.timestamp}}",
          "event": "{{2.event}}",
          "sessionId": "{{2.sessionId}}",
          "productId": "{{2.payload.productId}}",
          "productName": "{{2.payload.productName}}",
          "category": "{{2.payload.category}}",
          "tags": "{{2.payload.tags}}",
          "source": "{{2.payload.source}}",
          "pageUrl": "{{2.url}}"
        }
      },
      "metadata": {
        "designer": {
          "x": 600,
          "y": 600
        },
        "parameters": [
          {
            "name": "datastore",
            "type": "datastore",
            "label": "Data store",
            "required": true
          }
        ],
        "restore": {
          "overwrite": {
            "mode": "chose"
          }
        },
        "expect": [
          {
            "name": "data",
            "type": "collection",
            "label": "Record",
            "spec": [
              { "name": "timestamp", "type": "text", "label": "Timestamp", "required": true },
              { "name": "event", "type": "text", "label": "Event", "required": true },
              { "name": "sessionId", "type": "text", "label": "Session ID", "required": true },
              { "name": "productId", "type": "text", "label": "Product ID", "required": false },
              { "name": "productName", "type": "text", "label": "Product Name", "required": false },
              { "name": "category", "type": "text", "label": "Category", "required": false },
              { "name": "tags", "type": "text", "label": "Tags", "required": false },
              { "name": "source", "type": "text", "label": "Source", "required": false },
              { "name": "pageUrl", "type": "text", "label": "Page URL", "required": false }
            ]
          },
          { "name": "key", "type": "text", "label": "Key" },
          { "name": "overwrite", "type": "boolean", "label": "Overwrite an existing record", "required": true }
        ]
      }
    },
    {
      "id": 9,
      "module": "gateway:WebhookRespond",
      "version": 1,
      "parameters": {},
      "mapper": {
        "status": "200",
        "body": "{\n  \"handled\": true,\n  \"source\": \"make\",\n  \"feature\": \"product_discovery\"\n}",
        "headers": [
          {
            "key": "Content-Type",
            "value": "application/json"
          }
        ]
      },
      "metadata": {
        "designer": {
          "x": 900,
          "y": 600
        },
        "restore": {
          "expect": {
            "headers": {
              "mode": "chose"
            }
          }
        },
        "expect": [
          {
            "name": "status",
            "type": "uinteger",
            "label": "Status",
            "required": true,
            "validate": {
              "min": 100
            }
          },
          {
            "name": "body",
            "type": "any",
            "label": "Body"
          },
          {
            "name": "headers",
            "type": "array",
            "label": "Custom headers",
            "validate": {
              "maxItems": 16
            },
            "spec": [
              { "name": "key", "type": "text", "label": "Key", "required": true, "validate": { "max": 256 } },
              { "name": "value", "type": "text", "label": "Value", "required": true, "validate": { "max": 4096 } }
            ]
          }
        ]
      }
    }
  ]
}
"@

$route = ($routeJson -replace "__DATASTORE_ID__", "$($dataStore.id)") | ConvertFrom-Json
$router.routes = @($router.routes | Where-Object {
  -not ($_.flow | Where-Object { $_.filter -and $_.filter.name -eq "style_discovery_events" })
}) + $route

$blueprint.name = "1 OF 1 Drop Assistant + Product Discovery Automation"
$blueprintJson = $blueprint | ConvertTo-Json -Depth 100 -Compress

Write-Output "Updating scenario with Product Discovery route..."
Invoke-MakeJson @(
  "scenarios",
  "update",
  $ScenarioId,
  "--name",
  "1 OF 1 Drop Assistant + Product Discovery Automation",
  "--blueprint",
  $blueprintJson,
  "--confirmed"
) | Out-Null

$details = @{
  feature = "AI-Powered Personalized Product Discovery"
  scenarioId = [int]$ScenarioId
  scenarioName = "1 OF 1 Drop Assistant + Product Discovery Automation"
  dataStructureId = $structure.id
  dataStoreId = $dataStore.id
  events = @("style_page_viewed", "style_product_viewed", "style_recommendation_clicked")
}

$details | ConvertTo-Json -Depth 20 | Set-Content -Path "make\product-discovery-backend.json"

Write-Output "Done. Backend details written to make\product-discovery-backend.json"
