import { CButton, CCard, CCardBody, CCol, CForm, CFormInput, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import CnicInput from '../../widgets/InputFields/CnicInput'
import { relationshipOptions } from 'src/helpers/commons/dropdownOptions'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function Form(props) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [relationship, setRelationship] = useState('')
  const [name, setName] = useState('')
  const [date_of_birth, setDateOfBirth] = useState('')
  const [cnic, setCnic] = useState('')
  const [occupation, setOccupation] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'family_particulars' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        relationship: relationship,
        date_of_birth: date_of_birth,
        cnic: cnic,
        occupation: occupation,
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
        'family_particulars/' + props.editId,
        {},
        'get',
        (response) => {
          setRelationship(response.data.relationship)
          setName(response.data.name)
          setDateOfBirth(response.data.date_of_birth)
          setCnic(response.data.cnic)
          setOccupation(response.data.occupation)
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
            <h4> {props.editId ? 'Edit' : 'Add New'} Family Particular</h4>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Relationship</label>
                    <WidgetSelector
                      options={relationshipOptions}
                      placeHolder={'Please Select'}
                      selectedValue={relationship}
                      onChange={(values) => setRelationship(values.value)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.relationship && <ErrorMessage messages={errors.relationship} />}
                  </div>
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
                    <label>Date of Birth</label>
                    <WidgetDatePicker
                      value={date_of_birth}
                      setDate={setDateOfBirth}
                      placeholder="Select Date of Birth"
                      className={errors.date_of_birth ? 'is-invalid' : ''}
                    />
                    {errors.date_of_birth && <ErrorMessage messages={errors.date_of_birth} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>CNIC</label>
                    <CnicInput
                      placeholder="Enter Cnic"
                      value={cnic}
                      onChange={(ev) => setCnic(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.cnic ? 'is-invalid' : ''}
                    />
                    {errors.cnic && <ErrorMessage messages={errors.cnic} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Occupation</label>
                    <CFormInput
                      placeholder="Enter Occupation"
                      value={occupation}
                      onChange={(ev) => setOccupation(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.occupation ? 'is-invalid' : ''}
                    />
                    {errors.occupation && <ErrorMessage messages={errors.occupation} />}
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
