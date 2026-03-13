import pkg from "whatsapp-web.js"
import qrcode from "qrcode-terminal"

const { Client, LocalAuth } = pkg

let isReady = false

// Crear cliente WhatsApp
export const client = new Client({
  authStrategy: new LocalAuth({
    clientId: "whatsapp-mass-session"
  }),
  puppeteer: {
    headless: true,
    args: [
      "--no-sandbox",
      "--disable-setuid-sandbox"
    ]
  }
})

/*
-----------------------------
EVENTOS DE WHATSAPP
-----------------------------
*/

// QR para iniciar sesión
client.on("qr", (qr) => {
  console.log("\nEscanea este QR con tu WhatsApp:\n")
  qrcode.generate(qr, { small: true })
})

// Conectado
client.on("ready", () => {
  console.log("WhatsApp conectado correctamente")
  isReady = true
})

// Autenticación exitosa
client.on("authenticated", () => {
  console.log("Autenticación exitosa")
})

// Error de autenticación
client.on("auth_failure", (msg) => {
  console.error("Error de autenticación:", msg)
})

// Desconexión
client.on("disconnected", (reason) => {
  console.log("WhatsApp desconectado:", reason)
  isReady = false
})

/*
-----------------------------
FUNCIONES EXPORTADAS
-----------------------------
*/

// Iniciar cliente
export function startWhatsApp() {
  console.log("Iniciando cliente de WhatsApp...")
  client.initialize()
}

// Estado de conexión
export function getStatus() {
  return {
    connected: isReady
  }
}