const { createInterface } = require('node:readline');
const { execSync } = require('child_process');
const fetch = require('node-fetch');
const { Client, Routes, GatewayIntentBits } = require('discord.js');


//create new client
const client = new Client({ intents: [GatewayIntentBits.Guilds,
		GatewayIntentBits.GuildMessages,
		GatewayIntentBits.MessageContent,
		GatewayIntentBits.GuildMembers,] });
const rl = createInterface({ input: process.stdin, output: process.stdout });

client.once('ready', () => {
    console.log('Es ist schon wieder... Donnerstag');
});

const donnerstag = {
  name:'donnerstag',
  description:'endlich wieder Donnerstag'
}

const ping = {
  name: 'ping',
  description: 'Pings the bot and shows the latency'
};



//const today = new Date().getDay(); // Get the current day (0 = Sunday, 1 = Monday, ..., 6 = Saturday)
// Called for every message, so the bot does not have to be restarted when the day changes
function getToday() {
  const berlinTime = new Date().toLocaleString("en-US", { timeZone: "Europe/Berlin" });
  return new Date(berlinTime).getDay();
}

const commands = [donnerstag, ping];


client.on("messageCreate", (message) => {
  if (message.author.bot) { return; }
  const today = getToday();
  const text = message.content.toLowerCase();
  const send = (reply) => message.channel.send(reply).catch(console.error);

  if (today === 4) {
    if (text.includes('donnerstag')) {
      send("https://github.com/Diamomond/DonnerstagBot/blob/1e57c010a8ca5ccac36059ad831b8953c40eacf2/media/Donnerstag.png?raw=true");
    }
    if (text.includes('dönerstag')) {
      send("https://github.com/Diamomond/DonnerstagBot/blob/9b46fdd9c1dd30b851958b307b977c26788dd27c/media/d%C3%B6nerstag.png?raw=true");
    }
    if (text.includes('dnerstag')) {
      send("https://github.com/Diamomond/DonnerstagBot/blob/0549c332ed9b6bdcf3dc56501cbf07651bc505f3/media/dnerstag.png?raw=true");
    }
    if (text.includes('dänemark')) {
      send("https://github.com/Diamomond/DonnerstagBot/blob/13a1c6547f425e2a36ad4010fdefcb91b4e3415f/media/d%C3%A4nemark.png?raw=true");
    }
    if (text.includes('donnersday')) {
      send("https://github.com/Diamomond/DonnerstagBot/blob/0438e1ac634ce830b03290d3c3f5ebb3fe79be53/media/donnersday.png?raw=true");
    }
  } else {
    if (text.includes('donnerstag')) {
      send("Es ist noch nicht Donnerstag du Hurensohn.");
    }
    if (text.includes('dönerstag')) {
      send("Döner? Begebe dich lieber mal in die Eisenbude Kollege!");
    }
    if (text.includes('donnersday')) {
      send("Hold your horses! Der day ist noch nicht gekommen. Halt den tea noch eine Weile warm!");
    }
    if (text.includes('dänemark')) {
      send("Du bist an Bord, bevor der Kahn ablegt, makker!");
    }
    if (text.includes('dnerstag')) {
      send("JOOONGE es ist doch noch gar nicht so weit, entspann dich...");
    }
  }

  if (today === 1) {
    if (text.includes('montag')) {
      send("und so beginnt es...");
      send("https://github.com/Diamomond/DonnerstagBot/blob/eeee844df4d8f46b85ea233d4ebcb53348502133/media/montag.mp4?raw=true");
    }
    if (text.includes('monday')) {
      send("https://tenor.com/view/mondays-uh-oh-weeks-rough-week-gif-4480966");
    }
  }

  if (today === 2) {
    if (text.includes('dienstag')) {
      send("Das D steht bereit, noch 2 Tage warten, dann steht das onnerstag auch bereit");
    }
  }

  if (today === 3) {
    if (text.includes('mittwoch')) {
      send("Morgen ist es endlich so weit...");
    }
  }

  if (today === 5) {
    if (text.includes('freitag')) {
      send("Jetzt beginnt eine lange Woche des Wartens, vergiss dein Lächeln trotzdem nicht... https://github.com/Diamomond/DonnerstagBot/blob/eeee844df4d8f46b85ea233d4ebcb53348502133/media/lynch.mp4?raw=true");
    }
    if (text.includes('flytag')) {
      send("donnerstag out https://github.com/Diamomond/DonnerstagBot/blob/eeee844df4d8f46b85ea233d4ebcb53348502133/media/viktor.mp4?raw=true");
    }
    if (text.includes('freitittytag')) {
      send("https://github.com/Diamomond/DonnerstagBot/blob/eeee844df4d8f46b85ea233d4ebcb53348502133/media/freitittytag.mp4?raw=true");
    }
  }

  if (today === 6) {
    if (text.includes('samstag')) {
      send("Ein Tag der Ruhe, wie ihn sich jeder von uns nun reglich verdient hat, entspann dich an diesem wundervollen Samstag!");
    }
  }

  if (today === 0) {
    if (text.includes('sonntag')) {
      send("Sonntag markiert das Ende der Woche. Genieß deinen freien Tag damit du bis zum nächsten, frischen Donnerstag bei Kräften bist!");
    }
  }
});

client.on('interactionCreate', (interaction) => {
  if (interaction.commandName === 'ping') {
    interaction.reply(`Latency is ${Date.now() - interaction.createdTimestamp}ms. API Latency is ${Math.round(client.ws.ping)}ms`).catch(console.error);
  } else if (interaction.commandName === 'donnerstag') { // This is the example command's name!
    const reply = getToday() === 4
      ? 'https://github.com/Diamomond/DonnerstagBot/blob/0438e1ac634ce830b03290d3c3f5ebb3fe79be53/media/Donnerstag.png?raw=true'
      : 'Es ist noch nicht Donnerstag.';
    interaction.reply(reply).catch(console.error);
  }
});

//make sure this line is the last line
client.login(' '); //login bot using token
