import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardGroup,
  CCol,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilLockLocked, cilUser } from '@coreui/icons'
import { wtApiCall } from '../../../helpers/commons/ApiWrapper'
import { wtSaveToLocalStorage } from '../../../helpers/commons/LocalStorage'
import { lzNotifyErrorMessageFromResult } from '../../../helpers/commons/notifications'
import { currentDateTime } from '../../../helpers/commons/moment'
import './login.css'
import Loading from '../../../helpers/commons/loader'
import '../../../../node_modules/font-awesome/css/font-awesome.min.css'
import { useDispatch } from 'react-redux'

const Login = () => {
  const dispatch = useDispatch()
  const [isLoadingLogin, setIsLoadingLogin] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()
  wtSaveToLocalStorage('authUser', null)
  wtSaveToLocalStorage('company_id', 0)
  wtSaveToLocalStorage('company_name', '')
  wtSaveToLocalStorage('logo', '')
  wtSaveToLocalStorage('authToken', '')
  wtSaveToLocalStorage('idle_timeout', '')
  wtSaveToLocalStorage('rights', [])
  wtSaveToLocalStorage('branches', [])
  wtSaveToLocalStorage('default_branch_name', '')
  wtSaveToLocalStorage('default_branch_id', null)
  // Dispatch logout to redux store
  dispatch({ type: 'set', authUser: null, authToken: '', company_id: 0, company_name: '',logo:'', idle_timeout: '', rights: [], branches: [], default_branch_name: '', default_branch_id: null });

  const doLogin = (e) => {
    e.preventDefault()
    setIsLoadingLogin(true)
    wtApiCall(
      'login',
      {
        email: email,
        password: password,
      },
      'post',
      (result) => {
        dispatch({
          type: 'set',
          loggedInAttempt: true,
          authUser: result.data.user,
          authToken: result.data.token,
          company_id: result.data.company_id,
          company_name: result.data.company_name,
          logo: result.data.logo,
          rights: result.data.rights,
          branches: result.data.branches,
          default_branch_name: result.data.default_branch_name,
          default_branch_id: result.data.default_branch_id,
          idle_timeout: currentDateTime(),
        })
        wtSaveToLocalStorage('authUser', result.data.user)
        wtSaveToLocalStorage('company_id', result.data.company_id)
        wtSaveToLocalStorage('company_name', result.data.company_name)
        wtSaveToLocalStorage('logo', result.data.logo)
        wtSaveToLocalStorage('authToken', result.data.token)
        wtSaveToLocalStorage('rights', result.data.rights)
        wtSaveToLocalStorage('branches', result.data.branches)
        wtSaveToLocalStorage('default_branch_name', result.data.default_branch_name)
        wtSaveToLocalStorage('default_branch_id', result.data.default_branch_id)
        wtSaveToLocalStorage('idle_timeout', currentDateTime())
        navigate('dashboard')
        setIsLoadingLogin(false)
      },
      (error) => {
        alert(error.message)
        setIsLoadingLogin(false)
      },
    )
  }

  const handleKeyUp = (key, event) => {
    if (key === 'email') {
      setEmail(event.target.value)
    }
    if (key === 'password') {
      setPassword(event.target.value)
    }
  }
  return (
    <CRow style={{ height: '100%', width: '99%' }} className="main-div">
      <CCol
        md="8"
        lg="8"
        className={'NotForMobile loginLeftPanel'}
        style={{ background: 'url("assets/Login-Image.jpg")' }}
      >
        {/* <h4>Nice To see you again</h4>
        <h1>WELCOME BACK</h1> */}
      </CCol>
      <CCol md={4}>
        <CCardGroup>
          <CCard className="p-4">
            {/* <img src={'assets/logo.png'} alt="Conexion Logo" style={{ width: '80%',margin:'auto',marginBottom:'40%' }} /> */}
            <CCardBody style={{marginTop:'50%'}}>
              <CForm onSubmit={doLogin}>
                <h1>Login</h1>
                <p className="text-medium-emphasis">Sign In to your account</p>
                <CInputGroup className="mb-3">
                  <CInputGroupText>
                    <CIcon icon={cilUser} />
                  </CInputGroupText>
                  <CFormInput
                    className="form-control"
                    type="email"
                    placeholder="Email"
                    autoComplete="username"
                    value={email}
                    onChange={(event) => handleKeyUp('email', event)}
                  />
                </CInputGroup>
                <CInputGroup className="mb-4">
                  <CInputGroupText>
                    <CIcon icon={cilLockLocked} />
                  </CInputGroupText>
                  <CFormInput
                    type={showPassword ? 'text' : 'password'}
                    placeholder="Password"
                    autoComplete="current-password"
                    value={password}
                    onChange={(event) => handleKeyUp('password', event)}
                  />
                  <CInputGroupText
                    style={{ cursor: 'pointer' }}
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'}></i>
                  </CInputGroupText>
                </CInputGroup>
                <CRow>
                  <CCol xs={6}>
                    {isLoadingLogin ? (
                      Loading
                    ) : (
                      <CButton color="primary" className="px-4" type="submit">
                        Login
                      </CButton>
                    )}
                  </CCol>
                  <CCol xs={6} className="text-right">
                    <CButton
                      color="link"
                      className="px-0"
                      onClick={() => navigate('/forgot_password')}
                    >
                      Forgot password?
                    </CButton>
                  </CCol>
                </CRow>
              </CForm>
            </CCardBody>
          </CCard>
        </CCardGroup>
      </CCol>
    </CRow>
  )
}

export default Login
