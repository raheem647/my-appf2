import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CCloseButton,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetAttendanceMachineSelector from 'src/widgets/Selectors/WidgetAttendanceMachineSelector'

export default function Form({ visible, onClose, EmployeeId }) {
  const [isDisabled, setIsDisabled] = useState(false)
  const Base = new BaseListing()
  const [AttendanceMachines, setAttendanceMachines] = useState([])
  const [AttendanceMachineId, setAttendanceMachineId] = useState(0)
  const [AttendanceMachineName, setAttendanceMachineName] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employee_enrollments',
      {
        attendance_machine_id: AttendanceMachineId,
        employee_id: EmployeeId
      },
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

  const changeValues = (key, val) => {
    if (key === 'attendance_machine_id') {
      setAttendanceMachineId(val.value)
      setAttendanceMachineName(val.label)
    }
  }

  useEffect(() => {
    Base.dropdownData('attendance_machines', {}, [setAttendanceMachines], 1)
  }, [])

  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Employee Enrollment</CModalTitle>
          <CCloseButton white onClick={() => onClose()} />
        </CModalHeader>
        <CModalBody>
          <div className="form-group">
            <label>Attendance Machine</label>
            <WidgetAttendanceMachineSelector
              attendance_machines={AttendanceMachines}
              displayValue={AttendanceMachineName}
              value={AttendanceMachineId}
              placeholder="Select Attendance Machine"
              onChange={(values) => changeValues('attendance_machine_id', values)}
              reloadDropdownData={() =>
                Base.dropdownData('attendance_machines', {}, [setAttendanceMachines], 1)
              }
            />
            {errors.attendance_machine_id && (
              <ErrorMessage messages={errors.attendance_machine_id} />
            )}
          </div>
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
