require('dotenv').config();
const axios = require('axios');

async function enviarMensagem(numero, mensagem) {
  await axios.post(
    `${process.env.WAPI_URL}/send-message`,
    {
      instanceId: process.env.WAPI_INSTANCE_ID,
      phone: numero,
      message: mensagem,
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.WAPI_TOKEN}`,
      },
    }
  );
}

module.exports = { enviarMensagem };

