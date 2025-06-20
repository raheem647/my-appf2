import React, { useState } from 'react'
import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CButton,
  CModalFooter,
} from '@coreui/react'
import { Form } from 'antd'
import moment from 'moment'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
import { JobTypeOptions } from 'src/helpers/commons/dropdownOptions'

const EmployeeRejoinForm = ({ visible, onClose, employee, onSuccess }) => {
  const [form] = Form.useForm()
  const [loading, setLoading] = useState(false)
  const [jobType, setJobType] = useState('')
  const [rejoinDate, setRejoinDate] = useState(null)
  const [errors, setErrors] = useState([])

  const handleSubmit = () => {
    if (!rejoinDate || !jobType) {
      setErrors({
        rejoin_date: !rejoinDate ? ['Rejoin date is required'] : [],
        job_type: !jobType ? ['Job type is required'] : [],
      })
      return
    }

    const payload = {
      employee_id: employee.id,
      rejoin_date: moment(rejoinDate).format('YYYY-MM-DD'),
      job_type: jobType,
      _action: 'rejoin_employee',
    }

    setLoading(true)
    wtApiCall(
      '/employee_rejoin',
      payload,
      'post',
      (response) => {
        lzNotifySuccessMessage(response.data.message || 'Employee rejoined successfully')
        setLoading(false)
        onSuccess()
        onClose()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setLoading(false)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      }
    )
  }

  return (
    <CModal backdrop="static" visible={visible} onClose={onClose}>
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Employee Rejoin</CModalTitle>
        <CCloseButton white onClick={onClose} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} layout="vertical">
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Rejoin Date</label>
            <WidgetDatePicker
              value={rejoinDate}
              setDate={setRejoinDate}
              placeholder="Select Rejoin Date"
              disabledDate={(current) => current && current < moment().startOf('day')}
              className={errors.rejoin_date ? 'is-invalid' : ''}
            />
            {errors.rejoin_date && (
              <div className="invalid-feedback d-block">{errors.rejoin_date.join(' ')}</div>
            )}
          </div>

          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Job Type</label>
            <WidgetSelector
              options={JobTypeOptions}
              placeHolder={'Please Select'}
              selectedValue={jobType}
              onChange={(values) => setJobType(values.value)}
              className={errors.job_type ? 'is-invalid' : ''}
            />
            {errors.job_type && (
              <div className="invalid-feedback d-block">{errors.job_type.join(' ')}</div>
            )}
          </div>
        </Form>
      </CModalBody>
      <CModalFooter>
        <CButton color="primary" onClick={handleSubmit} disabled={loading}>
          {loading ? 'Submitting...' : 'Submit'}  
        </CButton>
        <CButton color="secondary" onClick={onClose}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default EmployeeRejoinForm
