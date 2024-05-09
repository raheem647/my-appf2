import { Form, Input } from 'antd'
import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CButton,
  CModalFooter,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import WidgetDesignationSelector from '../../widgets/Selectors/WidgetDesignationSelector'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function DesignationEditForm({ visible, onClose, employeeId }) {
  const Base = new BaseListing()
  const [designations, setDesignations] = useState([])
  const [designationId, setDesignationId] = useState(0)
  const [DesignationName, setDesignationName] = useState('')
  const [effective_date, setEffectiveDate] = useState('')
  const [attachments, setAttachments] = useState([])
  const [remarks, setRemarks] = useState('')
  const [isDisabled, setIsDisabled] = useState(false)
  const [errors, setErrors] = useState([])

  const changeValues = (key, val) => {
    if (key === 'designation_id') {
      setDesignationId(val.value)
      setDesignationName(val.label)
    }
  }

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('designation_id', designationId)
    formdata.append('effective_date', effective_date)
    formdata.append('remarks', remarks)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'edit_designation/' + employeeId,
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
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const onChange = (e) => {
    setAttachments(e)
  }

  useEffect(() => {
    Base.dropdownData('designations', {}, [setDesignations], 1)
  }, [])
  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Edit Designation</CModalTitle>
          <CCloseButton white onClick={() => onClose()} />
        </CModalHeader>
        <CModalBody>
          <Form>
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Desigantion:</label>
              <WidgetDesignationSelector
                designations={designations}
                displayValue={DesignationName}
                value={designationId}
                placeholder="Select Designation"
                onChange={(values) => changeValues('designation_id', values)}
                reloadDropdownData={() =>
                  Base.dropdownData('designations', {}, [setDesignations], 1)
                }
              />
              {errors.designation_id && <ErrorMessage messages={errors.designation_id} />}
            </div>
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Effective Date:</label>
              <WidgetDatePicker
                value={effective_date}
                setDate={setEffectiveDate}
                placeholder="Select Effective Date"
                className={errors.effective_date ? 'is-invalid' : ''}
              />
              {errors.effective_date && <ErrorMessage messages={errors.effective_date} />}
            </div>
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Remarks:</label>
              <Input.TextArea
                placeholder="Enter Remarks"
                value={remarks}
                onChange={(ev) => setRemarks(ev.target.value)}
                className={errors.remarks ? 'is-invalid' : ''}
              />
              {errors.remarks && <ErrorMessage messages={errors.remarks} />}
            </div>
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Designation Letter:</label>
              <WidgetMediaUploader onChange={(e) => onChange(e)} attachments={attachments} />
              {errors.attachments && <ErrorMessage messages={errors.attachments} />}
            </div>
          </Form>
        </CModalBody>
        <CModalFooter>
          <CButton color="primary" onClick={() => save()}>
            Save
          </CButton>
          <CButton color="secondary" onClick={() => onClose()}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
