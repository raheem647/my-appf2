import React, { useEffect, useState } from 'react'
import { Form } from 'antd'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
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
import { YesNoOptions } from 'src/helpers/commons/dropdownOptions'

const EditManualAttendance = ({ visible, employee, onClose }) => {
  const Base = new BaseListing()
  const [form] = Form.useForm()
  const [EmployeeId, setEmployeeId] = useState(employee.id)
  const [ManualAttendance, setManualAttendance] = useState(employee.manual_attendance)
  const [errors, setErrors] = useState([])
  const save = () => {
    wtApiCall(
      'employees/' + employee.id,
      {
        employee_id: EmployeeId,
        manual_attendance: ManualAttendance,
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
        <CModalTitle className="text-white">Update Manual Attendance</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} initialValues={employee}>
          <div className="form-group">
            <label>Manual Attendance</label>
            <WidgetSelector
              options={YesNoOptions}
              placeHolder={'Please Select'}
              selectedValue={ManualAttendance}
              onChange={(values) => setManualAttendance(values.value)}
            />
            {errors.manual_attendance && <ErrorMessage messages={errors.manual_attendance} />}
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

export default EditManualAttendance
