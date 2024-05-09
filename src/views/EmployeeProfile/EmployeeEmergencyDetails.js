import React from 'react'
import { CCard, CCardBody } from '@coreui/react'

export default function EmployeeEmergencyDetails({ employee }) {
  return (
    <CCard className="card-dark">
      <CCardBody>
        <h4>Employee Emergrency Details</h4>
        <div className="row">
          <div className="col-md-3">
            <label>
              <strong>Name:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.emergency_contact_name}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Relationship:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.relationship_with_employee}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Phone no:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.emergency_phone_no}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Email:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.emergency_email}</span>
          </div>
        </div>
        <div className="row">
          <div className="col-md-3">
            <label>
              <strong>Resident Address:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.emergency_resident_address}</span>
          </div>
        </div>
      </CCardBody>
    </CCard>
  )
}
