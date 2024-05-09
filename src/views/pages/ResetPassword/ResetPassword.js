import React, { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CContainer,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilLockLocked, cilUser, cilX } from '@coreui/icons'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'

const ResetPassword = () => {
  const [password, setPassword] = useState('')
  const [passwordConfirmation, setPasswordConfirmation] = useState('')
  const [min, setMin] = useState(false)
  const [mixedCase, setMixedCase] = useState(false)
  const [numbers, setNumbers] = useState(false)
  const [symbols, setSymbols] = useState(false)
  const [isDisabled, setIsDisabled] = useState(false)
  const [showPassword1, setShowPassword1] = useState(false)
  const [showPassword2, setShowPassword2] = useState(false)
  const navigate = useNavigate()
  const { state } = useLocation()
  const { email } = state

  const hasUppercase = (str) => {
    return /[A-Z]/.test(str)
  }

  const hasNumber = (str) => {
    return /\d/.test(str)
  }

  const hasSpecialCharacter = (str) => {
    return /[!@#$%^&*()_+{}\[\]:;<>,.?~\\/-]/.test(str)
  }

  const validatePassword = (value) => {
    setPassword(value)
    if (value.length >= 8) {
      setMin(true)
    } else {
      setMin(false)
    }

    if (hasUppercase(value)) {
      setMixedCase(true)
    } else {
      setMixedCase(false)
    }

    if (hasNumber(value)) {
      setNumbers(true)
    } else {
      setNumbers(false)
    }

    if (hasSpecialCharacter(value)) {
      setSymbols(true)
    } else {
      setSymbols(false)
    }
  }

  const handleSubmit = () => {
    setIsDisabled(true)
    wtApiCall(
      'reset-password-otp',
      {
        email: email,
        password: password,
        password_confirmation: passwordConfirmation,
      },
      'POST',
      (response) => {
        alert('Password changed successfully. Please login again to continue.')
        navigate('/login')
      },
      (error) => {
        alert(error.message)
        setIsDisabled(false)
      },
    )
  }

  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm>
                    <h1>Reset Your Password</h1>
                    <p className="text-medium-emphasis">
                      Enter the new password to reset the password on your account. We'll ask for
                      this password whenever you log in.
                    </p>
                    <CInputGroup className="mb-3">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type={showPassword1 ? 'text' : 'password'}
                        placeholder="New Password"
                        autoComplete="current-password"
                        value={password}
                        onChange={(ev) => validatePassword(ev.target.value)}
                      />
                      <CInputGroupText
                        style={{ cursor: 'pointer' }}
                        onClick={() => setShowPassword1(!showPassword1)}
                      >
                        <i className={showPassword1 ? 'fa fa-eye-slash' : 'fa fa-eye'}></i>
                      </CInputGroupText>
                    </CInputGroup>

                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type={showPassword2 ? 'text' : 'password'}
                        placeholder="Confirm New Password"
                        autoComplete="current-password"
                        value={passwordConfirmation}
                        onChange={(ev) => setPasswordConfirmation(ev.target.value)}
                      />
                      <CInputGroupText
                        style={{ cursor: 'pointer' }}
                        onClick={() => setShowPassword2(!showPassword2)}
                      >
                        <i className={showPassword2 ? 'fa fa-eye-slash' : 'fa fa-eye'}></i>
                      </CInputGroupText>
                    </CInputGroup>
                    <CRow>
                      <label style={{ color: min ? 'green' : 'red' }}>
                        {min ? <CIcon icon={cilCheck} /> : <CIcon icon={cilX} />} Password must be
                        at least 8 characters long.
                      </label>
                      <label style={{ color: mixedCase ? 'green' : 'red' }}>
                        {mixedCase ? <CIcon icon={cilCheck} /> : <CIcon icon={cilX} />} Must Contain
                        an uppercase letter (A).
                      </label>
                      <label style={{ color: numbers ? 'green' : 'red' }}>
                        {numbers ? <CIcon icon={cilCheck} /> : <CIcon icon={cilX} />} Must Contain a
                        number.
                      </label>
                      <label style={{ color: symbols ? 'green' : 'red' }}>
                        {symbols ? <CIcon icon={cilCheck} /> : <CIcon icon={cilX} />} Must Contain a
                        special character (!, @, #, %, etc.)
                      </label>
                      <label
                        style={{
                          color:
                            password === passwordConfirmation && password !== '' ? 'green' : 'red',
                        }}
                      >
                        {password === passwordConfirmation && password !== '' ? (
                          <CIcon icon={cilCheck} />
                        ) : (
                          <CIcon icon={cilX} />
                        )}{' '}
                        Must match the password confirmation
                      </label>
                    </CRow>
                    <br />
                    <CRow>
                      <CCol xs={12}>
                        <label>
                          Know your password?{' '}
                          <CButton color="link" className="px-0">
                            Login
                          </CButton>
                        </label>
                      </CCol>
                    </CRow>
                    <CRow>
                      <CCol xs={12}>
                        <CButton
                          color="primary"
                          className="px-4"
                          onClick={handleSubmit}
                          disabled={isDisabled}
                        >
                          Reset Password
                        </CButton>
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default ResetPassword
