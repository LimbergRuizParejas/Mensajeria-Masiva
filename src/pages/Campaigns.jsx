import { useState } from "react"

export default function Campaigns() {

  const [campaigns, setCampaigns] = useState([
    {
      id: 1,
      name: "Promoción Navidad",
      message: "🔥 Descuento especial para ti",
      contacts: 120,
      status: "Enviado",
      date: "2026-03-12"
    },
    {
      id: 2,
      name: "Oferta Marzo",
      message: "Hola 👋 tenemos nuevas promociones",
      contacts: 85,
      status: "Pendiente",
      date: "2026-03-13"
    }
  ])

  function deleteCampaign(id) {
    const filtered = campaigns.filter(c => c.id !== id)
    setCampaigns(filtered)
  }

  return (

    <div>

      <h1>Campañas</h1>

      <p>Historial de campañas enviadas.</p>

      <table
        style={{
          width: "100%",
          marginTop: 20,
          borderCollapse: "collapse"
        }}
      >

        <thead>

          <tr style={{ background: "#f4f4f4" }}>
            <th style={{ padding: 10 }}>Nombre</th>
            <th style={{ padding: 10 }}>Mensaje</th>
            <th style={{ padding: 10 }}>Contactos</th>
            <th style={{ padding: 10 }}>Estado</th>
            <th style={{ padding: 10 }}>Fecha</th>
            <th style={{ padding: 10 }}>Acción</th>
          </tr>

        </thead>

        <tbody>

          {campaigns.map(campaign => (

            <tr key={campaign.id}>

              <td style={{ padding: 10 }}>
                {campaign.name}
              </td>

              <td style={{ padding: 10 }}>
                {campaign.message}
              </td>

              <td style={{ padding: 10 }}>
                {campaign.contacts}
              </td>

              <td style={{ padding: 10 }}>
                {campaign.status}
              </td>

              <td style={{ padding: 10 }}>
                {campaign.date}
              </td>

              <td style={{ padding: 10 }}>

                <button
                  onClick={() => deleteCampaign(campaign.id)}
                  style={{
                    background: "red",
                    border: "none",
                    color: "white",
                    padding: "6px 10px",
                    cursor: "pointer"
                  }}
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