import { useState } from "react"
import api from "../services/api"

export default function ContactTable({ contacts = [], reload }){

  const [loading,setLoading] = useState(false)

  /*
  --------------------------------
  ELIMINAR CONTACTO
  --------------------------------
  */

  async function deleteContact(phone){

    const confirmDelete = confirm("¿Eliminar este contacto?")

    if(!confirmDelete) return

    try{

      setLoading(true)

      await api.delete(`/contacts/${phone}`)

      reload()

    }catch(err){

      console.error("Error eliminando contacto",err)

    }finally{

      setLoading(false)

    }

  }

  /*
  --------------------------------
  UI
  --------------------------------
  */

  return(

    <div>

      <h2>Contactos</h2>

      <p>Total contactos: {contacts.length}</p>

      <table style={table}>

        <thead>

          <tr>
            <th>Nombre</th>
            <th>Número</th>
            <th>Acción</th>
          </tr>

        </thead>

        <tbody>

          {contacts.length === 0 && (

            <tr>
              <td colSpan="3" style={{textAlign:"center"}}>
                No hay contactos
              </td>
            </tr>

          )}

          {contacts.map((contact,index)=>(

            <tr key={index}>

              <td>{contact.name || "-"}</td>

              <td>{contact.phone}</td>

              <td>

                <button
                  style={deleteButton}
                  disabled={loading}
                  onClick={()=>deleteContact(contact.phone)}
                >
                  Eliminar
                </button>

              </td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>

  )

}

/*
--------------------------------
ESTILOS
--------------------------------
*/

const table={
  width:"100%",
  borderCollapse:"collapse",
  marginTop:15
}

const deleteButton={
  background:"#ff4d4d",
  border:"none",
  color:"white",
  padding:"6px 10px",
  borderRadius:4,
  cursor:"pointer"
}