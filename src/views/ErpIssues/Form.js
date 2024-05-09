import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CFormTextarea,
  CInputGroup,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import Loading from '../../helpers/commons/loader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function Form(props) {
  const { onClose, editId, viewOnly } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [Subject, setSubject] = useState('')
  const [Description, setDescription] = useState('')
  const [attachments, setAttachments] = useState([])
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('subject', Subject)
    formdata.append('description', Description)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'erp_issues' + (editId > 0 ? '-update/' + editId : ''),
      formdata,
      'put',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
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
    if (editId !== 0) {
      wtApiCall(
        'erp_issues/' + editId,
        {},
        'get',
        (response) => {
          setSubject(response.data.subject)
          setDescription(response.data.description)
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
            <CCardTitle className="text-white">{editId ? 'Edit' : 'Add New'} Erp Issue</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Subject</label>
                    <CFormInput
                      placeholder="Enter Subject"
                      value={Subject}
                      onChange={(ev) => setSubject(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.subject ? 'is-invalid' : ''}
                    />
                    {errors.subject && <ErrorMessage messages={errors.subject} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Description</label>
                    <CFormTextarea
                      placeholder="Enter Description"
                      value={Description}
                      onChange={(ev) => setDescription(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.description ? 'is-invalid' : ''}
                    />
                    {errors.description && <ErrorMessage messages={errors.description} />}
                  </div>
                </CCol>
              </CRow>
              <CRow>
                <CCol md={12}>
                  <div className="form-group">
                    <label>Attachment</label>
                    <WidgetMediaUploader
                      onChange={(e) => onChange(e)}
                      attachments={attachments}
                      viewOnly={viewOnly}
                    />
                    {errors.attachments && <ErrorMessage messages={errors.attachments} />}
                  </div>
                </CCol>
              </CRow>
              <br />
              {!viewOnly && (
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
