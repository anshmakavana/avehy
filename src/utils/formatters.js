// src/utils/formatters.js
export const maskContact = (contact = '') => {
    if (contact.includes('@')) {
        const [name, domain] = contact.split('@')
        return `${name.charAt(0)}***@${domain}`
    }
    return contact.length > 4
        ? '*'.repeat(contact.length - 4) + contact.slice(-4)
        : contact
}