import React, { useEffect, useState } from 'react'
import { Form } from 'antd'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
import { GradeOptions } from '../../helpers/commons/dropdownOptions'
import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CButton,
  CModalFooter,
  CFormInput,
} from '@coreui/react'
import BaseListing from 'src/BaseListings'

const EditAttendanceChangeLimit = ({ visible, employee, onClose }) => {
  const Base = new BaseListing()
  const [form] = Form.useForm()
  const [EmployeeId, setEmployeeId] = useState(employee.id)
  const [AttendanceChangeLimit, setAttendanceChangeLimit] = useState(
    employee.attendance_change_monthly_limit,
  )
  const [errors, setErrors] = useState([])
  const save = () => {
    wtApiCall(
      'employees/' + employee.id,
      {
        employee_id: EmployeeId,
        attendance_change_monthly_limit: AttendanceChangeLimit,
        _action: 'personal_information',
      },
      'put',
      (response) => {
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  return (
    <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Update Attendance Change Limit</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} initialValues={employee}>
          <div className="form-group">
            <label>Attendance Change Limit</label>
            <CFormInput
              type="number"
              value={AttendanceChangeLimit}
              onChange={(ev) => setAttendanceChangeLimit(ev.target.value)}
              className={errors.attendance_change_monthly_limit ? 'is-invalid' : ''}
            />
            {errors.attendance_change_monthly_limit && (
              <ErrorMessage messages={errors.attendance_change_monthly_limit} />
            )}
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
  )
}

export default EditAttendanceChangeLimit
