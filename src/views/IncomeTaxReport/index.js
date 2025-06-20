import { CButton, CCard, CCardBody, CCol, CForm, CInputGroup, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { DatePicker } from 'antd'
import BaseListing from 'src/BaseListings'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import DataReportTable from './DataReportTable'
import Loading from 'src/helpers/commons/loader'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import { wtRoundNumberToSpecifedDigits } from 'src/helpers/commons/utils'
import IncomeTaxPDF from 'src/models/IncomeTaxPDF'

export default function EmployeeIncomeTaxReport() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(false)
  const [employees, setEmployees] = useState([])
  const [employeeId, setEmployeeId] = useState('')
  const [employeeName, setEmployeeName] = useState('')
  const [errors, setErrors] = useState([])
  const [reportData, setReportData] = useState([])
  const [dateRange, setDateRange] = useState([])

  const generatePDF = () => {
    if (reportData.length === 0) {
      lzNotifyErrorMessageFromResult("No data available to generate PDF")
      return
    }
    IncomeTaxPDF(reportData, dateRange)
  }
  const changeValues = (key, val) => {
    if (key === 'employee_id') {
      setEmployeeId(val.value)
      setEmployeeName(val.label)
    }
    if (key === 'date_range') {
      setDateRange(val)
    }
  }

  const getReportData = () => {
    if (dateRange.length < 2) {
      lzNotifyErrorMessageFromResult("Please select date range")
      return
    }

    const fromDate = dateRange[0]
    const toDate = dateRange[1]

    setIsLoading(true)
    wtApiCall(
      'reports/incometax_report',
      {
        employee_id: employeeId,
        from_date: fromDate.format('YYYY-MM-DD'),
        to_date: toDate.format('YYYY-MM-DD'),
      },
      'get',
      (response) => {
        const { data } = response
        setReportData(data)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setIsLoading(false)
      },
    )
  }

  useEffect(() => {
    Base.dropdownData('employees', {}, [setEmployees], 1)
  }, [])

  return (
    <>
      <div style={{ padding: '2%' }}>
        <center>
          <h4>Employee Income Tax Report</h4>
        </center>
        <CRow style={{ width: '100%' }}>
          <CCol md={12}>
            <CCard className="card-dark">
              <CCardBody style={{ backgroundColor: '#f7f9fa' }}>
                <br />
                <CForm>
                  <CRow className="align-items-end">
                    {/* Filters label */}
                    <CCol md={1}>
                      <CInputGroup>
                        <label style={{ fontSize: '140%' }}>Filters:</label>
                      </CInputGroup>
                    </CCol>

                    {/* Date Range Picker */}
                    <CCol md={3}>
                      <CInputGroup>
                        <label>Date Range: *</label>
                        <DatePicker.RangePicker
                          onChange={(value) => changeValues('date_range', value)}
                          style={{ width: '100%', height: 35 }}
                          value={dateRange}
                        />
                      </CInputGroup>
                    </CCol>

                    {/* Employee Selector */}
                    <CCol md={3}>
                      <CInputGroup>
                        <label>Employee</label>
                        <WidgetEmployeeSelector
                          employees={employees}
                          displayValue={employeeName}
                          value={employeeId}
                          placeholder="Select Employee"
                          onChange={(values) => changeValues('employee_id', values)}
                          reloadDropdownData={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
                        />
                      </CInputGroup>
                    </CCol>

                    {/* Action Buttons - now properly aligned */}
                    <CCol md={2} className="d-flex align-items-end">
                      <CButton
                        color="primary"
                        onClick={() => getReportData()}
                        style={{ height: 35, marginRight: '5px' }}
                      >
                        Search
                      </CButton>
                      <CButton
                        color="danger"
                        className="text-white"
                        style={{ height: 35 }}
                        onClick={generatePDF}
                        disabled={reportData.length === 0}
                      >
                        PDF
                      </CButton>
                    </CCol>
                  </CRow>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
        <br />
        <br />
        {isLoading ? (
          Loading
        ) : (
          <>
            {reportData.length > 0 ? (
              <DataReportTable
                reportData={reportData}
                setReportData={setReportData}
                isLoading={isLoading}
              />
            ) : (
              <center style={{ fontSize: '19px', fontWeight: 'bold' }}>No record to show...</center>
            )}
          </>
        )}
      </div>
    </>
  )
}
