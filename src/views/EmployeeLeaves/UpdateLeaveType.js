import React, { useEffect, useState } from 'react'

import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CButton,
  CModalFooter,
} from '@coreui/react'
import WidgetLeaveTypeSelector from 'src/widgets/Selectors/WidgetLeaveTypeSelector'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'

const UpdateLeaveType = ({ visible, onClose, employee_id,getData }) => {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [LeaveTypes, setLeaveTypes] = useState([])
  const [LeaveTypeId, setLeaveTypeId] = useState(0)
  const [LeaveTypeName, setLeaveTypeName] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employee_leave_status',
      {
        leave_type_id: LeaveTypeId,
        employee_id: employee_id,
      },
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        getData()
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

  const changeValues = (key, val) => {
    if (key === 'leave_type_id') {
      setLeaveTypeId(val.value)
      setLeaveTypeName(val.label)
    }
  }

  useEffect(() => {
    Base.dropdownData('leave_types', {}, [setLeaveTypes], 1)
  }, [])

  return (
    <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Update Leave Type</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <div className="form-group">
          <label>Leave Type</label>
          <WidgetLeaveTypeSelector
            leave_types={LeaveTypes}
            displayValue={LeaveTypeName}
            value={LeaveTypeId}
            placeholder="Select Leave Type"
            onChange={(values) => changeValues('leave_type_id', values)}
            reloadDropdownData={() => Base.dropdownData('leave_types', {}, [setLeaveTypes], 1)}
          />
          {errors.leave_type_id && <ErrorMessage messages={errors.leave_type_id} />}
        </div>
      </CModalBody>
      <br />
      <CModalFooter>
        <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
          Save
        </CButton>
        <CButton color="secondary" onClick={() => onClose()}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default UpdateLeaveType
