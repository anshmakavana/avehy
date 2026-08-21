export const verifyOtp = ({ contact, contact_type, valid_otp, entered_otp }) => {
    if (valid_otp === entered_otp) {
        return true
    }

    return false
}