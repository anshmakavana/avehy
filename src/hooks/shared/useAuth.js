import { useState } from 'react'
import { validateContact } from '@/utils/validators'

const useAuth = () => {
  const [contact, setContact] = useState('')
  const [error, setError] = useState('')

  const handleChange = (e) => {
    setContact(e.target.value)

    if (error) {
      setError('')
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const cleanedContact = contact.trim()

    if (!validateContact(cleanedContact)) {
      setError('Please enter a valid mobile number or email')
      return
    }

    console.log('Submiting with:', cleanedContact)

    // await authService.sendOtp(cleanedContact) > send OTP services/authService.js
    // navigate('/verification') > navigate to verification page
  }

  return {
    contact,
    error,
    handleChange,
    handleSubmit,
  }
}

export default useAuth

