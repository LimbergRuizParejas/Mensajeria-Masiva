import { NavLink } from "react-router-dom"

export default function Sidebar() {

  const linkStyle = {
    display: "block",
    padding: "12px 15px",
    textDecoration: "none",
    color: "white",
    borderRadius: 6,
    marginBottom: 5
  }

  const activeStyle = {
    background: "#ff0000",
    fontWeight: "bold"
  }

  return (

    <div style={{
      width: 240,
      background: "#111",
      color: "white",
      minHeight: "100vh",
      padding: 20,
      boxSizing: "border-box"
    }}>

      {/* LOGO */}

      <h2 style={{ marginBottom: 30 }}>
        WhatsApp Panel
      </h2>

      {/* MENU */}

      <nav>

        <NavLink
          to="/"
          style={({ isActive }) =>
            isActive ? { ...linkStyle, ...activeStyle } : linkStyle
          }
        >
          📊 Dashboard
        </NavLink>

        <NavLink
          to="/contacts"
          style={({ isActive }) =>
            isActive ? { ...linkStyle, ...activeStyle } : linkStyle
          }
        >
          👥 Contactos
        </NavLink>

        <NavLink
          to="/send"
          style={({ isActive }) =>
            isActive ? { ...linkStyle, ...activeStyle } : linkStyle
          }
        >
          📤 Enviar campaña
        </NavLink>

      </nav>

      {/* FOOTER */}

      <div style={{
        position: "absolute",
        bottom: 20,
        fontSize: 12,
        color: "#888"
      }}>
        Sistema de Mensajería
      </div>

    </div>

  )
}