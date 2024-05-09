import { CButton, CCard, CCardBody, CCol, CForm, CFormInput, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { relationshipOptions } from '../../helpers/commons/dropdownOptions'
import CnicInput from '../../widgets/InputFields/CnicInput'
import PhoneInput from 'src/widgets/InputFields/PhoneInput'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'

export default function Form(props) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [relationship, setRelationship] = useState('')
  const [cnic, setCnic] = useState('')
  const [mobile_no, setMobileNO] = useState('')
  const [home_phone, setHomePhone] = useState('')
  const [permanent_address, setPermanentAddress] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'next_of_kins' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        relationship: relationship,
        cnic: cnic,
        mobile_no: mobile_no,
        home_phone: home_phone,
        permanent_address: permanent_address,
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
        'next_of_kins/' + props.editId,
        {},
        'get',
        (response) => {
          setRelationship(response.data.relationship)
          setName(response.data.name)
          setCnic(response.data.cnic)
          setMobileNO(response.data.mobile_no)
          setHomePhone(response.data.home_phone)
          setPermanentAddress(response.data.permanent_address)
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
            <h4>{props.editId ? 'Edit' : 'Add New'} Next Of Kin</h4>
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
                    <label>Mobile no.</label>
                    <PhoneInput
                      placeholder="Enter Mobile no."
                      value={mobile_no}
                      onChange={(ev) => setMobileNO(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.mobile_no ? 'is-invalid' : ''}
                    />
                    {errors.mobile_no && <ErrorMessage messages={errors.mobile_no} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Home Phone</label>
                    <CFormInput
                      placeholder="Enter Home Phone"
                      value={home_phone}
                      onChange={(ev) => setHomePhone(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.home_phone ? 'is-invalid' : ''}
                    />
                    {errors.home_phone && <ErrorMessage messages={errors.home_phone} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Permanent Address</label>
                    <CFormInput
                      placeholder="Enter Permanent Address"
                      value={permanent_address}
                      onChange={(ev) => setPermanentAddress(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.permanent_address ? 'is-invalid' : ''}
                    />
                    {errors.permanent_address && (
                      <ErrorMessage messages={errors.permanent_address} />
                    )}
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
