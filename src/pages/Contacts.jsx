import { useState, useEffect } from "react"
import api from "../services/api"
import ContactTable from "../components/ContactTable"

export default function Contacts(){

  const [contacts,setContacts] = useState([])
  const [loading,setLoading] = useState(false)

  const [name,setName] = useState("")
  const [phone,setPhone] = useState("")
  const [search,setSearch] = useState("")

  /*
  -----------------------------
  CARGAR CONTACTOS
  -----------------------------
  */

  const loadContacts = async () => {

    try{

      setLoading(true)

      const res = await api.get("/contacts")

      setContacts(res.data || [])

    }catch(err){

      console.error("Error cargando contactos",err)

    }finally{

      setLoading(false)

    }

  }

  useEffect(()=>{
    loadContacts()
  },[])

  /*
  -----------------------------
  AGREGAR CONTACTO
  -----------------------------
  */

  const handleAdd = async ()=>{

    if(!phone){
      alert("Ingresa un número")
      return
    }

    try{

      await api.post("/contacts",{
        name:name || "",
        phone
      })

      setName("")
      setPhone("")

      loadContacts()

    }catch(err){

      console.error("Error agregando contacto",err)

    }

  }

  /*
  -----------------------------
  IMPORTAR CSV INTELIGENTE
  -----------------------------
  */

  const handleImport = (event)=>{

    const file = event.target.files[0]

    if(!file) return

    const reader = new FileReader()

    reader.onload = async (e)=>{

      try{

        const lines = e.target.result.split("\n")

        const contactsToImport = lines
          .map(line => {

            const cols = line.split(";")

            const name = cols[2]?.trim() || ""
            let phone = cols[7]?.trim() || ""

            if(!phone) return null

            phone = phone.replace(/\D/g,"")

            if(phone.length < 7) return null

            return { name, phone }

          })
          .filter(Boolean)

        const chunkSize = 500

        for(let i=0;i<contactsToImport.length;i+=chunkSize){

          const chunk = contactsToImport.slice(i,i+chunkSize)

          await api.post("/contacts/import",{
            contacts: chunk
          })

        }

        loadContacts()

      }catch(err){

        console.error("Error importando contactos",err)

      }

    }

    reader.readAsText(file)

  }

  /*
  -----------------------------
  BUSQUEDA
  -----------------------------
  */

  const filteredContacts = contacts.filter(c => {

    const nameMatch = c.name?.toLowerCase().includes(search.toLowerCase())
    const phoneMatch = c.phone?.includes(search)

    return nameMatch || phoneMatch

  })

  /*
  -----------------------------
  UI
  -----------------------------
  */

  return(

    <div style={container}>

      <h1>Contactos</h1>

      <p style={description}>
        Administra tu base de datos para campañas de WhatsApp.
      </p>

      <div style={actions}>

        <button style={buttonReload} onClick={loadContacts}>
          🔄 Recargar
        </button>

        <label style={buttonImport}>
          📂 Importar CSV
          <input
            type="file"
            accept=".csv,.txt"
            onChange={handleImport}
            style={{display:"none"}}
          />
        </label>

      </div>

      <input
        type="text"
        placeholder="Buscar contacto..."
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        style={searchInput}
      />

      <p style={{marginTop:10}}>
        Total contactos: <b>{filteredContacts.length}</b>
      </p>

      <div style={addContainer}>

        <input
          placeholder="Nombre"
          value={name}
          onChange={(e)=>setName(e.target.value)}
          style={input}
        />

        <input
          placeholder="Número (ej: 59177777777)"
          value={phone}
          onChange={(e)=>setPhone(e.target.value)}
          style={input}
          onKeyDown={(e)=> e.key==="Enter" && handleAdd()}
        />

        <button style={buttonAdd} onClick={handleAdd}>
          ➕ Agregar
        </button>

      </div>

      <div style={tableContainer}>

        {loading ? (
          <p>Cargando contactos...</p>
        ) : (
          <ContactTable
            contacts={filteredContacts}
            reload={loadContacts}
          />
        )}

      </div>

    </div>

  )

}

/*
ESTILOS
*/

const container={
  maxWidth:900,
  margin:"auto",
  padding:20
}

const description={
  color:"#666"
}

const actions={
  marginTop:20,
  marginBottom:20,
  display:"flex",
  gap:10
}

const addContainer={
  marginTop:20,
  display:"flex",
  gap:10,
  flexWrap:"wrap"
}

const input={
  padding:10,
  border:"1px solid #ccc",
  borderRadius:6
}

const searchInput={
  marginTop:10,
  width:"100%",
  padding:10,
  borderRadius:6,
  border:"1px solid #ccc"
}

const tableContainer={
  marginTop:20,
  background:"white",
  padding:20,
  borderRadius:8,
  boxShadow:"0 2px 6px rgba(0,0,0,0.1)"
}

const buttonReload={
  padding:"10px 16px",
  background:"#f50915",
  color:"white",
  border:"none",
  borderRadius:6,
  cursor:"pointer",
  fontWeight:"bold"
}

const buttonAdd={
  padding:"10px 16px",
  background:"#25D366",
  color:"white",
  border:"none",
  borderRadius:6,
  cursor:"pointer",
  fontWeight:"bold"
}

const buttonImport={
  padding:"10px 16px",
  background:"#007bff",
  color:"white",
  border:"none",
  borderRadius:6,
  cursor:"pointer",
  fontWeight:"bold"
}