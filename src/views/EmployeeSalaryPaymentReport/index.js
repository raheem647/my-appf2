import { CButton, CCard, CCardBody, CCol, CForm, CInputGroup, CRow } from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import WidgetBranchSelector from '../../widgets/Selectors/WidgetBranchSelector'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'

import WidgetDepartmentSelector from '../../widgets/Selectors/WidgetDepartmentSelector'
import WidgetDesignationSelector from '../../widgets/Selectors/WidgetDesignationSelector'
import { wtApiCall, wtApiPostWithContentTypeHandling } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import DataReportTable from './DataReportTable'
import Loading from 'src/helpers/commons/loader'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { useDownloadExcel } from 'react-export-table-to-excel'

export default function EmployeeSalaryPaymentReport() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(false)
  const [Employees, setEmployees] = useState([])
  const [EmployeeId, setEmployeeId] = useState(0)
  const [EmployeeName, setEmployeeName] = useState('')
  const [branches, setBranches] = useState([])
  const [branchId, setBranchId] = useState(0)
  const [branch_name, setBranchName] = useState('')
  const [departments, setDepartments] = useState([])
  const [department_id, setDepartmentId] = useState(0)
  const [department_name, setDepartmentName] = useState('')
  const [designations, setDesignations] = useState([])
  const [months, setMonths] = useState([])
  const [years, setYears] = useState([])
  const [designation_id, setDesignationId] = useState(0)
  const [designation_name, setDesignationName] = useState('')
  const [errors, setErrors] = useState([])
  const [isMore, setIsMore] = useState(false)
  const [reportData, setReportData] = useState([])
  const [deductionColumn, setDeductionColumn] = useState([])
  const [allowanceColumn, setAllownaceColumn] = useState([])
  const [allowanceAmount, setAllownaceAmount] = useState([])
  const [monthId, setMonthId] = useState('')
  const [monthName, setMonthName] = useState('')
  const [yearId, setYearId] = useState('')
  const [yearName, setYearName] = useState('')


  const tableRef = useRef(null)

  const generatePDF = () => {
    const doc = new jsPDF('landscape')
    const logo = 'assets/logo.png'
    const img = new Image()
    var totalPagesExp = '{total_pages_count_string}'
    let yPosition = 45

    const headRows = [
      {
        content: 'Sr',
      },
      {
        dataKey: 'id',
        content: 'ID',
      },
      {
        dataKey: 'full_name',
        content: 'Full Name',
      },
      {
        dataKey: 'branch.name',
        content: 'Branch',
      },
      {
        dataKey: 'department.name',
        content: 'Department',
      },
      {
        dataKey: 'designation.name',
        content: 'Designation',
      },
      {
        dataKey: 'mobile_no',
        content: 'Mobile no.',
      },
      {
        dataKey: 'cnic',
        content: 'CNIC',
      },
      {
        dataKey: 'date_of_birth',
        content: 'Date Of Birth',
      },
      {
        dataKey: 'date_of_joining',
        content: 'Date Of Joining',
      },
      {
        dataKey: 'duration',
        content: 'Duration',
      },
      {
        dataKey: 'age',
        content: 'Age',
      },
      {
        dataKey: 'job_status',
        content: 'Job Status',
      },
    ]

    const employeeDetails = reportData.map((employee, index) => [
      index + 1,
      { content: employee.id, styles: { textColor: '#0000FF' } },
      // employee.personal_file_no,
      employee.full_name,
      employee.branch?.name || '',
      employee.department?.name || '',
      employee.designation?.name || '',
      employee.mobile_no,
      employee.cnic,
      { content: wtGetDateMonthYearFormat(employee.date_of_birth) || '-' },
      { content: wtGetDateMonthYearFormat(employee.date_of_joining) || '-' },
      employee.duration,
      employee.age,
      {
        content: employee.job_status,
        styles: {
          textColor: employee.job_status === 'Trainee' ? '#0000FF' : '#008000',
        },
      },
    ])

    doc.autoTable({
      head: [headRows],
      body: employeeDetails,
      startY: 30,
      margin: { top: 50, bottom: 20, left: 10, right: 10 },
      theme: 'plain',
      tableLineColor: '#3c4b64',
      tableLineWidth: 0.2,
      tableWidth: 280,
      styles: { lineColor: '#3c4b64', lineWidth: 0.2, halign: 'center' },
      headStyles: {
        fillColor: '#fff',
        textColor: [60, 75, 100],
        setFontSize: 8,
        font: 'helvetica',
      },

      didDrawPage: function (data) {
        //get page no
        totalPagesExp = doc.internal.getNumberOfPages()
        if (typeof doc.putTotalPages === 'function') {
          doc.putTotalPages(totalPagesExp)
        }
        let pageNo = doc.internal.getNumberOfPages()
        var pageSize = doc.internal.pageSize
        var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
        var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth() // Header

        doc.setTextColor('#3c4b64')
        doc.setFont('Helvetica', 'bold') //Header middle branch logo

        doc.addImage(logo, 'PNG', pageWidth - 290, -5, 75, 40)
        doc.setFontSize(11)
        // doc.text('WAH', pageWidth - 251, 10, { align: 'left' })
        // doc.setFont('Helvetica')
        // doc.text('INDUSTRIES', pageWidth - 251, 15)
        // doc.text('LIMITED', pageWidth - 251, 20)
        // doc.setFontSize(9)
        // doc.text('www.wahindustries.com', pageWidth - 251, 25)

        doc.setFontSize(14)
        doc.text('Employee Salary Payment Report', pageWidth - 20, 10, { align: 'right' }) // Add header separator

        yPosition -= -5 // Set alignment for the text that follows the line
        doc.setFont('Helvetica')
        doc.setFontSize(12)
        doc.setTextColor('#3c4b64')

        //Page No
        var str = 'Page ' + pageNo
        // Total page number plugin only available in jspdf v1.0+
        if (typeof doc.putTotalPages === 'function') {
          str = str + ' of ' + totalPagesExp
        }

        doc.setTextColor('black')
        doc.text(str, 10, pageHeight - 4)
      },
    })

    doc.setFontSize(10)
    const printReport =
      'This Report is printed through ERP at ' + moment().format('YYYY-MM-DD HH:mm:ss')
    const styleReport = { halign: 'center' }
    const pageWidth = doc.internal.pageSize.width
    const textWidth =
      (doc.getStringUnitWidth(printReport) * doc.internal.getFontSize()) / doc.internal.scaleFactor
    const startXForPrintReport = (pageWidth - textWidth) / 2
    const startYForPrintReport = doc.autoTable.previous.finalY + 20

    doc.text(printReport, startXForPrintReport, startYForPrintReport, styleReport)

    doc.save('EmployeeDetails.pdf')
  }

  // const getDepartments = (branch_id) => {
  //   if (branch_id !== 0) {
  //     wtApiCall(
  //       'dropdown',
  //       {
  //         dropdown_names: 'departments',
  //         branch_id: branch_id,
  //       },
  //       'get',
  //       (result) => {
  //         if (result !== null) {
  //           if (result.data.length > 0) {
  //             setDepartments(result.data[0]['departments']) // as I am calling only department dropdown I have mentioned it explicitly
  //           }
  //         }
  //       },
  //       (result) => {
  //         lzNotifyErrorMessageFromResult(result)
  //       },
  //     )
  //   }
  // }

  const changeValues = (key, val) => {
    // if (key === 'branch_id') {
    //   setBranchId(val.value)
    //   setBranchName(val.label)
    //   getDepartments(val.value)
    // }
    if (key === 'month') {
      setMonthId(val.value)
      setMonthName(val.label)
    }
    if (key === 'year') {
      setYearId(val.value)
      setYearName(val.label)
    }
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

  const getReportData = () => {
    setIsLoading(true)
    wtApiCall(
      'reports/employee_salary_payment_report',
      {
        employee_id: EmployeeId,
        branch_id: branchId,
        department_id: department_id,
        designation_id: designation_id,
        month: monthId,
        year: yearId,
      },
      'get',
      (response) => {
        const { data } = response;
        if (data) {
          setReportData(data.salary_payment_details);
          setDeductionColumn(data.salary_deduction_types);
          setAllownaceColumn(data.salary_allowance_types);
          setAllownaceAmount(data.allowance_detail);
        } else {
          console.error('Unexpected response structure:', data);
        }

        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }
  const { onDownload } = useDownloadExcel({
    currentTableRef: tableRef.current,
    filename: 'Employee Salary Payment Report',
    sheet: 'Sheet',
  })

  // const getPDFReportData = () => {
  //   wtApiCall(
  //     'employee_data_report',
  //     {},
  //     'get',
  //     (response) => {
  //       const { data } = response
  //       generatePDF(data)
  //     },
  //     (error) => {
  //       lzNotifyErrorMessageFromResult(error)
  //     },
  //   )
  // }


  useEffect(() => {
    Base.dropdownData(
      'employees,branches,designations,attendance_months,attendance_years',
      {},
      [setEmployees, setBranches, setDesignations, setMonths, setYears],
      1,
    )
    // getData()
  }, [])
  return (
    <>
      <div style={{ padding: '2%' }}>
        <center>
          <h4 style={{
            // fontSize: '24px',    
            fontWeight: 'bold',     
            // color: '#0000CD',        
            margin: '20px 0',       
            fontFamily: 'Arial, sans-serif'
          }}>
            Employee Salary Payment Detail Report
          </h4>
        </center>

        <CRow style={{ width: '100%' }}>
          <CCol md={12}>
            <CCard className="card-dark">
              <CCardBody style={{ backgroundColor: '#f7f9fa' }}>
                <CForm>
                  <CRow className="mb-4">
                    <CCol md={3}>
                      <CInputGroup>
                        <label style={{ fontSize: '1.4rem' }}>Filters:</label>
                      </CInputGroup>
                    </CCol>
                    <CCol md={3}>
                      <CInputGroup>
                        <label htmlFor="month">Month</label>
                        <WidgetSelector
                          options={months}
                          selectedValue={monthId}
                          onChange={(values) => changeValues("month", values)}
                          viewOnly={false}
                          reloadDropdownData={() => Base.dropdownData('attendance_months', {}, [setMonths], 1)}
                        />
                      </CInputGroup>
                    </CCol>
                    <CCol md={3}>
                      <CInputGroup>
                        <label htmlFor="year">Year</label>
                        <WidgetSelector
                          options={years}
                          selectedValue={yearId}
                          onChange={(values) => changeValues("year", values)}
                          viewOnly={false}
                          reloadDropdownData={() => Base.dropdownData('attendance_years', {}, [setYears], 1)}
                        />
                      </CInputGroup>
                    </CCol>
                  
                  
                    <CCol md={3}>
                      <CInputGroup>
                        <label htmlFor="employee">Employee</label>
                        <WidgetEmployeeSelector
                          employees={Employees}
                          displayValue={EmployeeName}
                          value={EmployeeId}
                          placeholder="Select Employee"
                          onChange={(values) => changeValues('employee_id', values)}
                          reloadDropdownData={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
                        />
                        {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                      </CInputGroup>
                    </CCol>
                    </CRow>
                  <CRow className="mb-4">
                    <CCol md={3}>
                      </CCol>
                    <CCol md={3}>
                      <CInputGroup>
                        <label htmlFor="department">Department</label>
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
                      <CInputGroup>
                        <label htmlFor="designation">Designation</label>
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
                  <br></br>
                
                    <CCol md={3}>
                      <CButton
                        color="primary"
                        onClick={() => getReportData()}
                        style={{ marginRight: '1rem', marginTop: '2rem', marginLeft: '3.5rem' }}
                      >
                        Search
                      </CButton>

                      <CButton
                        color="success"
                        className="text-white"
                        style={{ marginRight: '1rem', marginTop: '2rem' }}
                        onClick={onDownload}
                      >
                        Export
                      </CButton>
                      <CButton
                        color="danger"
                        className="text-white"
                        style={{marginTop: '2rem' }}
                        onClick={generatePDF}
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
        <table className="table table-bordered data-table" ref={tableRef}>
          {isLoading ? (
            Loading
          ) : (
            <>
              {reportData.length > 0 ? (
                <DataReportTable
                  reportData={reportData}
                  deductionColumn={deductionColumn}
                  allowanceColumn={allowanceColumn}
                  allowanceAmount={allowanceAmount}

                  setReportData={(data) => setReportData(data)}
                  setDeductionColumn={(data) => setDeductionColumn(data)}
                  setAllownaceColumn={(data) => setAllownaceColumn(data)}
                  setAllownaceAmount={(data) => setAllownaceAmount(data)}

                  isLoading={isLoading}
                />
              ) : (
                <center style={{ fontSize: '19px', fontWeight: 'bold' }}>No record to show...</center>
              )}
            </>
          )}
        </table>

      </div>
    </>
  )
}
