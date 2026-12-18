// server.js
const express = require('express');
const cors = require('cors');
const axios = require('axios');

const app = express();

app.use(cors({
  origin: 'https://www.prorideschool.com/' 
}));
app.use(express.json());

app.post('/api/lead', async (req, res) => {
  try {
    const response = await axios.post(
      'https://wahelp.ru/api/crm/lead/101103',
      req.body,  
      {
        headers: {
          'Authorization': `Bearer ${process.env.WAHELP_TOKEN}`,
          'X-Project': '6290',
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        }
      }
    );
    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Ошибка отправки' });
  }
});

app.listen(process.env.PORT || 3000);
