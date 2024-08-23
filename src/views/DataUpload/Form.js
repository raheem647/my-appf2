import { CButton, CCard, CCardBody, CCol, CForm, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'

import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'



export default function Form(props) {
  const { onClose, editId, viewOnly } = props
  const [isDisabled, setIsDisabled] = useState(false)

  const [from_date, setFromDate] = useState('')
  const [to_date, setToDate] = useState('')


  const [errors, setErrors] = useState([])

  const [attachments, setAttachments] = useState([])

  const onChange = (e) => {
    setAttachments(e)
  }
  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('from_date', from_date)
    formdata.append('to_date', to_date)
    attachments.forEach((item) => {
      formdata.append('file', item); // Assuming the backend expects a single file field named 'file'
    });

    wtApiCall(
      'employee_attendance_upload',
      formdata,
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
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



  useEffect(() => {
  }, [])

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardBody>
            <h4>Upload Excel</h4>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>

                <CCol md={4}>
                  <div className="form-group">
                    <label>From</label>
                    <WidgetDatePicker
                      value={from_date}
                      setDate={setFromDate}
                      placeholder="Select From Date"
                      className={errors.from_date ? 'is-invalid' : ''}
                    />
                    {errors.from_date && <ErrorMessage messages={errors.from_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>To</label>
                    <WidgetDatePicker
                      value={to_date}
                      setDate={setToDate}
                      placeholder="Select To Date"
                      className={errors.to_date ? 'is-invalid' : ''}
                    />
                    {errors.to_date && <ErrorMessage messages={errors.to_date} />}
                  </div>
                </CCol>

              </CRow>
              <CRow>
                <CCol md={12}>
                  <div className="form-group">
                    <label>Upload Excel File</label>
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
              <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                Submit
              </CButton>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
