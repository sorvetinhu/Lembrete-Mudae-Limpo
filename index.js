require('dotenv').config();

const { Client, GatewayIntentBits } = require("discord.js");

// Token do bot
const token = process.env.BOT_TOKEN;

// ID do cargo que queres mencionar
const ROLE_ID = "1414908424637907004";

// ID do canal
const CHANNEL_ID = "1414909411658305566";

// Lista de horários em Brasília (24h) que quer enviar
const HORARIOS = ["01:07", "04:07", "07:07", "10:07", "13:07", "16:07", "19:07", "22:07"];
// ================================

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages],
});

client.once("ready", () => {
  console.log(`✅ Bot ligado como ${client.user.tag}`);

  const channel = client.channels.cache.get(CHANNEL_ID);
  if (!channel) return console.log(":x: Canal não encontrado!");

  // Teste rápido ao ligar o bot
  channel.send(`✅ Bot online! Teste de envio funcionando. <@&${ROLE_ID}>`);

  function verificarHora() {
    const agora = new Date();

    // Ajusta para hora de Brasília (GMT-3)
    const horaBR = new Date(agora.toLocaleString("en-US", { timeZone: "America/Sao_Paulo" }));
    const hora = horaBR.getHours().toString().padStart(2, "0");
    const minuto = horaBR.getMinutes().toString().padStart(2, "0");
    const horaAtual = `${hora}:${minuto}`;

    if (HORARIOS.includes(horaAtual)) {
      channel.send(`⏰ <@&${ROLE_ID}> resetou o marry da Mudae, que os jogos comecem!`);
    }
  }

  // Verifica a cada minuto
  setInterval(verificarHora, 60 * 1000);
});

client.login(token);
