import { CButton, CCard, CCardBody, CCol, CForm, CInputGroup, CRow } from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import WidgetDepartmentSelector from '../../widgets/Selectors/WidgetDepartmentSelector'
import WidgetDesignationSelector from '../../widgets/Selectors/WidgetDesignationSelector'
import { wtApiCall, wtApiPostWithContentTypeHandling } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import moment from 'moment'
import HealthCardReportTable from './DataReportTable'
import Loading from 'src/helpers/commons/loader'
import { useDownloadExcel } from 'react-export-table-to-excel'
import { JobTypeOptions } from 'src/helpers/commons/dropdownOptions'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { DatePicker } from 'antd'
const { RangePicker } = DatePicker


export default function EmployeeHealthCardReport() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(false)
  const [Employees, setEmployees] = useState([])
  const [EmployeeId, setEmployeeId] = useState(0)
  const [EmployeeName, setEmployeeName] = useState('')
  const [departments, setDepartments] = useState([])
  const [department_id, setDepartmentId] = useState(0)
  const [department_name, setDepartmentName] = useState('')
  const [designations, setDesignations] = useState([])
  const [designation_id, setDesignationId] = useState(0)
  const [designation_name, setDesignationName] = useState('')
  const [errors, setErrors] = useState([])
  const [reportData, setReportData] = useState([])
  const tableRef = useRef(null)
  const [isMore, setIsMore] = useState(false)
  const [range, setRange] = useState(null)
  const [JobType, setJobType] = useState('')



  const changeValues = (key, val) => {
    if (key === 'department_id') {
      setDepartmentId(val.value)
      setDepartmentName(val.label)
    }
    if (key === 'designation_id') {
      setDesignationId(val.value)
      setDesignationName(val.label)
    }
    if (key === 'employee_id') {
      setEmployeeId(val.value)
      setEmployeeName(val.label)
    }
  }
  let fromDate = null
  let toDate = null

  if (range && range.length === 2) {
    fromDate = range[0]
    toDate = range[1]
  }

  const getReportData = () => {
    if (fromDate && !toDate) {
      lzNotifyErrorMessageFromResult("Please select 'To' date.")
      return
    }

    if (!fromDate && toDate) {
      lzNotifyErrorMessageFromResult("Please select 'From' date.")
      return
    }

    setIsLoading(true)

    wtApiCall(
      'reports/employee_health_card_report',
      {
        employee_id: EmployeeId,
        department_id: department_id,
        designation_id: designation_id,
        fromDate: fromDate ? fromDate.format('YYYY-MM-DD') : '',
        toDate: toDate ? toDate.format('YYYY-MM-DD') : '',
         job_status: JobType,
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


  const { onDownload } = useDownloadExcel({
    currentTableRef: tableRef.current,
    filename: 'Employee Health Card Report',
    sheet: 'Sheet',
  })

  useEffect(() => {
    Base.dropdownData(
      'employees,departments,designations',
      {},
      [setEmployees, setDepartments, setDesignations],
      1,
    )
  }, [])

  return (
    <>
      <div style={{ padding: '2%' }}>
        <center>
          <h4>Employee Health Card Report</h4>
        </center>
        <CRow style={{ width: '100%' }}>
          <CCol md={12}>
            <CCard className="card-dark">
              <CCardBody style={{ backgroundColor: '#f7f9fa' }}>
                <br />
                <CForm>
                  <CRow>
                    <CCol md={1}>
                      <CInputGroup>
                        <label style={{ fontSize: '140%', marginTop: '10px' }}>Filters:</label>
                      </CInputGroup>
                    </CCol>
                    <CCol md={3}>
                      <div className="form-group">
                        <label>Date Range:</label>
                        <br />
                        <RangePicker value={range} onChange={setRange} size="middle" />
                      </div>
                    </CCol>
                    <CCol md={3}>
                      <CInputGroup className="flex-column">
                        <label>Employee</label>
                        <WidgetEmployeeSelector
                          employees={Employees}
                          displayValue={EmployeeName}
                          value={EmployeeId}
                          placeholder="Select ststus"
                          onChange={(values) => changeValues('employee_id', values)}
                          reloadDropdownData={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
                        />
                        {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                      </CInputGroup>
                    </CCol>
                    <CCol md={3}>
                      <CInputGroup className="flex-column">
                        <label>Job Status</label>
                        <WidgetSelector
                          options={JobTypeOptions}
                          placeHolder={'Please Select'}
                          selectedValue={JobType}
                         onChange={(values) => setJobType(values && values.value ? values.value : '')}
                        />
                        {errors.job_status && <ErrorMessage messages={errors.job_status} />}
                      </CInputGroup>
                    </CCol>
                    <CCol md={2} className="d-flex align-items-end">
                      <CButton
                        color="primary"
                        onClick={() => getReportData()}
                        style={{ marginRight: '5px' }}
                      >
                        Search
                      </CButton>
                      <CButton
                        color="success"
                        className="text-white"
                        onClick={onDownload}
                        style={{ marginRight: '5px' }}
                      >
                        Export
                      </CButton>
                       <CButton
                        color="warning"
                        className="text-white"
                        onClick={() => setIsMore(!isMore)}
                      >
                        More
                      </CButton>
                    </CCol>
                  </CRow>
                  <br />
                  {isMore && (
                    <>
                      <CRow>
                        <CCol md={1}>
                          <CInputGroup>
                            <label style={{ fontSize: '140%', marginTop: '10px' }}></label>
                          </CInputGroup>
                        </CCol>
                        <CCol md={3}>
                          <CInputGroup className="flex-column">
                            <label>Department</label>
                            <WidgetDepartmentSelector
                              departments={departments}
                              displayValue={department_name}
                              value={department_id}
                              placeholder="Select Department"
                              onChange={(values) => changeValues('department_id', values)}
                              reloadDropdownData={() => Base.dropdownData('departments', {}, [setDepartments], 1)}
                            />
                            {errors.department_id && <ErrorMessage messages={errors.department_id} />}
                          </CInputGroup>
                        </CCol>
                        <CCol md={3}>
                          <CInputGroup className="flex-column">
                            <label>Designation</label>
                            <WidgetDesignationSelector
                              designations={designations}
                              displayValue={designation_name}
                              value={designation_id}
                              placeholder="Select Designation"
                              onChange={(values) => changeValues('designation_id', values)}
                              reloadDropdownData={() => Base.dropdownData('designations', {}, [setDesignations], 1)}
                            />
                            {errors.designation_id && <ErrorMessage messages={errors.designation_id} />}
                          </CInputGroup>
                        </CCol>
                      </CRow>
                    </>
                  )}
                  <br />
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
        <br />
        <br />
        <div>
          {isLoading ? (
            Loading
          ) : reportData.length > 0 ? (
            <HealthCardReportTable
              reportData={reportData}
              setReportData={(data) => setReportData(data)}
              tableRef={tableRef}
            />
          ) : (
            <center style={{ fontSize: '19px', fontWeight: 'bold' }}>No record to show...</center>
          )}
        </div>
      </div>
    </>
  )
}
