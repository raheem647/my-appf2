import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CInputGroup,
  CInputGroupText,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetCompanySelector from '../../widgets/Selectors/WidgetCompanySelector'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import Loading from '../../helpers/commons/loader'
import BaseListing from 'src/BaseListings'
import '../../../node_modules/font-awesome/css/font-awesome.min.css'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [companies, setCompanies] = useState([])
  const [company_id, setCompanyId] = useState(0)
  const [company_name, setCompanyName] = useState('')
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [password_confirmation, setPasswordConfirmation] = useState('')
  const [is_active, setIsActive] = useState(1)
  const [showPassword, setShowPassword] = useState(false)
  const [errors, setErrors] = useState([])

  const options = [
    { value: 1, label: 'Yes' },
    { value: 0, label: 'No' },
  ]

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'users' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        company_id: company_id,
        name: name,
        email: email,
        password: password,
        password_confirmation: password_confirmation,
        is_active: is_active,
      },
      props.editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        props.onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {
    if (props.editId !== 0) {
      wtApiCall(
        'users/' + props.editId,
        {},
        'get',
        (response) => {
          setCompanyId(response.data.company_id)
          setCompanyName(response.data.company_name)
          setName(response.data.name)
          setEmail(response.data.email)
          setIsActive(response.data.is_active)
          setIsLoading(false)
        },
        (error) => {
          // console.log(error.message);
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  const changeValues = (key, val) => {
    if (key === 'company_id') {
      setCompanyId(val.value)
      setCompanyName(val.label)
    }
  }

  useEffect(() => {
    Base.dropdownData('companies', {}, [setCompanies], 1)
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{props.editId ? 'Edit' : 'Add New'} User</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Company</label>
                    <WidgetCompanySelector
                      companies={props.companies}
                      displayValue={company_name}
                      value={company_id}
                      placeholder="Select Company"
                      onChange={(values) => changeValues('company_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('companies', {}, [setCompanies], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.company_id && <ErrorMessage messages={errors.company_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Name</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={name}
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Email</label>
                    <CFormInput
                      placeholder="Enter Email"
                      type="emails"
                      value={email}
                      onChange={(ev) => setEmail(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.email ? 'is-invalid' : ''}
                    />
                  </div>
                  {errors.email && <ErrorMessage messages={errors.email} />}
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Password</label>
                    <CInputGroup>
                      <CFormInput
                        placeholder="Enter Password"
                        type={showPassword ? 'text' : 'password'}
                        value={password}
                        onChange={(ev) => setPassword(ev.target.value)}
                        readOnly={props.viewOnly}
                        className={errors.password ? 'is-invalid' : ''}
                      />
                      <CInputGroupText
                        style={{ cursor: 'pointer' }}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'}></i>
                      </CInputGroupText>
                    </CInputGroup>
                    {errors.password && <ErrorMessage messages={errors.password} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Confirm Password</label>
                    <CInputGroup>
                      <CFormInput
                        placeholder="Confirm Password"
                        type={showPassword ? 'text' : 'password'}
                        value={password_confirmation}
                        onChange={(ev) => setPasswordConfirmation(ev.target.value)}
                        readOnly={props.viewOnly}
                        className={errors.password ? 'is-invalid' : ''}
                      />
                      <CInputGroupText
                        style={{ cursor: 'pointer' }}
                        onClick={() => setShowPassword(!showPassword)}
                      >
                        <i className={showPassword ? 'fa fa-eye-slash' : 'fa fa-eye'}></i>
                      </CInputGroupText>
                    </CInputGroup>
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Active</label>
                    <WidgetSelector
                      options={options}
                      placeHolder={'Select Is Active?'}
                      selectedValue={is_active}
                      onChange={(values) => setIsActive(values.value)}
                      viewOnly={props.viewOnly}
                    />
                  </div>
                </CCol>
              </CRow>
              <br />
              {!props.viewOnly && (
                <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                  Submit
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
