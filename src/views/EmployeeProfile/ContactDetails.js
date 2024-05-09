import React from 'react'
import { CCard, CCardBody } from '@coreui/react'

export default function ContactDetails({ employee }) {
  return (
    <CCard className="card-dark">
      <CCardBody>
        <h4>Contact Details</h4>
        <div className="row">
          <div className="col-md-3">
            <label>
              <strong>Mobile no:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.mobile_no}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Phone no:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.phone_no}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Personal Email:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.personal_email}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Official Email:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.official_email}</span>
          </div>
        </div>
        <div className="row">
          <div className="col-md-3">
            <label>
              <strong>Permanent Address:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.permanent_address}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Resident Address:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.resident_address}</span>
          </div>
        </div>
      </CCardBody>
    </CCard>
  )
}
