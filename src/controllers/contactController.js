import fs from "fs"
import path from "path"

const contactsFile = path.resolve("src/database/contacts.json")

/*
--------------------------------
UTILIDAD LEER JSON SEGURO
--------------------------------
*/

function readContacts() {

  try {

    if (!fs.existsSync(contactsFile)) {
      fs.writeFileSync(contactsFile, JSON.stringify([], null, 2))
    }

    const data = fs.readFileSync(contactsFile)

    return JSON.parse(data)

  } catch (error) {

    console.error("Error leyendo contactos")

    return []

  }

}

/*
--------------------------------
GUARDAR CONTACTOS
--------------------------------
*/

function saveContacts(contacts) {

  fs.writeFileSync(
    contactsFile,
    JSON.stringify(contacts, null, 2)
  )

}

/*
--------------------------------
LIMPIAR NUMERO
--------------------------------
*/

function cleanPhone(phone) {

  if (!phone) return null

  const cleaned = phone.toString().replace(/\D/g, "")

  if (cleaned.length < 7) return null

  return cleaned

}

/*
--------------------------------
OBTENER CONTACTOS
--------------------------------
*/

export function getContacts(req, res) {

  try {

    const contacts = readContacts()

    res.json(contacts)

  } catch (error) {

    console.error(error)

    res.status(500).json({
      error: "Error obteniendo contactos"
    })

  }

}

/*
--------------------------------
AGREGAR CONTACTO
--------------------------------
*/

export function addContact(req, res) {

  try {

    const { name, phone } = req.body

    const clean = cleanPhone(phone)

    if (!clean) {

      return res.status(400).json({
        error: "Número inválido"
      })

    }

    const contacts = readContacts()

    const exists = contacts.find(
      c => c.phone === clean
    )

    if (exists) {

      return res.status(400).json({
        error: "El contacto ya existe"
      })

    }

    const newContact = {

      id: Date.now(),
      name: name || "",
      phone: clean

    }

    contacts.push(newContact)

    saveContacts(contacts)

    res.json({
      success: true,
      contact: newContact
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      error: "Error agregando contacto"
    })

  }

}

/*
--------------------------------
ELIMINAR CONTACTO
--------------------------------
*/

export function deleteContact(req, res) {

  try {

    const { id } = req.params

    let contacts = readContacts()

    contacts = contacts.filter(
      c => c.id != id
    )

    saveContacts(contacts)

    res.json({
      success: true
    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      error: "Error eliminando contacto"
    })

  }

}

/*
--------------------------------
IMPORTAR CONTACTOS MASIVOS
--------------------------------
*/

export function importContacts(req, res) {

  try {

    const { contacts } = req.body

    if (!contacts || !contacts.length) {

      return res.status(400).json({
        error: "No hay contactos para importar"
      })

    }

    const existingContacts = readContacts()

    const phonesSet = new Set(
      existingContacts.map(c => c.phone)
    )

    let added = 0
    let skipped = 0

    contacts.forEach(contact => {

      /*
      Detectar número dentro del texto
      */

      let phoneCandidate = contact.phone || ""

      const cleaned = cleanPhone(phoneCandidate)

      if (!cleaned) {

        skipped++
        return

      }

      if (phonesSet.has(cleaned)) {

        skipped++
        return

      }

      const newContact = {

        id: Date.now() + Math.random(),

        name: contact.name || "",

        phone: cleaned

      }

      existingContacts.push(newContact)

      phonesSet.add(cleaned)

      added++

    })

    saveContacts(existingContacts)

    res.json({

      success: true,
      added,
      skipped,
      total: existingContacts.length

    })

  } catch (error) {

    console.error(error)

    res.status(500).json({
      error: "Error importando contactos"
    })

  }

}