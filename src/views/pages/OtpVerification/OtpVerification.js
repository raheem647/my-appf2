import React, { useEffect, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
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
import { cilLockLocked } from '@coreui/icons'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import Loading from 'src/helpers/commons/loader'

const OtpVerification = () => {
  const [timer, setTimer] = useState(300)
  const [otp, setOtp] = useState('')
  const [attempts, setAttempts] = useState(5)
  const [resendDisabled, setResendDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [isDisabled, setIsDisabled] = useState(false)

  const navigate = useNavigate()
  const { state } = useLocation()
  const { email } = state
  useEffect(() => {
    const countdown = setInterval(() => {
      if (timer > 0) {
        setTimer((prevTimer) => prevTimer - 1)
      } else {
        setResendDisabled(false)
        clearInterval(countdown)
      }
    }, 1000)

    return () => clearInterval(countdown)
  }, [timer])

  const handleResendClick = () => {
    setResendDisabled(true)
    setIsDisabled(true)
    wtApiCall(
      'forgot-password',
      {
        email: email,
      },
      'POST',
      (response) => {
        alert('OTP has been resend')
        setAttempts(attempts - 1)
        setTimer(300)
      },
      (error) => {
        alert(error.message)
        setIsLoading(false)
        setIsDisabled(false)
      },
    )
  }

  const handleSubmit = () => {
    if (attempts !== 0) {
      setIsLoading(true)
      wtApiCall(
        'verify-otp',
        {
          email: email,
          otp: otp,
        },
        'POST',
        (response) => {
          navigate('/reset_password', { state: { email: email } })
        },
        (error) => {
          alert(error.message)
          setIsLoading(false)
        },
      )
    } else {
      alert('Maximum attempts have been reached. Please try again after 30 mins')
    }
  }

  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={8}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm>
                    <h1>Verify Your Account</h1>
                    <p className="text-medium-emphasis">
                      Your code was sent to you via email. Please enter the OTP to verify your
                      account
                    </p>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilLockLocked} />
                      </CInputGroupText>
                      <CFormInput
                        type="OTP"
                        placeholder="Enter OTP"
                        autoComplete="current-OTP"
                        value={otp}
                        onChange={(ev) => setOtp(ev.target.value)}
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol xs={6}>
                        {isLoading ? (
                          Loading
                        ) : (
                          <CButton color="primary" className="px-4" onClick={() => handleSubmit()}>
                            Submit
                          </CButton>
                        )}
                      </CCol>
                    </CRow>
                  </CForm>
                </CCardBody>
              </CCard>
              <CCard className="text-white bg-primary py-5" style={{ width: '44%' }}>
                <CCardBody className="text-center">
                  <div>
                    <p style={{ fontWeight: 'bold' }}>Attempts Remaining: {attempts}</p>
                    <p style={{ fontWeight: 'bold' }}>
                      Time Remaining: {Math.floor(timer / 60)}:{timer % 60 < 10 ? '0' : ''}
                      {timer % 60}
                    </p>
                    {timer === 0 && (
                      <CButton
                        color="primary"
                        className="mt-3"
                        active
                        tabIndex={-1}
                        onClick={handleResendClick}
                        disabled={isDisabled}
                      >
                        Resend OTP
                      </CButton>
                    )}
                  </div>
                </CCardBody>
              </CCard>
            </CCardGroup>
          </CCol>
        </CRow>
      </CContainer>
    </div>
  )
}

export default OtpVerification
