import { client } from "../config/whatsapp.js"
import { delay } from "../utils/delay.js"
import pkg from "whatsapp-web.js"

const { MessageMedia } = pkg

/*
--------------------------------
LIMPIAR NUMERO
--------------------------------
*/

function cleanPhone(phone){

  if(!phone) return null

  const cleaned = phone.toString().replace(/\D/g,"")

  if(cleaned.length < 8) return null

  return cleaned
}

/*
--------------------------------
FORMATEAR TEXTO MENSAJE
--------------------------------
*/

function buildMessage(message,link){

  let text = message || ""

  if(link){
    text += "\n\n" + link
  }

  return text
}

/*
--------------------------------
DELAY ALEATORIO ANTI BLOQUEO
--------------------------------
*/

async function antiBanDelay(){

  const randomDelay = 2500 + Math.floor(Math.random()*3000)

  await delay(randomDelay)

}

/*
--------------------------------
ENVIAR MENSAJE INDIVIDUAL
--------------------------------
*/

export async function sendMessage(phone,message,link=null){

  try{

    const clean = cleanPhone(phone)

    if(!clean){
      throw new Error("Número inválido")
    }

    const chatId = clean + "@c.us"

    const text = buildMessage(message,link)

    await client.sendMessage(chatId,text)

    console.log("Mensaje enviado:",clean)

    return true

  }catch(error){

    console.error("Error enviando mensaje:",phone,error.message)

    return false

  }

}

/*
--------------------------------
ENVIAR MENSAJE CON IMAGEN
--------------------------------
*/

export async function sendImage(phone,message,link,imageBase64){

  try{

    const clean = cleanPhone(phone)

    if(!clean){
      throw new Error("Número inválido")
    }

    if(!imageBase64){
      throw new Error("Imagen vacía")
    }

    const chatId = clean + "@c.us"

    /*
    detectar mime
    */

    const mime = imageBase64.split(";")[0].split(":")[1]

    const media = new MessageMedia(
      mime,
      imageBase64.split(",")[1]
    )

    const text = buildMessage(message,link)

    await client.sendMessage(chatId,media,{
      caption:text
    })

    console.log("Imagen enviada:",clean)

    return true

  }catch(error){

    console.error("Error enviando imagen:",phone,error.message)

    return false

  }

}

/*
--------------------------------
REINTENTO AUTOMATICO
--------------------------------
*/

async function trySend(sendFunction,retries=2){

  for(let i=0;i<=retries;i++){

    const success = await sendFunction()

    if(success) return true

    console.log("Reintentando envio...")

    await delay(2000)

  }

  return false

}

/*
--------------------------------
ENVIAR CAMPAÑA MASIVA
--------------------------------
*/

export async function sendMassCampaign(contacts,message,link,image){

  let sent = 0
  let failed = 0

  console.log("Iniciando campaña")
  console.log("Total contactos:",contacts.length)

  for(const contact of contacts){

    const phone = contact.phone

    try{

      let success

      if(image){

        success = await trySend(() =>
          sendImage(phone,message,link,image)
        )

      }else{

        success = await trySend(() =>
          sendMessage(phone,message,link)
        )

      }

      if(success){

        sent++

        console.log("Enviado:",phone)

      }else{

        failed++

        console.log("Falló:",phone)

      }

      /*
      delay anti bloqueo
      */

      await antiBanDelay()

    }catch(error){

      failed++

      console.log("Error crítico:",phone)

    }

  }

  console.log("Campaña finalizada")
  console.log("Enviados:",sent)
  console.log("Fallidos:",failed)

  return{
    sent,
    failed
  }

}