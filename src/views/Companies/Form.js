import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'

export default function Form(props) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [country, setCountry] = useState('')
  const [city, setCity] = useState('')
  const [Logo, setLogo] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'companies' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        email: email,
        address: address,
        country: country,
        city: city,
        logo:Logo,
      },
      props.editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        props.onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {
    if (props.editId !== 0) {
      wtApiCall(
        'companies/' + props.editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
          setEmail(response.data.email)
          setAddress(response.data.address)
          setCountry(response.data.country)
          setCity(response.data.city)
          setLogo(response.data.logo)
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  useEffect(() => {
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
            <CCardTitle className="text-white">
              {props.editId ? 'Edit' : 'Add New'} Company
            </CCardTitle>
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
                      value={email}
                      onChange={(ev) => setEmail(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.email ? 'is-invalid' : ''}
                    />
                    {errors.email && <ErrorMessage messages={errors.email} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Address</label>
                    <CFormInput
                      placeholder="Enter Address"
                      value={address}
                      onChange={(ev) => setAddress(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.address ? 'is-invalid' : ''}
                    />
                    {errors.address && <ErrorMessage messages={errors.address} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Country</label>
                    <CFormInput
                      placeholder="Enter Country"
                      value={country}
                      onChange={(ev) => setCountry(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.country ? 'is-invalid' : ''}
                    />
                    {errors.country && <ErrorMessage messages={errors.country} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>City</label>
                    <CFormInput
                      placeholder="Enter City"
                      value={city}
                      onChange={(ev) => setCity(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.city ? 'is-invalid' : ''}
                    />
                    {errors.city && <ErrorMessage messages={errors.city} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Logo</label>
                    <CFormInput
                      placeholder="Enter Logo Name"
                      value={Logo}
                      onChange={(ev) => setLogo(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.logo ? 'is-invalid' : ''}
                    />
                    {errors.logo && <ErrorMessage messages={errors.logo} />}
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
