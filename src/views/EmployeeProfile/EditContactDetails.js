import React, { useState } from 'react'
import {Form, Input } from 'antd'
import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CButton,
  CModalFooter,
} from '@coreui/react'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'

const EditContactDetails = ({ visible, employee, onClose }) => {
  const [form] = Form.useForm()

  const {
    emergency_contact_name: initialEmergencyContactName,
    relationship_with_employee: initialRelationshipWithEmployee,
    emergency_phone_no: initialEmergencyPhoneNo,
    emergency_email: initialEmergencyEmail,
    emergency_resident_address: initialEmergencyResidentAddress,
  } = employee

  const [EmergencyContactName, setEmergencyContactName] = useState(
    initialEmergencyContactName || '',
  )
  const [RelationshipWithEmployee, setRelationshipWithEmployee] = useState(
    initialRelationshipWithEmployee || '',
  )
  const [EmergencyPhoneNo, setEmergencyPhoneNo] = useState(initialEmergencyPhoneNo || '')
  const [EmergencyEmail, setEmergencyEmail] = useState(initialEmergencyEmail || '')
  const [EmergencyResidentAddress, setEmergencyResidentAddress] = useState(
    initialEmergencyResidentAddress || '',
  )
  const [errors, setErrors] = useState([])

  const save = () => {
    wtApiCall(
      'employees/' + employee.id,
      {
        emergency_contact_name: EmergencyContactName,
        relationship_with_employee: RelationshipWithEmployee,
        emergency_phone_no: EmergencyPhoneNo,
        emergency_email: EmergencyEmail,
        emergency_resident_address: EmergencyResidentAddress,
        _action: 'personal_information',
      },
      'put',
      (response) => {
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        
      },
    )
  }

  return (
    <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Edit Emergency Contact</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} initialValues={employee}>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Name:</label>
            <Input
              placeholder="Enter Emergency Contact Name"
              value={EmergencyContactName}
              onChange={(ev) => setEmergencyContactName(ev.target.value)}
            />
            {errors.emergency_contact_name && (
              <ErrorMessage messages={errors.emergency_contact_name} />
            )}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Relationship:</label>
            <Input
              placeholder="Enter Relationship"
              value={RelationshipWithEmployee}
              onChange={(ev) => setRelationshipWithEmployee(ev.target.value)}
            />
            {errors.relationship_with_employee && (
              <ErrorMessage messages={errors.relationship_with_employee} />
            )}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Phone No:</label>
            <Input
              placeholder="Enter Phone No"
              value={EmergencyPhoneNo}
              onChange={(ev) => setEmergencyPhoneNo(ev.target.value)}
            />
            {errors.emergency_phone_no && <ErrorMessage messages={errors.emergency_phone_no} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Email:</label>
            <Input
              placeholder="Enter Email"
              value={EmergencyEmail}
              onChange={(ev) => setEmergencyEmail(ev.target.value)}
            />
            {errors.emergency_email && <ErrorMessage messages={errors.emergency_email} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Resident Address:</label>
            <Input
              placeholder="Enter Resident Address"
              value={EmergencyResidentAddress}
              onChange={(ev) => setEmergencyResidentAddress(ev.target.value)}
            />
            {errors.emergency_resident_address && (
              <ErrorMessage messages={errors.emergency_resident_address} />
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

export default EditContactDetails
