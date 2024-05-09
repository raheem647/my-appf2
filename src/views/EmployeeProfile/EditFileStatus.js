import React, { useState } from 'react'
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

const EditFileStatus = ({ visible, employee, onClose }) => {
  const [form] = Form.useForm()

  const { file_status: initialFileStatus } = employee

  const [FileStatus, setFileStatus] = useState(initialFileStatus || '')

  const [errors, setErrors] = useState([])

  const save = () => {
    wtApiCall(
      'employees/' + employee.id,
      {
        file_status: FileStatus,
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
        <CModalTitle className="text-white">Update Form Status</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} initialValues={employee}>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>File Status:</label>
            <WidgetSelector
              options={FileStatusOptions}
              placeHolder={'Please Select'}
              selectedValue={FileStatus}
              onChange={(values) => setFileStatus(values.value)}
            />
            {errors.file_status && <ErrorMessage messages={errors.file_status} />}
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

export default EditFileStatus
