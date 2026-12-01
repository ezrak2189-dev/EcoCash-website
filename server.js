const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;
const path = require('path');

//Replace these two values with actual Telegram bot token and chat ID
const TELEGRAM_BOT_TOKEN ='9295384757:AAEJgXMZJz6aIxqm-dX3C1EYtYfjyhuYkjU';
const TELEGRAM_CHAT_ID = '8291615825';  

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());
app.use(express.urlencoded({ extended: true })); // Handles standard HTML form submits too

app.post('/send-telegram', async (req, res) => {
  console.log('1. Received from website:', req.body);

  const name = req.body.name || 'Anonymous';
  const message = req.body.message || JSON.stringify(req.body);

  const text = `New Website Message\nFrom: ${name}\nMessage: ${message}`;

  const Url = `https://telegram.org{9295384757:AAEJgXMZJz6aIxqm-dX3C1EYtYfjyhuYkjU}/sendMessage`;

  try {
    const url = `https://telegram.org{9295384757:AAEJgXMZJz6aIxqm-dX3C1EYtYfjyhuYkjU}/sendMessage`;
    const response = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: TELEGRAM_CHAT_ID,
        text: text
      })
    });

    const data = await response.json();
    console.log('2. Telegram response:', data);

    if (data.ok) {
      return res.status(200).json({ success: true });
    } else {
      return res.status(400).json({ success: false, error: data.description });
    }
  } catch (error) {
    console.error( error);
    return res.status(500).json({ success: false });
  }
});


//test the server
//app.get('/test', (req, res) => {
 // res.json({
 //   success: true,
  //   message: 'Server is running!' });
//});
//Receive the form data from the client
app.post('/send-telegram', (req, res) => {
  console.log('Received data:', req.body);
  res.json({ success: true, message: 'Data received successfully!' });
});
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
