# Drop Assistant Make.com Setup

The website now includes `drop-assistant.js`, a branded chatbot embedded across the storefront. It is connected to this Make.com webhook:

```text
https://hook.eu2.make.com/huf23llp78ladeqsdo1bhdj6jrcsm59d
```

## Connect Make.com

The webhook is already built into `drop-assistant.js`. To override it later, add this before `drop-assistant.js` on any page, or inject it globally from your hosting platform:

```html
<script>
  window.ONE_OF_ONE_MAKE_WEBHOOK_URL = 'https://hook.eu2.make.com/new-webhook-id';
</script>
<script src="drop-assistant.js"></script>
```

## Incoming Webhook Payload

The assistant sends JSON like:

```json
{
  "event": "chat_message",
  "sessionId": "drop-lx000000-ab12cd",
  "timestamp": "2026-07-07T00:00:00.000Z",
  "userAgent": "Browser user agent",
  "url": "https://example.com/product.html?id=patron-hoodie",
  "payload": {
    "message": "Is size L still available?",
    "page": "/product.html",
    "productId": "patron-hoodie"
  }
}
```

Events currently sent:

- `assistant_opened`
- `chat_message`
- `restock_alert`

## Suggested Make Scenario

1. Webhooks: Custom webhook receives the assistant payload.
2. Router:
   - `chat_message`: Send the message, page URL, product ID, product catalog, and brand tone to your AI step.
   - `restock_alert`: Add the customer to Google Sheets, Airtable, Klaviyo, Mailchimp, Shopify customer tags, or WhatsApp Cloud API.
   - `assistant_opened`: Optional analytics/logging.
3. Shopify:
   - Look up live inventory by SKU/product handle.
   - Look up order status when the message contains an order number.
4. AI response:
   - Return JSON with `reply` and optional `actions`.

Example response:

```json
{
  "reply": "Yes. Patron Heavyweight Hoodie in L has 3 left. If you like an oversized fit, go XL.",
  "actions": [
    { "label": "View Hoodie", "href": "product.html?id=patron-hoodie" }
  ]
}
```

If Make does not return JSON, the assistant falls back to its built-in catalog, stock, sizing, shipping, returns, and care logic.
