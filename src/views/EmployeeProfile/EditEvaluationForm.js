import React, { useState } from 'react'
import { Form } from 'antd'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { FileStatusOptions, PerformanceEvaluationFormOptions } from 'src/helpers/commons/dropdownOptions'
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

const EditEvaluationForm = ({ visible, employee, onClose }) => {
  const [form] = Form.useForm()

  const { performance_evaluation_template: initialEvaluationForm } = employee

  const [EvaluationForm, setEvaluationForm] = useState(initialEvaluationForm || '')

  const [errors, setErrors] = useState([])

  const save = () => {
    wtApiCall(
      'employees/' + employee.id,
      {
        performance_evaluation_template: EvaluationForm,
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
        <CModalTitle className="text-white">Update Evaluation Form</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} initialValues={employee}>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Evaluation Form:</label>
            <WidgetSelector
              options={PerformanceEvaluationFormOptions}
              placeHolder={'Please Select'}
              selectedValue={EvaluationForm}
              onChange={(values) => setEvaluationForm(values.value)}
            />
            {errors.performance_evaluation_template && <ErrorMessage messages={errors.performance_evaluation_template} />}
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

export default EditEvaluationForm
