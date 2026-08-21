import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { validateOtp } from '@/utils/validators'
import { verifyOtp } from '@/services/authService'

const useVerification = () => {
    const [otp, setOtp] = useState('')
    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const location = useLocation()
    const navigate = useNavigate()

    // Extract contact details passed from useAuth via router state
    const contact = location.state?.contact
    const contactType = location.state?.contactType
    const validOtp = location.state?.otp

    const handleChange = (e) => {
        setOtp(e.target.value)

        if (error) {
            setError('')
        }
    }

    const handleSubmit = async (e) => {
        e.preventDefault()
        const cleanedOtp = otp.trim()

        // 1. Format validation
        if (!validateOtp(cleanedOtp)) {
            setError('Please enter a valid 6-digit OTP')
            return
        }

        // 2. Check if contact state exists
        if (!contact) {
            setError('Session expired. Please re-enter your contact details.')
            return
        }

        try {
            setLoading(true)

            const response = verifyOtp(
                {
                    contact,
                    contact_type: contactType,
                    valid_otp: validOtp,
                    entered_otp: cleanedOtp,
                }
            )

            if (response) {
                navigate('/')
            } else {
                setError('Invalid OTP')
            }

            // 3. Make API verification request
            // const response = await verifyOtp({
            //     contact,
            //     contact_type: contactType,
            //     otp_code: cleanedOtp,
            // })

            // 4. Store session token and redirect home
            // localStorage.setItem('token', response.data.authToken)
            // navigate('/')
        } catch (err) {
            setError(err.response?.data?.error || 'Expired OTP')
        } finally {
            setLoading(false)
        }
    }

    return {
        otp,
        contact,
        error,
        loading,
        handleChange,
        handleSubmit,
    }
}

export default useVerification