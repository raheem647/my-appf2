import React, { useEffect, useState } from 'react'
import { Form } from 'antd'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { FileStatusOptions } from 'src/helpers/commons/dropdownOptions'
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
} from '@coreui/react'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import BaseListing from 'src/BaseListings'

const EditReportingTo = ({ visible, employee, onClose }) => {
  const Base = new BaseListing()
  const [form] = Form.useForm()

  const [EmployeeName, setEmployeeName] = useState(employee.reporting_to_name)
  const [Employees, setEmployees] = useState([])
  const [EmployeeId, setEmployeeId] = useState(employee.reporting_to_id)

  const [errors, setErrors] = useState([])

  const changeValues = (key, val) => {
    if (key === 'reporting_to_id') {
      setEmployeeId(val.value)
      setEmployeeName(val.label)
    }
  }

  const save = () => {
    wtApiCall(
      'employees/' + employee.id,
      {
        reporting_to_id: EmployeeId,
        _action: 'personal_information',
      },
      'PUT',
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

  useEffect(() => {
    Base.dropdownData('employees', {}, [setEmployees], 1)
  }, [])

  return (
    <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Update Repoting To</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} initialValues={employee}>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Employee:</label>
            <WidgetEmployeeSelector
              employees={Employees}
              displayValue={EmployeeName}
              value={EmployeeId}
              placeholder="Select Employee"
              onChange={(values) => changeValues('reporting_to_id', values)}
              reloadDropdownData={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
            />
            {errors.reporting_to_id && <ErrorMessage messages={errors.reporting_to_id} />}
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

export default EditReportingTo
