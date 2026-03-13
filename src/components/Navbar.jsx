export default function MessagePreview({ message, link, image }) {

  if (!message && !link && !image) {
    return (
      <div style={{
        marginTop: 20,
        padding: 15,
        border: "1px dashed #ccc",
        borderRadius: 8,
        maxWidth: 400
      }}>
        <p style={{ color: "#888" }}>
          La vista previa del mensaje aparecerá aquí.
        </p>
      </div>
    )
  }

  return (

    <div style={{ marginTop: 25 }}>

      <h3>Vista previa del mensaje</h3>

      {/* CONTENEDOR CHAT */}

      <div style={{
        background: "#e5ddd5",
        padding: 20,
        borderRadius: 10,
        maxWidth: 420
      }}>

        {/* BURBUJA */}

        <div style={{
          background: "#dcf8c6",
          padding: 12,
          borderRadius: 10,
          maxWidth: 350,
          boxShadow: "0 1px 1px rgba(0,0,0,0.1)"
        }}>

          {/* IMAGEN */}

          {image && (
            <img
              src={image}
              alt="preview"
              style={{
                width: "100%",
                borderRadius: 6,
                marginBottom: 10
              }}
            />
          )}

          {/* MENSAJE */}

          {message && (
            <p style={{
              margin: 0,
              whiteSpace: "pre-line",
              fontSize: 14
            }}>
              {message}
            </p>
          )}

          {/* LINK */}

          {link && (
            <p style={{ marginTop: 8 }}>
              <a
                href={link}
                target="_blank"
                rel="noreferrer"
                style={{
                  color: "#065fd4",
                  textDecoration: "none",
                  fontSize: 14
                }}
              >
                {link}
              </a>
            </p>
          )}

        </div>

      </div>

    </div>

  )
}