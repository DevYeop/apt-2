const crypto = require('crypto');

// HMAC-SHA256 서명 생성
function generateSignature(apiSecret, dateTime, salt) {
  return crypto
    .createHmac('sha256', apiSecret)
    .update(dateTime + salt)
    .digest('hex');
}

// Authorization 헤더 구성
function createAuthHeader(apiKey, apiSecret) {
  const dateTime = new Date().toISOString();
  const salt = crypto.randomBytes(16).toString('hex');
  const signature = generateSignature(apiSecret, dateTime, salt);
  return `HMAC-SHA256 apiKey=${apiKey}, date=${dateTime}, salt=${salt}, signature=${signature}`;
}

async function sendMessages(apiKey, apiSecret, messageData) {
  const authHeader = createAuthHeader(apiKey, apiSecret);

  const response = await fetch(
    'https://api.solapi.com/messages/v4/send-many/detail',
    {
      method: 'POST',
      headers: {
        Authorization: authHeader,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(messageData),
    }
  );

  const data = await response.json();
  console.log('res', data);
}

console.log('시작~!');
// 사용 예시
sendMessages('NCSJH8TFZHNVC96X', 'BVRXCJY3KOYMAVRLDS2WURMUHLKZKVQM', {
  messages: [
    {
      from: '01085679245',
      to: '01057576223',
      text: '관리자에게 새로운 문의가 있습니다. (확인시 제게 크몽으로 스샷 문자 좀 부탁드려요)ver2',
    },
  ],
});
