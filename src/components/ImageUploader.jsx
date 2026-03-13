import { useState } from "react"

export default function ImageUploader({ setImage }) {

  const [preview, setPreview] = useState(null)
  const [error, setError] = useState("")

  function handleImageUpload(e) {

    const file = e.target.files[0]

    if (!file) return

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"]

    if (!allowedTypes.includes(file.type)) {
      setError("Solo se permiten imágenes JPG, PNG o WEBP")
      return
    }

    const maxSize = 5 * 1024 * 1024

    if (file.size > maxSize) {
      setError("La imagen no puede superar 5MB")
      return
    }

    setError("")

    const reader = new FileReader()

    reader.onloadend = () => {
      const base64 = reader.result
      setPreview(base64)
      setImage(base64)
    }

    reader.readAsDataURL(file)
  }

  function removeImage() {
    setPreview(null)
    setImage(null)
  }

  return (

    <div style={{ marginTop: 10 }}>

      <input
        type="file"
        accept="image/*"
        onChange={handleImageUpload}
      />

      {error && (
        <p style={{ color: "red", fontSize: 13 }}>
          {error}
        </p>
      )}

      {preview && (

        <div style={{ marginTop: 15 }}>

          <p style={{ fontWeight: "bold" }}>
            Vista previa de imagen
          </p>

          <img
            src={preview}
            alt="preview"
            style={{
              width: "100%",
              maxWidth: 350,
              borderRadius: 6
            }}
          />

          <br />

          <button
            onClick={removeImage}
            style={{
              marginTop: 10,
              padding: "6px 12px",
              background: "#e74c3c",
              border: "none",
              color: "white",
              cursor: "pointer"
            }}
          >
            Eliminar imagen
          </button>

        </div>

      )}

    </div>
  )
}