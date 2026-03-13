import express from "express"

import {
  getContacts,
  addContact,
  deleteContact,
  importContacts
} from "../controllers/contactController.js"

const router = express.Router()

/*
================================
CONTACT ROUTES
Base: /api/contacts
================================
*/

/*
--------------------------------
GET /api/contacts
Obtener todos los contactos
--------------------------------
*/
router.get("/", async (req, res, next) => {

  try {

    await getContacts(req, res)

  } catch (error) {

    next(error)

  }

})

/*
--------------------------------
POST /api/contacts
Agregar contacto manual
--------------------------------
*/
router.post("/", async (req, res, next) => {

  try {

    await addContact(req, res)

  } catch (error) {

    next(error)

  }

})

/*
--------------------------------
POST /api/contacts/import
Importar contactos masivos
--------------------------------
*/
router.post("/import", async (req, res, next) => {

  try {

    await importContacts(req, res)

  } catch (error) {

    next(error)

  }

})

/*
--------------------------------
DELETE /api/contacts/:id
Eliminar contacto
--------------------------------
*/
router.delete("/:id", async (req, res, next) => {

  try {

    await deleteContact(req, res)

  } catch (error) {

    next(error)

  }

})

export default router