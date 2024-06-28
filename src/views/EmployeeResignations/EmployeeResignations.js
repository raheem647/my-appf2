import {
  CButton,
  CCloseButton,
  CFormTextarea,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import BaseListing from 'src/BaseListings'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { ResignationTypeOptions } from 'src/helpers/commons/dropdownOptions'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function EmployeeResignations({ visible, onClose, employeeId }) {
  const Base = new BaseListing()
  const [resignation_date, setResignationDate] = useState('')
  const [effective_date, setEffectiveDate] = useState('')
  const [type, setType] = useState('')
  const [attachments, setAttachments] = useState([])
  const [reason, setReason] = useState('')
  const [isDisabled, setIsDisabled] = useState(false)

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('resignation_date', resignation_date)
    formdata.append('effective_date', effective_date)
    formdata.append('type', type)
    formdata.append('reason', reason)
    formdata.append('employee_id', employeeId)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'employee_resignations',
      formdata,
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
      },
    )
  }

  const onChange = (e) => {
    setAttachments(e)
  }

  useEffect(() => { }, [])

  let dateLabel = 'Resignation Date';
  if (type === 2) {
    dateLabel = 'Termination Date';
  } else if (type === 3) {
    dateLabel = 'Discontinuation Date';
  } else if (type === 4) {
    dateLabel = 'Retirement Date';
  }
  else if (type === 5) {
    dateLabel = 'Date of Death'
  }

  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Employee Resignation</CModalTitle>
          <CCloseButton white onClick={() => onClose()} />
        </CModalHeader>
        <CModalBody>
          <div className="form-group">
            <label>Type</label>
            <WidgetSelector
              options={ResignationTypeOptions}
              placeHolder={'Please Select'}
              selectedValue={type}
              onChange={(values) => setType(values.value)}
            />
          </div>
          <div className="form-group">
            <label>{dateLabel}</label>
            <WidgetDatePicker
              value={resignation_date}
              setDate={setResignationDate}
              placeholder="Select Date"
            // className={errors.resignation_date ? 'is-invalid' : ''}
            />
          </div>
          <div className="form-group">
            <label>Effective Date</label>
            <WidgetDatePicker
              value={effective_date}
              setDate={setEffectiveDate}
              placeholder="Select Effective Date"
            // className={errors.effective_date ? 'is-invalid' : ''}
            />
          </div>
          <div className="form-group">
            <label>Reason</label>
            <CFormTextarea
              placeholder="Enter Reason"
              value={reason}
              onChange={(ev) => setReason(ev.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Resignation Letter</label>
            <WidgetMediaUploader onChange={(e) => onChange(e)} attachments={attachments} />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
            Process
          </CButton>
          <CButton color="secondary" onClick={() => onClose()}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
