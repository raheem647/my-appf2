import React from 'react'
import { CCol, CRow } from '@coreui/react'
import BaseListing from 'src/BaseListings'
import EmployeeEmergencyDetails from './EmployeeEmergencyDetails'
import EmployePersonalDetails from './EmployePersonalDetails'
import EmployeeCompanyDetails from './EmployeeCompanyDetails'
import ContactDetails from './ContactDetails'
import EmployeeShifts from '../EmployeeShifts/EmployeeShifts'

export default function ProfileData({ employee, employee_id }) {
  const Base = new BaseListing()

  return (
    <>
      <CRow>
        <CCol md="12">
          <EmployePersonalDetails employee={employee} />
        </CCol>
      </CRow>
      <br />
      <CRow>
        <CCol md="12">
          <EmployeeCompanyDetails employee={employee} />
        </CCol>
      </CRow>

      <CRow>
        <CCol md="12">
          <EmployeeEmergencyDetails employee={employee} />
        </CCol>
      </CRow>
      <br />
      <CRow>
        <CCol md="12">
          <ContactDetails employee={employee} />
        </CCol>
      </CRow>
      <br />
      <CRow>
        <CCol md="12">
          <EmployeeShifts employeeId={employee_id} />
        </CCol>
      </CRow>
      <br />
    </>
  )
}
