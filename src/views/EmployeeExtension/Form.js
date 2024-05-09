import React, { useEffect, useState } from 'react'
import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CCol,
  CRow,
} from '@coreui/react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from 'src/helpers/commons/loader'

export default function EmployeeExtensionForm({
  visible,
  onClose,
  employeeData,
  viewOnly = false,
  editId = 0,
  reloadData
}) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [employee, setEmployee] = useState(employeeData)
  const [extensiondate, setExtensiondate] = useState('')
  const [reason, setReason] = useState('')
  const [employeeId, setEmployeeId] = useState(employee ? employee.id : null)

  const [attachments, setAttachments] = useState([])
  const [errors, setErrors] = useState([])

  const save = () => {
    const formdata = new FormData()
    formdata.append('employee_id', employeeId)
    formdata.append('extension_date', extensiondate)
    formdata.append('reason', reason)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'employee_extensions',
      formdata,
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        reloadData()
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
        'employee_extension/' + editId,
        {},
        'get',
        (response) => {
          setformData(response.data)
          setEmployee(response.data.employee)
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
    <CModal backdrop="static" visible={visible} onClose={onClose} size="md">
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Employee Extension Form</CModalTitle>
        <CCloseButton white onClick={onClose} />
      </CModalHeader>
      <CModalBody>
        <CRow>
          <CCol md={12}>
            <div className="form-group">
              <label>Extension Date</label>
              <WidgetDatePicker
                value={extensiondate}
                setDate={setExtensiondate}
                className={errors.extensiondate ? 'is-invalid' : ''}
              />
              {errors.extensiondate && <ErrorMessage messages={errors.extensiondate} />}
            </div>
          </CCol>
          <CCol md={12}>
            <div className="form-group">
              <label>Reason</label>
              <textarea
                className="form-control"
                value={reason}
                onChange={(ev) => setReason(ev.target.value)}
                readOnly={viewOnly}
              />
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
            </div>
          </CCol>
        </CRow>
      </CModalBody>

      <CModalFooter>
        <CButton color="primary" onClick={save}>
          Save
        </CButton>
        <CButton color="secondary" onClick={onClose}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}
