const axios = require('axios');

async function enviarMensagem(numero, texto) {
    try {
        const instanceId = "OE25U1-6TH5BT-AX7JLY";
        const token = "4a2CO2zKvOJMDMXyIVwc4VTrzYnwbFJ5E";

        // URL CORRETA da W-API
        const url = `  https://rachal-unsmitten-katlyn.ngrok-free.dev/webhook`;

        const dados = {
            phone: numero,
            message: texto  // <--- CORRIGIDO: "message" ao invés de "mensagem"
        };

        const headers = {
            'Authorization': `Bearer ${token}`,
            'Content-Type': 'application/json'
        };

        console.log('📤 Tentando enviar resposta para a W-API...' );
        
        const response = await axios.post(url, dados, { headers });
        
        console.log('✅ Mensagem enviada com sucesso!');
        return response.data;
    } catch (error) {
        console.error("❌ Erro na W-API:");
        if (error.response) {
            console.error("Status:", error.response.status);
            console.error("Dados do erro:", error.response.data);
        } else {
            console.error("Mensagem:", error.message);
        }
        throw error;
    }
}

module.exports = { enviarMensagem };