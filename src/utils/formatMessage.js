export function formatMessage(message, contact, link) {

  let formatted = message

  if (contact?.name) {
    formatted = formatted.replace("{name}", contact.name)
  }

  if (contact?.phone) {
    formatted = formatted.replace("{phone}", contact.phone)
  }

  if (link) {
    formatted += "\n\n" + link
  }

  return formatted
}