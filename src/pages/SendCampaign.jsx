import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import api from "../services/api"
import CampaignForm from "../components/CampaignForm"

export default function SendCampaign() {

  const [totalContacts,setTotalContacts] = useState(0)
  const [loading,setLoading] = useState(true)

  /*
  --------------------------------
  CARGAR TOTAL DE CONTACTOS
  --------------------------------
  */

  const loadStats = async ()=>{

    try{

      const res = await api.get("/contacts")

      setTotalContacts(res.data.length || 0)

    }catch(err){

      console.error("Error cargando contactos",err)

    }finally{

      setLoading(false)

    }

  }

  useEffect(()=>{
    loadStats()
  },[])

  return (

    <div style={container}>

      <h1>Enviar campaña</h1>

      <p>
        Desde aquí puedes enviar mensajes masivos con imagen, texto y enlace
        a todos los contactos de tu base de datos.
      </p>

      {/* TARJETA ESTADISTICAS */}

      <div style={statsBox}>

        {loading ? (
          <p>Cargando contactos...</p>
        ) : (
          <h2>
            📱 Se enviará a <b>{totalContacts}</b> contactos
          </h2>
        )}

      </div>

      {/* INFORMACION */}

      <div style={infoBox}>

        <p>
          💡 Consejo: evita enviar demasiados mensajes por minuto para reducir
          el riesgo de bloqueo en WhatsApp.
        </p>

        <p>
          Asegúrate de que tus contactos hayan aceptado recibir tus mensajes.
        </p>

      </div>

      {/* FORMULARIO */}

      <CampaignForm totalContacts={totalContacts}/>

      {/* ACCIONES */}

      <div style={actions}>

        <Link to="/contacts">
          <button style={buttonGray}>
            Ver contactos
          </button>
        </Link>

        <Link to="/">
          <button style={buttonBlue}>
            Volver al Dashboard
          </button>
        </Link>

      </div>

    </div>
  )
}

/*
--------------------------------
ESTILOS
--------------------------------
*/

const container={
  maxWidth:900,
  margin:"auto",
  padding:20
}

const statsBox={
  background:"#e8f5e9",
  border:"1px solid #25D366",
  padding:20,
  borderRadius:10,
  marginTop:20,
  marginBottom:20,
  textAlign:"center"
}

const infoBox={
  background:"#f4f4f4",
  padding:15,
  borderRadius:8,
  marginBottom:25
}

const actions={
  marginTop:30,
  display:"flex",
  gap:10
}

const buttonGray={
  padding:"10px 15px",
  background:"#555",
  color:"white",
  border:"none",
  cursor:"pointer",
  borderRadius:6
}

const buttonBlue={
  padding:"10px 15px",
  background:"#002fff",
  color:"white",
  border:"none",
  cursor:"pointer",
  borderRadius:6
}