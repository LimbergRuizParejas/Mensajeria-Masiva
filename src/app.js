import express from "express"
import cors from "cors"
import dotenv from "dotenv"

/*
--------------------------------
IMPORTAR RUTAS
--------------------------------
*/

import campaignRoutes from "./routes/campaignRoutes.js"
import contactRoutes from "./routes/contactRoutes.js"
import whatsappRoutes from "./routes/whatsappRoutes.js"

/*
--------------------------------
CONFIGURACIÓN
--------------------------------
*/

dotenv.config()

const app = express()

/*
--------------------------------
CONFIG GLOBAL
--------------------------------
*/

const PORT = process.env.PORT || 3000

/*
--------------------------------
MIDDLEWARES
--------------------------------
*/

// CORS
app.use(cors({
  origin: "*",
  methods: ["GET","POST","PUT","DELETE"],
  allowedHeaders: ["Content-Type"]
}))

// BODY PARSER (IMPORTANTE PARA CSV GRANDES)
app.use(express.json({ limit: "100mb" }))
app.use(express.urlencoded({ extended: true, limit: "100mb" }))

/*
--------------------------------
LOG DE PETICIONES
--------------------------------
*/

app.use((req,res,next)=>{

  console.log(
    `${new Date().toISOString()} | ${req.method} ${req.originalUrl}`
  )

  next()

})

/*
--------------------------------
RUTA PRINCIPAL
--------------------------------
*/

app.get("/", (req,res)=>{

  res.json({

    success:true,

    service:"WhatsApp Mass Sender API",

    status:"running",

    version:"2.0",

    endpoints:{
      contacts:"/api/contacts",
      campaigns:"/api/campaigns",
      whatsapp:"/api/whatsapp"
    }

  })

})

/*
--------------------------------
HEALTH CHECK
--------------------------------
*/

app.get("/health",(req,res)=>{

  res.json({
    status:"ok",
    uptime:process.uptime(),
    timestamp:Date.now()
  })

})

/*
--------------------------------
RUTAS API
--------------------------------
*/

app.use("/api/campaigns",campaignRoutes)
app.use("/api/contacts",contactRoutes)
app.use("/api/whatsapp",whatsappRoutes)

/*
--------------------------------
RUTA NO ENCONTRADA
--------------------------------
*/

app.use((req,res)=>{

  res.status(404).json({

    success:false,

    message:"Ruta no encontrada",

    path:req.originalUrl

  })

})

/*
--------------------------------
MANEJO GLOBAL DE ERRORES
--------------------------------
*/

app.use((err,req,res,next)=>{

  console.error("❌ Error interno:",err)

  res.status(err.status || 500).json({

    success:false,

    error:err.message || "Error interno del servidor"

  })

})

/*
--------------------------------
EXPORTAR APP
--------------------------------
*/

export default app