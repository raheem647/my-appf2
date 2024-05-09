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
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import Loading from '../../helpers/commons/loader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [Name, setName] = useState('')
  const [Address, setAddress] = useState('')
  const [Phone, setPhone] = useState('')
  const [attachments, setAttachments] = useState([])
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('name', Name)
    formdata.append('address', Address)
    formdata.append('phone', Phone)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'rps_companies' + (props.editId > 0 ? '-update/' + props.editId : ''),
      formdata,
      'post',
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
        'rps_companies/' + props.editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
          setAddress(response.data.address)
          setPhone(response.data.phone)
          setAttachments(response.data.attachment)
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

  const onChange = (e) => {
    setAttachments(e)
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
              {props.editId ? 'Edit' : 'Add New'} Rps Company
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
                      value={Name}
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Address</label>
                    <CFormInput
                      placeholder="Enter Address"
                      value={Address}
                      onChange={(ev) => setAddress(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.address ? 'is-invalid' : ''}
                    />
                    {errors.address && <ErrorMessage messages={errors.address} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Phone</label>
                    <CFormInput
                      placeholder="Enter Phone"
                      value={Phone}
                      onChange={(ev) => setPhone(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.phone ? 'is-invalid' : ''}
                    />
                    {errors.phone && <ErrorMessage messages={errors.phone} />}
                  </div>
                </CCol>
              </CRow>
              <CRow>
                <CCol md={12}>
                  <div className="form-group">
                    <label>Logo</label>
                    <WidgetMediaUploader
                      onChange={(e) => onChange(e)}
                      attachments={attachments}
                      viewOnly={props.viewOnly}
                    />
                    {errors.attachments && <ErrorMessage messages={errors.attachments} />}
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
