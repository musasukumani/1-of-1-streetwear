# Drop Assistant Make.com Template

This folder turns the working Drop Assistant scenario into a reusable Make.com blueprint.

Use it when you want to add the same assistant automation to another website without rebuilding the router, filters, webhook responses, and restock waitlist flow from scratch.

## What The Template Includes

- A custom webhook trigger.
- A router with three routes:
  - `chat_message`
  - `restock_alert`
  - `assistant_opened`
- A Make Data Store action that saves restock alert requests.
- JSON webhook responses that your website chatbot can understand.

## Files

- `drop-assistant-template.blueprint.json`: reusable Make.com blueprint with placeholders.
- `drop-assistant-template.config.example.json`: example settings for one website.
- `build-drop-assistant-template.cjs`: fills the placeholders and creates a ready-to-import blueprint.
- `create-scenario-from-blueprint.cjs`: creates a Make.com scenario from a generated blueprint.

## How To Reuse It For Another Website

1. In Make.com, create a new custom webhook for that website.
2. Create a Make Data Store for restock alerts.
3. Copy `drop-assistant-template.config.example.json`.
4. Rename the copy for the new website, for example:

   ```powershell
   Copy-Item make\templates\drop-assistant-template.config.example.json make\templates\new-site.config.json
   ```

5. Edit the copied config:

   ```json
   {
     "scenarioName": "New Site Drop Assistant Automation",
     "webhookId": 1234567,
     "webhookLabel": "New Site Drop Assistant webhook",
     "dataStoreId": 7654321,
     "brandName": "New Site",
     "shopUrl": "shop.html",
     "output": "make/generated/new-site-drop-assistant-blueprint.json"
   }
   ```

6. Build the blueprint:

   ```powershell
   node make\templates\build-drop-assistant-template.cjs make\templates\new-site.config.json
   ```

7. Create the scenario from the generated blueprint. First set your API key for this PowerShell session:

   ```powershell
   $env:MAKE_API_KEY="YOUR_API_KEY"
   $env:MAKE_ZONE="eu2.make.com"
   ```

   Then run:

   ```powershell
   node make\templates\create-scenario-from-blueprint.cjs make\generated\new-site-drop-assistant-blueprint.json YOUR_TEAM_ID
   ```

8. Put that website's webhook URL into its chatbot script.

## Notes

- Do not save your Make API key inside these files.
- The template uses Make Data Store instead of Google Sheets because the Google OAuth connection was blocked in this account.
- This is a reusable private blueprint template. Publishing a public Make.com template is a separate Make partner/product process, not something the CLI creates directly.
