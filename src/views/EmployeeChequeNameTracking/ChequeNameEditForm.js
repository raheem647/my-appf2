import { Form, Input } from 'antd'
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
import React, { useEffect, useState } from 'react'
import WidgetProjectSelector from '../../widgets/Selectors/WidgetProjectSelector'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function ChequeNameEditForm({ visible, onClose, employeeId, employee }) {
  const Base = new BaseListing()
  const [chequeName, setChequeName] = useState(employee ? employee.cheque_name : '')
  const [isDisabled, setIsDisabled] = useState(false)

  const [errors, setErrors] = useState([])

  const changeValues = (key, val) => {
    if (key === 'project_id') {
      setChequeName(val)
      if (val === null) {
        setProjectName('')
      }

    }
  }

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('cheque_name', chequeName)
    formdata.append('employee_id', employeeId)
    wtApiCall(
      'edit_cheque_name/',
      formdata,
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const onChange = (e) => {
    setAttachments(e)
  }

  useEffect(() => {
  }, [])
  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Edit Cheque Name</CModalTitle>
          <CCloseButton white onClick={() => onClose()} />
        </CModalHeader>
        <CModalBody>
          <Form>
            <div className="form-group" style={{ marginBottom: '2%' }}>
              <label>Enter Cheque Name:</label>

              <CFormInput
                type="text"
                value={chequeName}
                onChange={(e) => changeValues('project_id', e.target.value)}
                placeholder="Type Cheque Name"
              />
              {errors.project_id && <ErrorMessage messages={errors.project_id} />}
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
    </>
  )
}
