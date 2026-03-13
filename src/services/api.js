import axios from "axios"

/*
--------------------------------
CONFIGURACIÓN BASE API
--------------------------------
*/

const api = axios.create({
  baseURL: "http://localhost:3000/api",
  timeout: 0, // sin límite de tiempo para campañas grandes
  headers: {
    "Content-Type": "application/json"
  }
})

/*
--------------------------------
INTERCEPTOR DE RESPUESTA
--------------------------------
*/

api.interceptors.response.use(

  (response) => {
    return response
  },

  (error) => {

    /*
    Error de servidor
    */

    if (error.response) {

      console.error(
        "API Error:",
        error.response.status,
        error.response.data
      )

    }

    /*
    Error de red
    */

    else if (error.request) {

      console.error("No hay respuesta del servidor")

    }

    /*
    Error interno axios
    */

    else {

      console.error("Error en la petición:", error.message)

    }

    return Promise.reject(error)

  }

)

export default api