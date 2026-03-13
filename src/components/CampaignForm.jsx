import { useState, useEffect } from "react"
import api from "../services/api"
import ImageUploader from "./ImageUploader"
import MessagePreview from "./MessagePreview"

export default function CampaignForm() {

  const [message,setMessage] = useState("")
  const [link,setLink] = useState("")
  const [image,setImage] = useState(null)

  const [loading,setLoading] = useState(false)
  const [status,setStatus] = useState("")
  const [contactsCount,setContactsCount] = useState(0)
  const [progress,setProgress] = useState(0)

  /*
  --------------------------------
  OBTENER TOTAL CONTACTOS
  --------------------------------
  */

  useEffect(()=>{

    async function loadContacts(){

      try{

        const res = await api.get("/contacts")

        setContactsCount(res.data.length || 0)

      }catch(error){

        console.error("Error cargando contactos:", error)

      }

    }

    loadContacts()

  },[])

  /*
  --------------------------------
  ENVIAR CAMPAÑA
  --------------------------------
  */

  async function handleSend(){

    if(!message.trim()){
      alert("Escribe un mensaje")
      return
    }

    if(contactsCount === 0){
      alert("No hay contactos en la base de datos")
      return
    }

    try{

      setLoading(true)
      setStatus("📤 Enviando campaña...")
      setProgress(10)

      const payload = {
        message,
        link,
        image
      }

      const response = await api.post("/campaigns/send", payload)

      setProgress(80)

      if(response.data.success){

        setStatus(
`✅ Campaña enviada

Enviados: ${response.data.sent}
Fallidos: ${response.data.failed}`
        )

        // limpiar formulario
        setMessage("")
        setLink("")
        setImage(null)

      }else{

        setStatus("⚠️ Hubo errores en la campaña")

      }

      setProgress(100)

    }catch(error){

      console.error("Error enviando campaña:", error)

      if(error.response){

        setStatus("❌ Error: " + error.response.data.error)

      }else{

        setStatus("❌ Error conectando con el servidor")

      }

      setProgress(0)

    }finally{

      setLoading(false)

    }

  }

  return(

    <div style={{maxWidth:700}}>

      <h2>Crear campaña</h2>

      <p>
        Envía promociones con imagen y link a todos tus contactos.
      </p>

      <div
        style={{
          background:"#f4f4f4",
          padding:10,
          borderRadius:6,
          marginBottom:15
        }}
      >
        📊 Contactos disponibles: <b>{contactsCount}</b>
      </div>

      {/* MENSAJE */}

      <label>Mensaje</label>

      <textarea
        value={message}
        onChange={(e)=>setMessage(e.target.value)}
        rows={5}
        placeholder="Escribe el mensaje promocional..."
        style={{
          width:"100%",
          padding:10,
          marginTop:5,
          borderRadius:6,
          border:"1px solid #ccc"
        }}
      />

      <div style={{fontSize:12,color:"#777"}}>
        Caracteres: {message.length}
      </div>

      <br/>

      {/* LINK */}

      <label>Link (opcional)</label>

      <input
        type="text"
        value={link}
        onChange={(e)=>setLink(e.target.value)}
        placeholder="https://tusitio.com"
        style={{
          width:"100%",
          padding:10,
          marginTop:5,
          borderRadius:6,
          border:"1px solid #ccc"
        }}
      />

      <br/><br/>

      {/* IMAGEN */}

      <label>Imagen promocional</label>

      <ImageUploader setImage={setImage}/>

      <br/>

      {/* PREVIEW */}

      <MessagePreview
        message={message}
        link={link}
        image={image}
      />

      {/* PROGRESO */}

      {loading && (

        <div
          style={{
            width:"100%",
            background:"#eee",
            borderRadius:5,
            marginTop:15
          }}
        >

          <div
            style={{
              width:`${progress}%`,
              height:10,
              background:"#25D366",
              borderRadius:5
            }}
          />

        </div>

      )}

      {/* BOTON */}

      <button
        onClick={handleSend}
        disabled={loading}
        style={{
          marginTop:20,
          padding:"12px 25px",
          background:"#25D366",
          border:"none",
          color:"white",
          fontWeight:"bold",
          cursor:"pointer",
          borderRadius:6
        }}
      >

        {loading
          ? "Enviando campaña..."
          : `Enviar a ${contactsCount} contactos`
        }

      </button>

      {/* ESTADO */}

      {status && (

        <p
          style={{
            marginTop:15,
            padding:10,
            background:"#f4f4f4",
            borderRadius:5,
            whiteSpace:"pre-line"
          }}
        >
          {status}
        </p>

      )}

    </div>

  )

}