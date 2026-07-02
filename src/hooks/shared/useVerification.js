// hooks/shared/useAuth.js
import { useState } from 'react'
import { validateOtp } from '@/utils/validators'

const useVerification = () => {
    const [otp, setOtp] = useState("")
    const [error, setError] = useState('')

    const handleChange = (e) => {
        setOtp(e.target.value)

        if (error) {
            setError('')
        }
    }

    const handleSubmit = () => {
        const cleanedOtp = otp.trim()

        if (!validateOtp(cleanedOtp)) {
            setError('Please enter a valid otp')
            return
        }

        console.log('Submiting with:', otp)
    }

    return {
        otp,
        error,
        handleChange,
        handleSubmit,
    }
}

export default useVerification