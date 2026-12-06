const express = require('express');
const { connectToWhatsApp } = require('./pair');

const app = express();
const PORT = process.env.PORT || 3000;

// Site web de base
app.get('/', (req, res) => {
    res.send(`
        <body style="background:#111; color:#fff; font-family:sans-serif; text-align:center; padding-top:50px;">
            <h1>🤖 MARLINE MD</h1>
            <p>Créé par TCHATCHIBARA DEV</p>
            <p style="color:#888;">(Regarde la console de ton serveur pour le code d'appairage)</p>
        </body>
    `);
});

app.listen(PORT, () => {
    console.log(`🌐 Site web lancé sur http://localhost:${PORT}`);
});

// Fonction pour formater le temps d'activité
function formatUptime() {
    const uptime = process.uptime();
    const hours = Math.floor(uptime / 3600);
    const minutes = Math.floor((uptime % 3600) / 60);
    const seconds = Math.floor(uptime % 60);
    return `${hours}h ${minutes}m ${seconds}s`;
}

// Lancer le bot
async function startBot() {
    const sock = await connectToWhatsApp();

    // Gestion des messages
    sock.ev.on('messages.upsert', async (m) => {
        const msg = m.messages[0];
        if (!msg.message || msg.key.fromMe) return;

        const text = msg.message.conversation || msg.message.extendedTextMessage?.text;
        if (!text) return;

        const sender = msg.key.remoteJid;
        const senderName = msg.pushName || "Utilisateur Inconnu";
        const prefix = '.';

        if (!text.startsWith(prefix)) return;
        const command = text.slice(prefix.length).toLowerCase().trim();

        // --- LES COMMANDES ---
        switch (command) {
            case 'menu':
            case 'menu2':
            case 'help':
                const menuText = `╭━━━〔 🥷 𝙼𝙰𝚁𝙻𝙸𝙽𝙴 𝙼𝙳 🌹 〕━━━⬣
┃ 👑 𝙾𝚠𝚗𝚎𝚛 : 𝚃𝙲𝙷𝙰𝚃𝙲𝙷𝙸𝙱𝙰𝚁𝙰 𝙳𝙴𝚅 🌹
┃ 👤 𝚄𝚜𝚎𝚛 : ${senderName}
┃ 📜 𝙲𝚘𝚖𝚖𝚊𝚗𝚍𝚜 : 𝟸𝟺𝟿
┃ ⏱️ 𝚁𝚞𝚗𝚝𝚒𝚖𝚎 : ${formatUptime()}
┃ ⚡ 𝙿𝚛𝚎𝚏𝚒𝚡 : .
┃ 🔌 𝙼𝚘𝚍𝚎 : 𝚙𝚞𝚋𝚕𝚒𝚌
┃ ☁️ 𝙿𝚕𝚊𝚝𝚏𝚘𝚛𝚖 : 𝙿𝚊𝚗𝚎𝚕
╰━━━━━━━━━━━━━━━━━━⬣

╭━━〔 ⚙️ 𝚂𝙴𝚃𝚃𝙸𝙽𝙶𝚂 〕━━⬣
┃ 👁️ 𝙰𝚞𝚝𝚘 𝚅𝚒𝚎𝚠 : 𝙾𝙵𝙵 ❌
┃ 📵 𝙰𝚗𝚝𝚒 𝙲𝚊𝚕𝚕 : 𝙾𝙵𝙵 ❌
┃ 🎙️ 𝙰𝚞𝚝𝚘 𝚁𝚎𝚌𝚘𝚛𝚍 : 𝙾𝙵𝙵 ❌
┃ ⌨️ 𝙰𝚞𝚝𝚘 𝚃𝚢𝚙𝚒𝚗𝚐 : 𝙾𝙵𝙵 ❌
┃ 📖 𝙰𝚞𝚝𝚘 𝚁𝚎𝚊𝚍 : 𝙾𝙵𝙵 ❌
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 🥷 𝙼𝙰𝙸𝙽 〕━━━⬣
┃ ◈ alive
┃ ◈ fetch
┃ ◈ menu
┃ ◈ menu2
┃ ◈ owner
┃ ◈ ping
┃ ◈ ping2
┃ ◈ repo
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 📥 𝙳𝙾𝚆𝙽𝙻𝙾𝙰𝙳 〕━━━⬣
┃ ◈ dlnpm
┃ ◈ drama
┃ ◈ fb
┃ ◈ igdl
┃ ◈ igdl2
┃ ◈ igdl3
┃ ◈ islamic
┃ ◈ pair
┃ ◈ pinterest
┃ ◈ song
┃ ◈ tiktok
┃ ◈ tts
┃ ◈ video
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 🤖 𝙰𝙸 〕━━━⬣
┃ ◈ aivideo
┃ ◈ hd
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 👥 𝙶𝚁𝙾𝚄𝙿 〕━━━⬣
┃ ◈ acceptall
┃ ◈ add
┃ ◈ antilink
┃ ◈ antimentionstatus
┃ ◈ antivocal
┃ ◈ botban
┃ ◈ botbanlist
┃ ◈ botunban
┃ ◈ everyone
┃ ◈ hidetag
┃ ◈ kickall2
┃ ◈ mute
┃ ◈ rejectall
┃ ◈ requestlist
┃ ◈ tagall
┃ ◈ unmute
┃ ◈ unmute2
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 🧰 𝚃𝙾𝙾𝙻𝚂 〕━━━⬣
┃ ◈ angry
┃ ◈ base64
┃ ◈ binary
┃ ◈ calculate
┃ ◈ cid
┃ ◈ confused
┃ ◈ date
┃ ◈ dbinary
┃ ◈ gcstatus
┃ ◈ happy
┃ ◈ heart
┃ ◈ hot
┃ ◈ jid
┃ ◈ moon
┃ ◈ nikal
┃ ◈ rcolor
┃ ◈ sad
┃ ◈ shy
┃ ◈ sim
┃ ◈ sticker
┃ ◈ timenow
┃ ◈ unbase64
┃ ◈ uptime
┃ ◈ urldecode
┃ ◈ urlencode
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 🎭 𝙵𝚄𝙽 〕━━━⬣
┃ ◈ angel
┃ ◈ bacha
┃ ◈ bachi
┃ ◈ bahan
┃ ◈ bestfriend
┃ ◈ bhai
┃ ◈ bodyguard
┃ ◈ boss
┃ ◈ boyfriend
┃ ◈ chacha
┃ ◈ chachi
┃ ◈ coinflip
┃ ◈ crush
┃ ◈ dad
┃ ◈ daughter
┃ ◈ devil
┃ ◈ employee
┃ ◈ enemy
┃ ◈ fan
┃ ◈ flip
┃ ◈ fool
┃ ◈ genius
┃ ◈ ghost
┃ ◈ girlfriend
┃ ◈ husband
┃ ◈ idol
┃ ◈ king
┃ ◈ mama
┃ ◈ mami
┃ ◈ master
┃ ◈ mom
┃ ◈ nana
┃ ◈ nani
┃ ◈ partner
┃ ◈ pet
┃ ◈ pick
┃ ◈ poor
┃ ◈ queen
┃ ◈ rate
┃ ◈ rich
┃ ◈ ringtone
┃ ◈ rival
┃ ◈ roll
┃ ◈ servant
┃ ◈ shapar
┃ ◈ ship
┃ ◈ slave
┃ ◈ son
┃ ◈ student
┃ ◈ teacher
┃ ◈ twin
┃ ◈ wife
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 🎧 𝚂𝙾𝚄𝙽𝙳 〕━━━⬣
┃ ◈ sound
┃ ◈ sound10
┃ ◈ sound11
┃ ◈ sound12
┃ ◈ sound13
┃ ◈ sound14
┃ ◈ sound15
┃ ◈ sound16
┃ ◈ sound2
┃ ◈ sound3
┃ ◈ sound4
┃ ◈ sound5
┃ ◈ sound6
┃ ◈ sound7
┃ ◈ sound8
┃ ◈ sound9
┃ ◈ tov
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 ⚙️ 𝚂𝙴𝚃𝚃𝙸𝙽𝙶𝚂 〕━━━⬣
┃ ◈ anticall
┃ ◈ autorecording
┃ ◈ autotyping
┃ ◈ autoviewstatus
┃ ◈ readmessage
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 👑 𝙾𝚆𝙽𝙴𝚁 〕━━━⬣
┃ ◈ count
┃ ◈ countx
┃ ◈ end
┃ ◈ mode
┃ ◈ status
┃ ◈ vv
┃ ◈ vv2
╰━━━━━━━━━━━━━━━━━━⬣

╭━━━〔 📦 𝙾𝚃𝙷𝙴𝚁 〕━━━⬣
┃ ◈ getpp
┃ ◈ iqc
┃ ◈ mee
┃ ◈ unban
┃ ◈ unban2
┃ ◈ unban3
┃ ◈ unban4
┃ ◈ unban5
┃ ◈ unban6
┃ ◈ unban7
┃ ◈ unban8
┃ ◈ unban9
┃ ◈ unban10 (et jusqu'à unban99)
╰━━━━━━━━━━━━━━━━━━⬣

> ᴄʀᴇᴀᴛᴇᴅ ʙʏ 𝚃𝙲𝙷𝙰𝚃𝙲𝙷𝙸𝙱𝙰𝚁𝙰 𝙳𝙴𝚅 🌹`;

                await sock.sendMessage(sender, { text: menuText });
                break;

            case 'ping':
                await sock.sendMessage(sender, { text: 'Pong ! 🏓\n*Marline MD est en ligne.*' });
                break;

            case 'owner':
                await sock.sendMessage(sender, { text: '👑 Mon créateur est *TCHATCHIBARA DEV* 🌹' });
                break;

            case 'alive':
                await sock.sendMessage(sender, { text: '🤖 *Marline MD est vivant et opérationnel !*' });
                break;

            case 'uptime':
                await sock.sendMessage(sender, { text: `⏱️ *Uptime :* ${formatUptime()}` });
                break;

            default:
                // Si la commande n'est pas encore programmée
                // await sock.sendMessage(sender, { text: `⚠️ La commande *${command}* n'est pas encore active.` });
                break;
        }
    });
}

startBot();
