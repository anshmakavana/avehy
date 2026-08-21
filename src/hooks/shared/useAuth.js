import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { validateContact } from '@/utils/validators'
// import { sendOtp } from '@/services/authService'

const useAuth = () => {
  const [contact, setContact] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleChange = (e) => {
    setContact(e.target.value)

    if (error) {
      setError('')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const cleanedContact = contact.trim()

    if (!validateContact(cleanedContact)) {
      setError('Please enter a valid mobile number or email')
      return
    }

    try {
      setLoading(true)
      const contactType = cleanedContact.includes('@') ? 'email' : 'phone'

      // 1. Call API service to send OTP
      // await sendOtp({ contact: cleanedContact, contact_type: contactType })

      // 2. Pass contact & type via route state to /verification
      const otp = '100100'
      navigate('/verification', {
        state: { contact: cleanedContact, contactType, otp },
      })
    } catch (err) {
      setError(err.response?.data?.error || 'Failed to send OTP. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  return {
    contact,
    error,
    loading,
    handleChange,
    handleSubmit,
  }
}

export default useAuth