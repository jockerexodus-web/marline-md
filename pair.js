const { default: makeWASocket, useMultiFileAuthState, DisconnectReason, delay } = require('@whiskeysockets/baileys');
const pino = require('pino');
const readline = require('readline');

// Fonction pour demander le numéro dans la console
const question = (text) => {
    const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    return new Promise((resolve) => {
        rl.question(text, (answer) => {
            rl.close();
            resolve(answer);
        });
    });
};

async function connectToWhatsApp() {
    const { state, saveCreds } = await useMultiFileAuthState('auth_info_baileys');
    
    const sock = makeWASocket({
        auth: state,
        printQRInTerminal: false, // On désactive le QR Code
        logger: pino({ level: 'silent' }),
        browser: ["Ubuntu", "Chrome", "20.0.04"] // Nécessaire pour le Pair Code
    });

    // Si le bot n'est pas encore connecté (pas de session)
    if (!sock.authState.creds.registered) {
        console.log("⏳ Initialisation du bot...");
        await delay(1500); // Petite pause pour laisser le temps au socket de s'initialiser
        
        let phoneNumber = await question('📱 Entre ton numéro de téléphone (avec l\'indicatif pays, ex: 22501020304) : ');
        // Nettoie le numéro (enlève les espaces, +, etc.)
        phoneNumber = phoneNumber.replace(/[^0-9]/g, '');

        // Demande le code d'appairage à WhatsApp
        const code = await sock.requestPairingCode(phoneNumber);
        console.log(`\n✅ TON CODE D'APPAIRAGE : \x1b[32m${code}\x1b[0m`);
        console.log("👉 Va dans WhatsApp > Appareils connectés > Connecter avec un numéro de téléphone.\n");
    }

    sock.ev.on('creds.update', saveCreds);

    sock.ev.on('connection.update', (update) => {
        const { connection, lastDisconnect } = update;

        if (connection === 'close') {
            const shouldReconnect = lastDisconnect.error?.output?.statusCode !== DisconnectReason.loggedOut;
            console.log('❌ Connexion fermée. Reconnexion...', shouldReconnect);
            if (shouldReconnect) {
                connectToWhatsApp();
            }
        } else if (connection === 'open') {
            console.log('✅ Bot connecté avec succès !');
        }
    });

    return sock; // On retourne le socket pour l'utiliser dans index.js
}

module.exports = { connectToWhatsApp };
