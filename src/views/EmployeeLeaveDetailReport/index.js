import { CButton, CCard, CCardBody, CCol, CForm, CInputGroup, CRow } from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import EmployeeLeaveDetailReportDataTable from './EmployeeLeaveDetailReportDataTable'
import Loading from 'src/helpers/commons/loader'
import { useDownloadExcel } from 'react-export-table-to-excel'
import WidgetDepartmentSelector from '../../widgets/Selectors/WidgetDepartmentSelector'
import { DatePicker } from 'antd'
const { RangePicker } = DatePicker
export default function EmployeeLeaveDetailReport() {
  const Base = new BaseListing()
  const tableRef = useRef(null)
  const [isLoading, setIsLoading] = useState(false)
  const [Employees, setEmployees] = useState([])
  const [branches, setBranches] = useState([])
  const [designations, setDesignations] = useState([])
  const [errors, setErrors] = useState([])
  const [reportData, setReportData] = useState([])
  const [dates, setDates] = useState([])
  const [departments, setDepartments] = useState([])
  const [department_id, setDepartmentId] = useState(0)
  const [department_name, setDepartmentName] = useState('')
  const [range, setRange] = useState(null)

  const generatePDF = () => {
    const doc = new jsPDF('landscape')
    const logo = 'assets/conexion-icon.png'
    const img = new Image()
    var totalPagesExp = '{total_pages_count_string}'
    let yPosition = 50

    // Function to calculate the difference in days between two dates
    const calculateDaysDifference = (startDate, endDate) => {
      const start = new Date(startDate)
      const end = new Date(endDate)
      const totalDays = Math.floor((end - start) / (1000 * 60 * 60 * 24)) + 1
      if (totalDays === 1) {
        return '1 Day'
      } else {
        return `${totalDays} Days`
      }
    }

    const pageWidth1 = doc.internal.pageSize.width
    doc.setTextColor('#3c4b64')
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(14)
    doc.setTextColor('#3c4b64')
    doc.setFont('Helvetica', 'normal')
    doc.setFontSize(12)

    const headRows = [
      { content: 'Sr' },
      { dataKey: 'id', content: 'ID' },
      { dataKey: 'full_name', content: 'Full Name' },
      { dataKey: 'designation', content: 'Designation' },
      { dataKey: 'department', content: 'Department' },
      { dataKey: 'start_date', content: 'Start Date' },
      { dataKey: 'end_date', content: 'End Date' },
      { dataKey: 'total_days', content: 'Total Days' },
      { dataKey: 'paid_type', content: 'Paid Leave' },
      { dataKey: 'leave_type', content: 'Leave Type' },
      { dataKey: 'day_type', content: 'Day Type' },
      { dataKey: 'remarks', content: 'Remarks' },
      { dataKey: 'created_by', content: 'Applied By' },
    ]

    const employeeDetails = reportData.map((item, index) => [
      index + 1,
      { content: item.id, styles: { halign: 'left', textColor: 'blue' } },
      { content: item.employee.full_name, styles: { halign: 'left', textColor: 'blue' } },
      { content: item.employee.designation.name, styles: { halign: 'left' } },
      { content: item.employee.department.name, styles: { halign: 'left' } },
      item.start_date,
      item.end_date,
      calculateDaysDifference(item.start_date, item.end_date),
      { content: item.paid_type, styles: { textColor: 'green' } },
      item.leave_type.name,
      item.day_type,
      item.remarks,
      { content: item.created_by.name, styles: { halign: 'left' } },
    ])

    doc.autoTable({
      head: [headRows],
      body: employeeDetails,
      startY: 40.5,
      margin: { top: 50, bottom: 20, left: 10, right: 10 },
      theme: 'plain',
      tableLineColor: '#3c4b64',
      tableLineWidth: 0.2,
      styles: { lineColor: '#3c4b64', lineWidth: 0.2, halign: 'center' },
      headStyles: {
        fillColor: '#fff',
        textColor: [60, 75, 100],
        setFontSize: 8,
        font: 'helvetica',
      },
      columnStyles: {
        11: { columnWidth: 20.5 },
      },
      didDrawPage: function (data) {
        let pageNo = doc.internal.getNumberOfPages()
        var pageSize = doc.internal.pageSize
        var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
        var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()

        doc.setTextColor('#3c4b64')
        doc.setFont('Helvetica', 'bold')

        doc.addImage(logo, 'PNG', pageWidth - 280, 0, 75, 35)
        // doc.line(pageWidth - 254, 7, pageWidth - 254, 27) // Adjust the coordinates as needed
        // doc.setFontSize(11)
        // doc.text('WAH', pageWidth - 251, 10, { align: 'left' })
        // doc.setFont('Helvetica')
        // doc.text('INDUSTRIES', pageWidth - 251, 15)
        // doc.text('LIMITED', pageWidth - 251, 20)
        // doc.setFontSize(9)
        // doc.text('www.wahindustries.com', pageWidth - 251, 25)

        doc.setFontSize(14)
        doc.text('Employee Leave Detail Report', pageWidth - 20, 10, { align: 'right' }) // Add header separator

        yPosition -= -5
        doc.setFont('Helvetica')
        doc.setFontSize(12)
        doc.setTextColor('#3c4b64')

        var str = 'Page ' + pageNo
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

    doc.setTextColor('#3c4b64')
    doc.setFontSize(9)
    if (typeof doc.putTotalPages === 'function') {
      doc.putTotalPages(totalPagesExp)
    }

    doc.save('LeaveDetailReport.pdf')
  }

  const { onDownload } = useDownloadExcel({
    currentTableRef: tableRef.current,
    filename: 'Leave Report',
    sheet: 'sheet',
  })

  const changeValues = (key, val) => {
    if (key === 'department_id') {
      setDepartmentId(val.value)
      setDepartmentName(val.label)
    }
  }

  const getReportData = () => {
    // Check if range is not null and has at least two elements
    if (range && range.length >= 2) {
      const fromDate = range[0]
      const toDate = range[1]

      setIsLoading(true)
      wtApiCall(
        'reports/employee_leave_detail_report',
        {
          fromDate: fromDate.format('YYYY-MM-DD'),
          toDate: toDate.format('YYYY-MM-DD'),
          department_id: department_id,
        },
        'get',
        (response) => {
          const { data } = response
          setReportData(data)
          setDates(data.dates)
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
          setIsLoading(false)
        },
      )
    } else {
      alert('Please select a valid date range.')
    }
  }

  useEffect(() => {
    Base.dropdownData(
      'employees,branches,designations,departments',
      {},
      [setEmployees, setBranches, setDesignations, setDepartments],
      1,
    )
  }, [])
  return (
    <>
      <div style={{ padding: '2%' }}>
        <center>
          <h4>Employee Leave Detail Report</h4>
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
                        <label style={{ fontSize: '140%', marginTop: '50px' }}>Filters:</label>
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
                      <CInputGroup>
                        <label>Department</label>
                        <WidgetDepartmentSelector
                          departments={departments}
                          displayValue={department_name}
                          value={department_id}
                          placeholder="Select Department"
                          onChange={(values) => changeValues('department_id', values)}
                          reloadDropdownData={() => getDepartments(branchId)}
                        />
                        {errors.department_id && <ErrorMessage messages={errors.department_id} />}
                      </CInputGroup>
                    </CCol>
                    <CCol md={3}>
                      <CButton
                        color="primary"
                        onClick={() => getReportData()}
                        style={{ marginBottom: '20px', marginTop: '20px', marginLeft: '1%' }}
                      >
                        Search
                      </CButton>
                      {Base.hasRights('Export Employee Leave Detail Report') && (
                        <CButton
                          color="success"
                          onClick={onDownload}
                          style={{ marginBottom: '20px', marginTop: '20px', marginLeft: '1%' }}
                          className="text-white"
                        >
                          Export
                        </CButton>
                      )}
                      {Base.hasRights('Print Employee Leave Detail Report') && (
                        <CButton
                          color="danger"
                          className="text-white"
                          style={{ marginBottom: '20px', marginTop: '20px', marginLeft: '1%' }}
                          onClick={generatePDF}
                        >
                          PDF
                        </CButton>
                      )}
                    </CCol>
                  </CRow>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
        <br />
        <br />
        <CRow>
          <CCol md={12}>
            <table className="table table-bordered data-table" ref={tableRef}>
              {isLoading ? (
                Loading
              ) : (
                <>
                  {reportData.length > 0 ? (
                    <EmployeeLeaveDetailReportDataTable
                      reportData={reportData}
                      setReportData={(data) => setReportData(data)}
                      isLoading={isLoading}
                      ref={tableRef}
                    />
                  ) : (
                    <center style={{ fontSize: '19px', fontWeight: 'bold' }}>
                      No record to show...
                    </center>
                  )}
                </>
              )}
            </table>
          </CCol>
        </CRow>
      </div>
    </>
  )
}
