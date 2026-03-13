import Sidebar from "../components/Sidebar"
import Navbar from "../components/Navbar"

export default function MainLayout({ children }) {

  return (

    <div style={{
      display: "flex",
      minHeight: "100vh",
      background: "#f5f6fa"
    }}>

      {/* SIDEBAR */}

      <Sidebar />

      {/* CONTENIDO PRINCIPAL */}

      <div style={{
        flex: 1,
        display: "flex",
        flexDirection: "column"
      }}>

        {/* NAVBAR */}

        <Navbar />

        {/* AREA DE CONTENIDO */}

        <div style={{
          flex: 1,
          padding: "25px",
          overflowY: "auto"
        }}>

          {children}

        </div>

      </div>

    </div>

  )
}