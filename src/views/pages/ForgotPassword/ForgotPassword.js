import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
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
import { cilUser } from '@coreui/icons'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
import Loading from 'src/helpers/commons/loader'

const ForgotPassword = () => {
  const [email, setEmail] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const handleSubmit = () => {
    if (email) {
      setIsLoading(true)
      wtApiCall(
        'forgot-password',
        {
          email: email
        },
        'POST',
        (response) => {
          navigate('/otp_verification', { state: { email: email } })
        },
        (error) => {
          alert(error.message)
          setIsLoading(false)
        }
      )
    }
  }
  const navigate = useNavigate()
  return (
    <div className="bg-light min-vh-100 d-flex flex-row align-items-center">
      <CContainer>
        <CRow className="justify-content-center">
          <CCol md={6}>
            <CCardGroup>
              <CCard className="p-4">
                <CCardBody>
                  <CForm>
                    <h1>Forgot Your Password?</h1>
                    <p className="text-medium-emphasis">
                      Enter your email address and we will send you instruction to reset your
                      password
                    </p>
                    <CInputGroup className="mb-4">
                      <CInputGroupText>
                        <CIcon icon={cilUser} />
                      </CInputGroupText>
                      <CFormInput
                        className="form-control"
                        type="email"
                        placeholder="Email"
                        autoComplete="username"
                        value={email}
                        onChange={(ev) => setEmail(ev.target.value)}
                      />
                    </CInputGroup>
                    <CRow>
                      <CCol xs={3}>
                        <Link to="/login">
                          <CButton color="warning">
                            <i className="fa fa-arrow-left"></i>
                            Back
                          </CButton>
                        </Link>
                      </CCol>
                      <CCol xs={3}></CCol>
                      <CCol xs={3}></CCol>
                      <CCol xs={3}>
                        {isLoading ? (
                          Loading
                        ) : (

                          <CButton color="primary" onClick={() => handleSubmit()}>
                            Continue <i className="fa fa-arrow-right"></i>
                          </CButton>
                        )}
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

export default ForgotPassword
