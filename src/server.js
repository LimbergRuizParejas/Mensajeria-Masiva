import app from "./app.js"
import dotenv from "dotenv"

import { startWhatsApp } from "./config/whatsapp.js"

/*
--------------------------------
CONFIGURACIÓN
--------------------------------
*/

dotenv.config()

const PORT = process.env.PORT || 3000

/*
--------------------------------
INICIAR SERVIDOR
--------------------------------
*/

const server = app.listen(PORT, () => {

  console.log("\n====================================")
  console.log("🚀 Servidor iniciado correctamente")
  console.log("🌐 URL: http://localhost:" + PORT)
  console.log("====================================\n")

  /*
  --------------------------------
  INICIAR WHATSAPP
  --------------------------------
  */

  startWhatsApp()

})

/*
--------------------------------
MANEJO DE ERRORES
--------------------------------
*/

server.on("error", (error) => {

  console.error("Error iniciando el servidor:", error)

})

/*
--------------------------------
CERRAR SERVIDOR CORRECTAMENTE
--------------------------------
*/

process.on("SIGINT", () => {

  console.log("\nCerrando servidor...")

  server.close(() => {
    console.log("Servidor cerrado")
    process.exit(0)
  })

})