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
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'

const EditPlNumber = ({ visible, employee, onClose }) => {
  const Base = new BaseListing()
  const [form] = Form.useForm()
  const [EmployeeId, setEmployeeId] = useState(employee.id)
  const [PlNumber, setPlNumber] = useState(employee.pl_number)
  const [errors, setErrors] = useState([])
  const save = () => {
    wtApiCall(
      'employees/' + employee.id,
      {
        employee_id: EmployeeId,
        pl_number: PlNumber,
        _action: 'personal_information',
      },
      'put',
      (response) => {
        // setEmployeeId(response.data.id)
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
        <CModalTitle className="text-white">Update Pl Number</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} initialValues={employee}>
          <div className="form-group">
            <label>Pl Number</label>
            <CFormInput
              placeholder="Enter Pl Number"
              type="number"
              value={PlNumber}
              onChange={(ev) => setPlNumber(ev.target.value)}
            />
            {errors.pl_number && <ErrorMessage messages={errors.pl_number} />}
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

export default EditPlNumber
