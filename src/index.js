require('dotenv').config(); // 🔴 ESSENCIAL — sempre na primeira linha

const express = require('express');
const app = express();

app.use(express.json());

const webhookRoute = require('./routes/webhook');
app.use(webhookRoute);

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});
