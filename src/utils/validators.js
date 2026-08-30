// src/utils/validators.js

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  return emailRegex.test(email)
}

export const validateMobile = (mobile) => {
  const mobileRegex = /^[6-9]\d{9}$/

  return mobileRegex.test(mobile)
}

export const validateContact = (contact) => {
  if (contact.includes('@')) {
    return validateEmail(contact)
  }

  return validateMobile(contact)
}

export const validateOtp = (otp) => {
  const otpRegex = /^\d{6}$/
  return otpRegex.test(otp)
}

export const verifyOtp = ({ contact, contact_type, valid_otp, entered_otp }) => {
  if (valid_otp === entered_otp) {
    return true
  }

  return false
}