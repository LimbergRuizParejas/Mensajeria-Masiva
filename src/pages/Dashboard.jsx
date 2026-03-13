import { Link } from "react-router-dom"
import { useState, useEffect } from "react"
import api from "../services/api"

export default function Dashboard() {

  const [stats,setStats] = useState({
    contacts: 0,
    campaigns: 0,
    sentToday: 0,
    whatsappStatus: "Desconectado"
  })

  const [loading,setLoading] = useState(true)

  /*
  --------------------------------
  CARGAR DATOS DEL DASHBOARD
  --------------------------------
  */

  async function loadStats(){

    try{

      const contacts = await api.get("/contacts")
      const campaigns = await api.get("/campaigns")
      const whatsapp = await api.get("/whatsapp/status")

      setStats({
        contacts: contacts.data.length || 0,
        campaigns: campaigns.data.length || 0,
        sentToday: 0,
        whatsappStatus: whatsapp.data.status?.connected
          ? "Conectado"
          : "Desconectado"
      })

    }catch(error){

      console.error("Error cargando dashboard",error)

    }finally{
      setLoading(false)
    }

  }

  useEffect(()=>{
    loadStats()
  },[])

  return (

    <div>

      <h1>Dashboard</h1>

      <p>
        Bienvenido al sistema de mensajería masiva.
      </p>

      {loading && <p>Cargando datos...</p>}

      {/* TARJETAS */}

      <div
        style={{
          display:"grid",
          gridTemplateColumns:"repeat(auto-fit,minmax(220px,1fr))",
          gap:20,
          marginTop:30
        }}
      >

        {/* CONTACTOS */}

        <div style={cardStyle}>
          <h3>Contactos</h3>
          <p style={numberStyle}>
            {stats.contacts}
          </p>
        </div>

        {/* CAMPAÑAS */}

        <div style={cardStyle}>
          <h3>Campañas</h3>
          <p style={numberStyle}>
            {stats.campaigns}
          </p>
        </div>

        {/* MENSAJES HOY */}

        <div style={cardStyle}>
          <h3>Mensajes hoy</h3>
          <p style={numberStyle}>
            {stats.sentToday}
          </p>
        </div>

        {/* ESTADO WHATSAPP */}

        <div style={cardStyle}>
          <h3>WhatsApp</h3>

          <p
            style={{
              fontWeight:"bold",
              color:
                stats.whatsappStatus === "Conectado"
                  ? "#25D366"
                  : "red"
            }}
          >
            {stats.whatsappStatus}
          </p>

        </div>

      </div>

      {/* ACCIONES RAPIDAS */}

      <div style={{marginTop:40}}>

        <h2>Acciones rápidas</h2>

        <div
          style={{
            display:"flex",
            gap:15,
            marginTop:15,
            flexWrap:"wrap"
          }}
        >

          <Link to="/contacts">
            <button style={buttonStyle}>
              Administrar contactos
            </button>
          </Link>

          <Link to="/send">
            <button style={buttonStyle}>
              Crear campaña
            </button>
          </Link>

        </div>

      </div>

    </div>

  )
}

/*
--------------------------------
ESTILOS
--------------------------------
*/

const cardStyle = {
  background:"white",
  padding:20,
  borderRadius:10,
  boxShadow:"0 3px 8px rgba(0,0,0,0.08)"
}

const numberStyle = {
  fontSize:30,
  fontWeight:"bold"
}

const buttonStyle = {
  padding:"10px 15px",
  background:"#f50915",
  border:"none",
  color:"white",
  cursor:"pointer",
  borderRadius:6
}