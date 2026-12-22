
require('dotenv').config()
const { Telegraf } = require('telegraf');
const { message } = require('telegraf/filters');
const caller = require('./gemini');


const bot = new Telegraf(process.env.BOTTOKEN);

bot.start((ctx) => {
  ctx.reply("WELCOME BOSS");
});



bot.on(message('text'), async (ctx) => {
  try {
    const response = await caller(ctx.message.text);
  
    await ctx.reply(response);
  } catch (error) {
    console.error("Error generating response:", error);
    await ctx.reply("Sorry, I ran into an error processing your message.");
  }
});


bot.launch()
  .then(() => console.log("Successfully started"))
  .catch((err) => console.error("Failed to start bot:", err));

