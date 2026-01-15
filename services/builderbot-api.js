// Mock Builderbot API for demo purposes
// All functions simulate network calls and return dummy data.

// Helper to simulate async delay
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}

export async function enviarMensajeWhatsApp(numero, contenido, mediaUrl = null) {
    await delay(50);
    console.log(`[Mock] Enviando mensaje WhatsApp a ${numero}: ${contenido}`);
    return { success: true, platform: 'whatsapp', numero, contenido, mediaUrl };
}

export async function enviarMensajeInstagram(numero, contenido, mediaUrl = null) {
    await delay(50);
    console.log(`[Mock] Enviando mensaje Instagram a ${numero}: ${contenido}`);
    return { success: true, platform: 'instagram', numero, contenido, mediaUrl };
}

export async function enviarMensaje(plataforma, numero, contenido, mediaUrl = null) {
    await delay(30);
    if (plataforma === 'whatsapp') {
        return enviarMensajeWhatsApp(numero, contenido, mediaUrl);
    } else if (plataforma === 'instagram') {
        return enviarMensajeInstagram(numero, contenido, mediaUrl);
    } else {
        throw new Error(`Plataforma no soportada en mock: ${plataforma}`);
    }
}

export async function manageBlacklist(numero, intent, plataforma = 'whatsapp') {
    await delay(20);
    console.log(`[Mock] ${intent === 'add' ? 'Bloqueando' : 'Desbloqueando'} ${numero} en ${plataforma}`);
    return { success: true, numero, intent, plataforma };
}

export default {
    enviarMensajeWhatsApp,
    enviarMensajeInstagram,
    enviarMensaje,
    manageBlacklist,
};
