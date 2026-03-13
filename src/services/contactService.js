import api from "./api"

export const contactService = {

  async getContacts() {
    const response = await api.get("/contacts")
    return response.data
  },

  async addContact(contact) {
    const response = await api.post("/contacts", contact)
    return response.data
  },

  async deleteContact(id) {
    const response = await api.delete(`/contacts/${id}`)
    return response.data
  },

  async importContacts(contacts) {
    const response = await api.post("/contacts/import", contacts)
    return response.data
  }

}