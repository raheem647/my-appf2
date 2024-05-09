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
import { JobTypeOptions } from 'src/helpers/commons/dropdownOptions'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

const EditJobType = ({ visible, employee, onClose }) => {
  const Base = new BaseListing()
  const [form] = Form.useForm()
  const [EmployeeId, setEmployeeId] = useState(employee.id)
  const [JobType, setJobType] = useState(employee.job_status)
  const [ExpiryDate, setExpiryDate] = useState(employee.expiry_date)
  const [errors, setErrors] = useState([])
  const save = () => {
    wtApiCall(
      'employees/' + employee.id,
      {
        employee_id: EmployeeId,
        job_status: JobType,
        expiry_date: ExpiryDate,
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
        <CModalTitle className="text-white">Update Job Type</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} initialValues={employee}>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Job Type:</label>
            <WidgetSelector
              options={JobTypeOptions}
              placeHolder={'Please Select'}
              selectedValue={JobType}
              onChange={(values) => setJobType(values.value)}
            />
            {errors.job_status && <ErrorMessage messages={errors.job_status} />}
          </div>

          {JobType !== 'Regular' && (
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Expiration Date</label>
              <WidgetDatePicker
                value={ExpiryDate}
                setDate={setExpiryDate}
                placeholder="Select Expiration Date"
                className={errors.expiry_date ? 'is-invalid' : ''}
              />
              {errors.expiry_date && <ErrorMessage messages={errors.expiry_date} />}
            </div>
          )}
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

export default EditJobType
