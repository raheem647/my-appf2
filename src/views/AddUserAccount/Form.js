import React, { useEffect, useState } from 'react'
import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CCol,
  CRow,
} from '@coreui/react'
import { Form, Input } from 'antd'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from 'src/helpers/commons/loader'

export default function EmployeeExtensionForm({
  visible,
  onClose,
  employeeData,
  viewOnly = false,
  editId = 0,
}) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [employee, setEmployee] = useState(employeeData)
  const [employeeId, setEmployeeId] = useState(employee ? employee.id : null)
  const [name, setName] = useState(employee ? employee.full_name : '')
  const [email, setEmail] = useState(employee ? employee.official_email : '')
  const [password, setPassword] = useState('')
  const [confirmPassword, setConfirmPassword] = useState('')
  const [attachments, setAttachments] = useState([])
  const [errors, setErrors] = useState([])

  const save = () => {
    wtApiCall(
      'employee_user_account',
      {
        name: name,
        email: email,
        password: password,
        password_confirmation: confirmPassword,
        employee_id: employeeId
      },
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

  return (
    <CModal backdrop="static" visible={visible} onClose={onClose} size="md">
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Add User Account</CModalTitle>
        <CCloseButton white onClick={onClose} />
      </CModalHeader>
      <CModalBody>
        <CRow>
          <CCol md={12}>
            <div className="form-group">
              <label>Name</label>
              <Input
                className="form-control"
                value={name}
                onChange={(ev) => setName(ev.target.value)}
                readOnly={viewOnly}
              />
            </div>
          </CCol>
        </CRow>
        <CRow>
          <CCol md={12}>
            <div className="form-group">
              <label>Email</label>
              <Input
                className="form-control"
                value={email}
                onChange={(ev) => setEmail(ev.target.value)}
                readOnly={viewOnly}
              />
            </div>
          </CCol>
        </CRow>
        <CRow>
          <CCol md={12}>
            <div className="form-group">
              <label>Password</label>
              <Input
                type='password'
                className="form-control"
                value={password}
                onChange={(ev) => setPassword(ev.target.value)}
                readOnly={viewOnly}
              />
            </div>
          </CCol>
        </CRow>
        <CRow>
          <CCol md={12}>
            <div className="form-group">
              <label>Confirm Passowrd</label>
              <Input
                className="form-control"
                type='password'
                value={confirmPassword}
                onChange={(ev) => setConfirmPassword(ev.target.value)}
                readOnly={viewOnly}
              />
            </div>
          </CCol>
        </CRow>

      </CModalBody>

      <CModalFooter>
        <CButton color="primary" onClick={save}>
          Save
        </CButton>
        <CButton color="secondary" onClick={onClose}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}
