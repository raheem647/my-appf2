import React from 'react'
import { CCard, CCardBody } from '@coreui/react'

export default function EmployeePersonalDetails({ employee }) {
  return (
    <CCard className="card-dark">
      <CCardBody>
        <h4>Personal Details </h4>
        <div className="row">
          <div className="col-md-3">
            <label>
              <strong>Gender</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.gender}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Date Of Joining</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.date_of_joining}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong> Working Since</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.duration}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Email:</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.official_email}</span>
          </div>
        </div>
        <div className="row">
          <div className="col-md-3">
            <label>
              <strong>Cnic</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.cnic}</span>
          </div>
          <div className="col-md-3">
            <label>
              <strong>Domicile</strong>
            </label>
            <br />
            <span style={{ color: '#046ecc' }}>{employee.domicile}</span>
          </div>
        </div>
      </CCardBody>
    </CCard>
  )
}
