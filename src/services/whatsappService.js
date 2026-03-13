import { client } from "../config/whatsapp.js"

/*
--------------------------------
ESTADO DEL CLIENTE
--------------------------------
*/

let isInitializing = false
let isReady = false

/*
--------------------------------
CONFIGURAR EVENTOS
--------------------------------
*/

function setupEvents() {

  client.removeAllListeners()

  client.on("qr", (qr) => {
    console.log("📱 Escanea el QR para conectar WhatsApp")
  })

  client.on("ready", () => {

    isReady = true
    isInitializing = false

    console.log("✅ WhatsApp conectado correctamente")

  })

  client.on("authenticated", () => {
    console.log("🔐 Autenticación exitosa")
  })

  client.on("auth_failure", (msg) => {

    console.log("❌ Error de autenticación:", msg)

    isReady = false
    isInitializing = false

  })

  client.on("disconnected", async (reason) => {

    console.log("⚠️ WhatsApp desconectado:", reason)

    isReady = false
    isInitializing = false

    /*
    Reintento automático
    */

    console.log("🔄 Intentando reconectar...")

    setTimeout(async () => {

      try {
        await client.initialize()
      } catch (error) {
        console.log("❌ Error reconectando:", error.message)
      }

    }, 5000)

  })

}

/*
--------------------------------
INICIAR WHATSAPP
--------------------------------
*/

export async function startClient() {

  try {

    if (!client) {
      throw new Error("Cliente WhatsApp no disponible")
    }

    if (isInitializing) {

      return {
        success: false,
        message: "WhatsApp ya se está iniciando..."
      }

    }

    if (isReady) {

      return {
        success: true,
        message: "WhatsApp ya está conectado"
      }

    }

    console.log("🚀 Iniciando cliente WhatsApp...")

    isInitializing = true

    setupEvents()

    await client.initialize()

    return {
      success: true,
      message: "WhatsApp iniciando..."
    }

  } catch (error) {

    console.error("❌ Error iniciando WhatsApp:", error)

    isInitializing = false
    isReady = false

    return {
      success: false,
      error: "Error iniciando cliente WhatsApp"
    }

  }

}

/*
--------------------------------
ESTADO DEL CLIENTE
--------------------------------
*/

export function getClientStatus() {

  try {

    let status = "disconnected"

    if (isReady) status = "connected"
    if (isInitializing) status = "initializing"

    return {
      success: true,
      status
    }

  } catch (error) {

    console.error("Error obteniendo estado:", error)

    return {
      success: false,
      status: "unknown"
    }

  }

}

/*
--------------------------------
VERIFICAR SI ESTA LISTO
--------------------------------
*/

export function isClientReady() {
  return isReady
}

/*
--------------------------------
REINICIAR CLIENTE
--------------------------------
*/

export async function restartClient() {

  try {

    console.log("🔄 Reiniciando cliente WhatsApp...")

    isReady = false
    isInitializing = false

    await client.destroy()

    setupEvents()

    await client.initialize()

    console.log("✅ Cliente WhatsApp reiniciado")

    return {
      success: true
    }

  } catch (error) {

    console.error("❌ Error reiniciando cliente:", error)

    return {
      success: false,
      error: "No se pudo reiniciar el cliente"
    }

  }

}

/*
--------------------------------
OBTENER CLIENTE
--------------------------------
*/

export function getClient() {

  if (!client) {
    throw new Error("Cliente WhatsApp no disponible")
  }

  return client

}