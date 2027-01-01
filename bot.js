const http = require('http')
const mineflayer = require('mineflayer')

// 1. Web server required for Render's free tier
const port = process.env.PORT || 3000
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' })
  res.end('Darksmpog Bot is running!')
}).listen(port, () => {
  console.log(`Web server listening on port ${port}`)
})

// 2. Mineflayer Bot Setup
function createBot() {
  const bot = mineflayer.createBot({
    host: 'Darksmpog.aternos.me',
    port: 22251,
    username: 'DarkSMP_Bot', // Bot's in-game name
    auth: 'offline'
  })

  let antiAfkInterval

  bot.on('spawn', () => {
    console.log('DarkSMP_Bot joined the server!')
    bot.chat('Hello! Bot is online.')

    // Anti-AFK: Jump every 30 seconds so the server doesn't kick the bot
    antiAfkInterval = setInterval(() => {
      bot.setControlState('jump', true)
      setTimeout(() => bot.setControlState('jump', false), 500)
    }, 30000)
  })

  // Auto-reconnect after 15 seconds if disconnected or server restarts
  bot.on('end', () => {
    console.log('Bot disconnected. Reconnecting in 15s...')
    clearInterval(antiAfkInterval)
    setTimeout(createBot, 15000)
  })

  bot.on('kicked', (reason) => console.log('Kicked:', reason))
  bot.on('error', (err) => console.log('Error:', err))
}

createBot()
