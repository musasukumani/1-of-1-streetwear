const webhookUrl = 'https://hook.eu2.make.com/huf23llp78ladeqsdo1bhdj6jrcsm59d';

(async () => {
  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      event: 'restock_alert',
      sessionId: 'drop-test-restock-' + Date.now(),
      timestamp: new Date().toISOString(),
      userAgent: 'Codex restock route test',
      url: 'http://127.0.0.1:8000/product.html?id=urban-prophet-cap',
      payload: {
        productId: 'urban-prophet-cap',
        productName: 'Urban Prophet Fitted Cap',
        email: 'restock-test@example.com',
        whatsapp: '+27000000001'
      }
    })
  });

  console.log(`${response.status} ${await response.text()}`);
})();
