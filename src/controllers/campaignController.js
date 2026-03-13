import fs from "fs"
import path from "path"
import pkg from "whatsapp-web.js"

import { client } from "../config/whatsapp.js"
import { delay } from "../utils/delay.js"

const { MessageMedia } = pkg

const contactsFile = path.resolve("src/database/contacts.json")
const campaignsFile = path.resolve("src/database/campaigns.json")

/*
--------------------------------
UTILIDAD LEER JSON SEGURO
--------------------------------
*/

function readJSON(filePath) {

  try {

    if (!fs.existsSync(filePath)) {
      fs.writeFileSync(filePath, JSON.stringify([], null, 2))
    }

    const data = fs.readFileSync(filePath)

    return JSON.parse(data)

  } catch (error) {

    console.error("Error leyendo archivo:", filePath)

    return []

  }

}

/*
--------------------------------
UTILIDAD GUARDAR JSON
--------------------------------
*/

function saveJSON(filePath, data) {

  fs.writeFileSync(
    filePath,
    JSON.stringify(data, null, 2)
  )

}

/*
--------------------------------
VALIDAR NUMERO
--------------------------------
*/

function isValidPhone(phone) {

  if (!phone) return false

  const cleaned = phone.toString().replace(/\D/g, "")

  return cleaned.length >= 8

}

/*
--------------------------------
ENVIAR CAMPAÑA MASIVA
--------------------------------
*/

export async function sendCampaign(req, res) {

  try {

    const { message, link, image } = req.body

    if (!message) {

      return res.status(400).json({
        error: "El mensaje es obligatorio"
      })

    }

    const contacts = readJSON(contactsFile)

    if (!contacts.length) {

      return res.status(400).json({
        error: "No hay contactos disponibles"
      })

    }

    let sent = 0
    let failed = 0

    const remainingContacts = []

    console.log("Iniciando campaña...")
    console.log("Total contactos:", contacts.length)

    for (const contact of contacts) {

      try {

        if (!isValidPhone(contact.phone)) {

          console.log("Número inválido:", contact.phone)
          failed++
          continue

        }

        const phone = contact.phone.replace(/\D/g, "")
        const chatId = phone + "@c.us"

        let text = message

        if (link) {
          text += "\n\n" + link
        }

        /*
        ---------------------------
        ENVIAR IMAGEN
        ---------------------------
        */

        if (image) {

          const media = new MessageMedia(
            "image/png",
            image.split(",")[1]
          )

          await client.sendMessage(chatId, media, {
            caption: text
          })

        } else {

          await client.sendMessage(chatId, text)

        }

        sent++

        console.log("Enviado:", phone)

        /*
        Delay anti bloqueo
        */

        await delay(3000)

      } catch (error) {

        failed++

        console.log("Error enviando a:", contact.phone)

        remainingContacts.push(contact)

      }

    }

    /*
    --------------------------------
    ACTUALIZAR CONTACTOS
    (eliminar los enviados)
    --------------------------------
    */

    saveJSON(contactsFile, remainingContacts)

    /*
    --------------------------------
    GUARDAR CAMPAÑA
    --------------------------------
    */

    const campaigns = readJSON(campaignsFile)

    const newCampaign = {

      id: Date.now(),

      message,
      link,
      image: image ? true : false,

      totalContacts: contacts.length,
      sent,
      failed,

      date: new Date().toISOString()

    }

    campaigns.push(newCampaign)

    saveJSON(campaignsFile, campaigns)

    console.log("Campaña finalizada")
    console.log("Enviados:", sent)
    console.log("Fallidos:", failed)

    return res.json({

      success: true,
      sent,
      failed,
      remaining: remainingContacts.length

    })

  } catch (error) {

    console.error("Error enviando campaña:", error)

    return res.status(500).json({
      error: "Error enviando campaña"
    })

  }

}

/*
--------------------------------
LISTAR CAMPAÑAS
--------------------------------
*/

export function getCampaigns(req, res) {

  try {

    const campaigns = readJSON(campaignsFile)

    res.json(campaigns)

  } catch (error) {

    res.status(500).json({
      error: "Error obteniendo campañas"
    })

  }

}

/*
--------------------------------
ELIMINAR CAMPAÑA
--------------------------------
*/

export function deleteCampaign(req, res) {

  try {

    const { id } = req.params

    let campaigns = readJSON(campaignsFile)

    campaigns = campaigns.filter(
      campaign => campaign.id != id
    )

    saveJSON(campaignsFile, campaigns)

    res.json({
      success: true
    })

  } catch (error) {

    res.status(500).json({
      error: "Error eliminando campaña"
    })

  }

}