import express from "express"

import {
  startWhatsApp,
  getStatus,
  client
} from "../config/whatsapp.js"

const router = express.Router()

/*
--------------------------------
OBTENER ESTADO DE WHATSAPP
GET /api/whatsapp/status
--------------------------------
*/

router.get("/status", (req, res) => {

  try {

    const status = getStatus()

    res.json({
      success: true,
      status
    })

  } catch (error) {

    res.status(500).json({
      success: false,
      error: "Error obteniendo estado de WhatsApp"
    })

  }

})

/*
--------------------------------
INICIAR WHATSAPP
POST /api/whatsapp/start
--------------------------------
*/

router.post("/start", async (req, res) => {

  try {

    await startWhatsApp()

    res.json({
      success: true,
      message: "Inicializando cliente de WhatsApp"
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      success: false,
      error: "Error iniciando WhatsApp"
    })

  }

})

/*
--------------------------------
REINICIAR WHATSAPP
POST /api/whatsapp/restart
--------------------------------
*/

router.post("/restart", async (req, res) => {

  try {

    await client.destroy()

    await startWhatsApp()

    res.json({
      success: true,
      message: "WhatsApp reiniciado"
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      success: false,
      error: "Error reiniciando WhatsApp"
    })

  }

})

export default router