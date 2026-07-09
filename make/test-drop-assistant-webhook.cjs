const webhookUrl = 'https://hook.eu2.make.com/huf23llp78ladeqsdo1bhdj6jrcsm59d';

const events = [
  {
    event: 'chat_message',
    sessionId: 'drop-test-chat',
    payload: {
      message: 'Is size L still available?',
      page: '/product.html',
      productId: 'patron-hoodie'
    }
  },
  {
    event: 'restock_alert',
    sessionId: 'drop-test-restock',
    payload: {
      productId: 'urban-prophet-cap',
      productName: 'Urban Prophet Fitted Cap',
      email: 'test@example.com',
      whatsapp: '+27000000000'
    }
  },
  {
    event: 'assistant_opened',
    sessionId: 'drop-test-opened',
    payload: {
      source: '/index.html'
    }
  }
];

(async () => {
  for (const item of events) {
    const response = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...item,
        timestamp: new Date().toISOString(),
        userAgent: 'Codex Make scenario test',
        url: 'http://127.0.0.1:8000/index.html'
      })
    });

    const text = await response.text();
    console.log(`${item.event}: ${response.status} ${text}`);
  }
})();
