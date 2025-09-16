// api/submit.js
module.exports = async (req, res) => {
  if (req.method !== 'POST') {
    res.statusCode = 405;
    return res.end(JSON.stringify({ error: 'Method not allowed' }));
  }

  let body = '';
  for await (const chunk of req) body += chunk;
  const { name, std } = JSON.parse(body);

  if (!name || !std) {
    res.statusCode = 400;
    return res.end(JSON.stringify({ error: 'Name and Std required' }));
  }

  console.log('Form submission:', { name, std });

  res.setHeader('Content-Type', 'application/json');
  res.statusCode = 200;
  res.end(JSON.stringify({ success: true }));
};
