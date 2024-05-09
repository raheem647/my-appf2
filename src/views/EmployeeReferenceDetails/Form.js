import {
  CButton,
  CCard,
  CCardBody,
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
import PhoneInput from '../../widgets/InputFields/PhoneInput'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'

export default function Form(props) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [relationship, setRelationship] = useState('')
  const [organization, setOrganization] = useState('')
  const [designation, setDesignation] = useState('')
  const [email, setEmail] = useState('')
  const [contact, setContact] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employee_reference_details' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        relationship: relationship,
        organization: organization,
        designation: designation,
        email: email,
        contact: contact,
        employee_id: props.employee_id,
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
        'employee_reference_details/' + props.editId,
        {},
        'get',
        (response) => {
          setRelationship(response.data.relationship)
          setName(response.data.name)
          setOrganization(response.data.organization)
          setContact(response.data.contact)
          setEmail(response.data.email)
          setDesignation(response.data.designation)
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
          <CCardBody>
            <h4>{props.editId ? 'Edit' : 'Add New'} Employee Reference Detail</h4>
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
                    <label>Organization</label>
                    <CFormInput
                      placeholder="Enter Organization"
                      value={organization}
                      onChange={(ev) => setOrganization(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.organization ? 'is-invalid' : ''}
                    />
                    {errors.organization && <ErrorMessage messages={errors.organization} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Designation</label>
                    <CFormInput
                      placeholder="Enter Designation"
                      value={designation}
                      onChange={(ev) => setDesignation(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.designation ? 'is-invalid' : ''}
                    />
                    {errors.designation && <ErrorMessage messages={errors.designation} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Relationship</label>
                    <CFormInput
                      placeholder="Enter Relationship"
                      value={relationship}
                      onChange={(ev) => setRelationship(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.relationship ? 'is-invalid' : ''}
                    />
                    {errors.relationship && <ErrorMessage messages={errors.relationship} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Email</label>
                    <CFormInput
                      placeholder="Enter Email"
                      type="email"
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
                    <label>Contact</label>
                    <PhoneInput
                      placeholder="Enter Contact"
                      value={contact}
                      onChange={(ev) => setContact(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.contact ? 'is-invalid' : ''}
                    />
                    {errors.contact && <ErrorMessage messages={errors.contact} />}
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
