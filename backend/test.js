async function test() {
  try {
    const res = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: 'Hai dari testing script! Coba balas dengan satu kata sapaan.' })
    });
    const text = await res.text();
    console.log('Status:', res.status);
    console.log('Response:', text);
  } catch (e) {
    if (e.cause?.code === 'ECONNREFUSED') {
      console.log('SERVER IS DOWN');
    } else {
      console.error(e);
    }
  }
}
test();
