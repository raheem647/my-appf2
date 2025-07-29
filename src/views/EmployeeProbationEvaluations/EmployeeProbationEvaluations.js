import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import { Link} from 'react-router-dom'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilFile, cilList } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import ProbationEvaluationForm from './Form'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'

export default function EmployeeProbationEvaluations() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterID, setFilterID] = useState('')
  const [departments, setDepartments] = useState([])
  const [filterDepartmentId, setFilterDepartmentId] = useState(0)
  const [filterDepartmentName, setFilterDepartmentName] = useState('')
  const [designations, setDesignations] = useState([])
  const [filterDesignationId, setFilterDesignationId] = useState(0)
  const [filterDesignationName, setFilterDesignationName] = useState('')
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [filterDateOfJoining, setFilterDateOfJoining] = useState('')
  const [filterRating, setFilterRating] = useState('')
  const [filterProbationaryStatus, setFilterProbationaryStatus] = useState('')
  const [filterHodRecommendation, setFilterHodRecommendation] = useState('')
  const [filterHrRecommendation, setFilterHrRecommendation] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewOnly, setViewOnly] = useState(false)

  const [isProbationFormVisible, setIsProbationFormVisible] = useState(false)
  const [employee, setEmployee] = useState([])

  const generatePDF = (reportData) => {
    const doc = new jsPDF()
    const logo = 'assets/conexion-icon.png'
    const checkbox_yes = 'assets/checkbox_yes.jpg'
    const check_icon = 'assets/check_icon.png'
    const img = new Image()
    let yPosition = 45

    const getTotalRating = () => {
      const {
        quantity_of_work,
        quality_of_work,
        job_knowledge,
        dependability,
        communication,
        taking_initiative,
        problem_solving_skills,
        working_relationship,
        capacity_to_develop,
      } = reportData
      let total =
        parseInt(quantity_of_work) +
        parseInt(quality_of_work) +
        parseInt(job_knowledge) +
        parseInt(dependability) +
        parseInt(communication) +
        parseInt(taking_initiative) +
        parseInt(problem_solving_skills) +
        parseInt(working_relationship) +
        parseInt(capacity_to_develop)
      return total
    }

    const getTotalPercentage = () => {
      const totalRating = getTotalRating()
      const maxTotal = 45
      const percentage = (totalRating / maxTotal) * 100
      return percentage.toFixed(2) // Limit to two decimal places
    }

    const displayRating = (value, max) => {
      return `${value} / ${max}`
    }

    const tableData1 = [
      [
        {
          content: 'Name of Employee:',
          styles: { fontStyle: 'bold', cellWidth: 45, halign: 'left' },
        },
        { content: reportData.employee.full_name, styles: { cellWidth: 45, halign: 'left' } },
        { content: 'ERP ID:', styles: { fontStyle: 'bold', cellWidth: 46, halign: 'left' } },
        { content: reportData.employee.id, styles: { cellWidth: 46, halign: 'left' } },
      ],
      [
        { content: 'Designation:', styles: { fontStyle: 'bold', cellWidth: 45, halign: 'left' } },
        {
          content: reportData.employee.designation.name,
          styles: { cellWidth: 45, halign: 'left' },
        },
        { content: 'Department:', styles: { fontStyle: 'bold', cellWidth: 46, halign: 'left' } },
        { content: reportData.employee.department.name, styles: { cellWidth: 46, halign: 'left' } },
      ],
      [
        {
          content: 'Date of Joining :',
          styles: { fontStyle: 'bold', cellWidth: 45, halign: 'left' },
        },
        { content: reportData.employee.date_of_joining, styles: { cellWidth: 45, halign: 'left' } },
        { content: 'Location:', styles: { fontStyle: 'bold', cellWidth: 46, halign: 'left' } },
        { content: reportData.employee.branch.name, styles: { cellWidth: 46, halign: 'left' } },
      ],
      [
        {
          content: 'Probation End Date:',
          styles: { fontStyle: 'bold', cellWidth: 45, halign: 'left' },
        },
        { content: '', styles: { cellWidth: 45, halign: 'left' } },
        {
          content: 'Confirmation Due Date :',
          styles: { fontStyle: 'bold', cellWidth: 46, halign: 'left' },
        },
        { content: '', styles: { cellWidth: 46, halign: 'left' } },
      ],
    ]
    const tableData2 = [
      [
        { content: 'KNOWLEDGE, SKILLS & ABILITY – KSA’s', rowSpan: 3 },
        { content: 'Rating Factors', colSpan: 5, styles: { fontStyle: 'bold', halign: 'center' } },
        { content: 'Rating', rowSpan: 3, styles: { fontStyle: 'bold', halign: 'center' } },
      ],
      [
        { content: 'Excellent Performance', styles: { fontSize: 7 } },
        { content: 'Exceeds Expectations', styles: { fontSize: 7 } },
        { content: 'Meets Expectations', styles: { fontSize: 7 } },
        { content: 'Needs Development', styles: { fontSize: 7 } },
        { content: 'Unsatisfactory Performance', styles: { fontSize: 7 } },
        '',
      ],
      [
        '',
        { content: '5', styles: { fontSize: 7 } },
        { content: '4', styles: { fontSize: 7 } },
        { content: '3', styles: { fontSize: 7 } },
        { content: '2', styles: { fontSize: 7 } },
        { content: '1', styles: { fontSize: 7 } },
      ],
      [
        {
          content:
            'Quantity of work:The extent to which the employee accomplishes assigned work within a specified time period against the expectations set by the supervisor.',
          styles: { halign: 'left', fontSize: 9 },
        },
      ],
      [
        {
          content:
            'Quality of work:The extent to which the employees work is well executed, thorough, effective and accurate.',
          styles: { halign: 'left', fontSize: 9 },
        },
      ],
      [
        {
          content:
            'Job Knowledge:The extent to which the employee knows and demonstrates job relevant knowledge and essential skills.',
          styles: { halign: 'left', fontSize: 9 },
        },
      ],
      [
        {
          content:
            'Dependability:Degree to which employee is reliable and dependable in performing job-related tasks, finishing assigned projects, meeting deadlines and appointments.',
          styles: { halign: 'left', fontSize: 9 },
        },
      ],
      [
        {
          content:
            'Communication:The extent to which employee’s performance in exchanging information with others is effective, timely, clear, concise, logical, and in organized manner. Communications includes listening, speaking, writing, presenting, and sharing of information.',
          styles: { halign: 'left', fontSize: 9 },
        },
      ],
      [
        {
          content:
            'Taking Initiative:The extent to which the employee is self-directed, resourceful, and creative in performing job duties individually or in a team.',
          styles: { halign: 'left', fontSize: 9 },
        },
      ],
      [
        {
          content:
            'Problem Solving Skills:The ability to solve problems in an effective and timely manner without any impediments.',
          styles: { halign: 'left', fontSize: 9 },
        },
      ],
      [
        {
          content:
            'Working Relationship:Ability to work with others in a professional and friendly manner.',
          styles: { halign: 'left', fontSize: 9 },
        },
      ],
      [
        {
          content:
            'Capacity to develop:The extent to which the employee demonstrates the ability and willingness to accept new/more complex duties/responsibilities.',
          styles: { halign: 'left', fontSize: 9 },
        },
      ],
      // Add other rows similar to the provided structure
      [
        {
          content: 'Total',
          colSpan: 6,
          styles: { halign: 'right', fontStyle: 'bold' },
        },
        { content: `${getTotalRating()} / 45` },
      ],
      [
        { content: 'Percentage', colSpan: 6, styles: { halign: 'right', fontStyle: 'bold' } },
        { content: `${getTotalPercentage()}%` },
      ],
      [
        {
          content: `Remarks: ${reportData.remarks}`,
          colSpan: 7,
          styles: { halign: 'left', fontStyle: 'bold' },
        },
      ],
    ]

    const keywords = [
      'Quantity of work:',
      'Quality of work:',
      'Job Knowledge:',
      'Dependability:',
      'Communication:',
      'Taking Initiative:',
      'Problem Solving Skills:',
      'Working Relationship:',
      'Capacity to develop:',
    ]

    doc.autoTable({
      startY: yPosition,
      head: tableData1.slice(0, 2), // Header rows for first table
      body: tableData1.slice(2), // Body rows for first table
      theme: 'plain',
      tableLineColor: '#3c4b64',
      tableLineWidth: 0.2,
      tableWidth: 'auto', // Set table width automatically
      styles: {
        lineColor: '#3c4b64',
        lineWidth: 0.2,
        halign: 'center',
        font: 'helvetica',
      },
      didDrawPage: function (data) {
        doc.setTextColor('#3c4b64')
        doc.setFont('Helvetica', 'bold')

        // Add the logo and align it
        const pageWidth = doc.internal.pageSize.width
        doc.addImage(logo, 'PNG', pageWidth - 200, 4, 25, 25)
        doc.line(pageWidth - 173, 7, pageWidth - 173, 27) // Adjust the coordinates as needed

        doc.setFontSize(11)
        doc.text('WAH', pageWidth - 171, 10, { align: 'left' })
        doc.setFontSize(11)
        doc.setFont('Helvetica')
        doc.text('INDUSTRIES', pageWidth - 171, 15)
        doc.text('LIMITED', pageWidth - 171, 20)
        doc.setFontSize(9)
        doc.text('www.wahindustries.com', pageWidth - 171, 25)

        doc.setFontSize(18)
        doc.text('PROBATION EVALUATION FORM (ID # 537)', pageWidth - 103, 40, { align: 'center' })
      },
    })

    doc.autoTable({
      head: tableData2.slice(0, 2), // Header rows for second table
      body: tableData2.slice(2), // Body rows for second table
      theme: 'plain',
      tableLineColor: '#3c4b64',
      tableLineWidth: 0.2,
      tableWidth: 'auto', // Set table width automatically
      styles: {
        lineColor: '#3c4b64',
        lineWidth: 0.2,
        halign: 'center',
        font: 'helvetica',
      },
      didDrawPage: function (data) {
        // Your header drawing logic for the second table
      },
      didParseCell: function (data) {
        if (data.row.section === 'body') {
          doc.setFontSize(11)
          doc.setFont('Arial', 'normal')
          doc.setTextColor('blue')
          doc.text(displayRating(reportData.quantity_of_work, 5), 185, 115)
          doc.text(displayRating(reportData.quality_of_work, 5), 185, 132)
          doc.text(displayRating(reportData.job_knowledge, 5), 185, 146)
          doc.text(displayRating(reportData.dependability, 5), 185, 163)
          doc.text(displayRating(reportData.communication, 5), 185, 184)
          doc.text(displayRating(reportData.taking_initiative, 5), 185, 205)
          doc.text(displayRating(reportData.problem_solving_skills, 5), 185, 222)
          doc.text(displayRating(reportData.working_relationship, 5), 185, 235)
          doc.text(displayRating(reportData.capacity_to_develop, 5), 185, 249)

          if (reportData.quantity_of_work == 5) {
            doc.addImage(check_icon, 'PNG', 93, 113, 5, 5)
          }

          if (reportData.quantity_of_work == 4) {
            doc.addImage(check_icon, 'PNG', 111, 113, 5, 5)
          }

          if (reportData.quantity_of_work == 3) {
            doc.addImage(check_icon, 'PNG', 129, 113, 5, 5)
          }

          if (reportData.quantity_of_work == 2) {
            doc.addImage(check_icon, 'PNG', 149, 113, 5, 5)
          }

          if (reportData.quantity_of_work == 1) {
            doc.addImage(check_icon, 'PNG', 168, 113, 5, 5)
          }

          if (reportData.quality_of_work == 5) {
            doc.addImage(check_icon, 'PNG', 93, 130, 5, 5)
          }

          if (reportData.quality_of_work == 4) {
            doc.addImage(check_icon, 'PNG', 111, 130, 5, 5)
          }

          if (reportData.quality_of_work == 3) {
            doc.addImage(check_icon, 'PNG', 129, 130, 5, 5)
          }

          if (reportData.quality_of_work == 2) {
            doc.addImage(check_icon, 'PNG', 149, 130, 5, 5)
          }

          if (reportData.quality_of_work == 1) {
            doc.addImage(check_icon, 'PNG', 168, 130, 5, 5)
          }

          if (reportData.job_knowledge == 5) {
            doc.addImage(check_icon, 'PNG', 93, 144, 5, 5)
          }

          if (reportData.job_knowledge == 4) {
            doc.addImage(check_icon, 'PNG', 111, 144, 5, 5)
          }

          if (reportData.job_knowledge == 3) {
            doc.addImage(check_icon, 'PNG', 129, 144, 5, 5)
          }

          if (reportData.job_knowledge == 2) {
            doc.addImage(check_icon, 'PNG', 149, 144, 5, 5)
          }

          if (reportData.job_knowledge == 1) {
            doc.addImage(check_icon, 'PNG', 168, 144, 5, 5)
          }

          if (reportData.dependability == 5) {
            doc.addImage(check_icon, 'PNG', 93, 161, 5, 5)
          }

          if (reportData.dependability == 4) {
            doc.addImage(check_icon, 'PNG', 111, 161, 5, 5)
          }

          if (reportData.dependability == 3) {
            doc.addImage(check_icon, 'PNG', 129, 161, 5, 5)
          }

          if (reportData.dependability == 2) {
            doc.addImage(check_icon, 'PNG', 149, 161, 5, 5)
          }

          if (reportData.dependability == 1) {
            doc.addImage(check_icon, 'PNG', 168, 161, 5, 5)
          }

          if (reportData.communication == 5) {
            doc.addImage(check_icon, 'PNG', 93, 182, 5, 5)
          }

          if (reportData.communication == 4) {
            doc.addImage(check_icon, 'PNG', 111, 182, 5, 5)
          }

          if (reportData.communication == 3) {
            doc.addImage(check_icon, 'PNG', 129, 182, 5, 5)
          }

          if (reportData.communication == 2) {
            doc.addImage(check_icon, 'PNG', 149, 182, 5, 5)
          }

          if (reportData.communication == 1) {
            doc.addImage(check_icon, 'PNG', 168, 182, 5, 5)
          }

          if (reportData.taking_initiative == 5) {
            doc.addImage(check_icon, 'PNG', 93, 203, 5, 5)
          }

          if (reportData.taking_initiative == 4) {
            doc.addImage(check_icon, 'PNG', 111, 203, 5, 5)
          }

          if (reportData.taking_initiative == 3) {
            doc.addImage(check_icon, 'PNG', 129, 203, 5, 5)
          }

          if (reportData.taking_initiative == 2) {
            doc.addImage(check_icon, 'PNG', 149, 203, 5, 5)
          }

          if (reportData.taking_initiative == 1) {
            doc.addImage(check_icon, 'PNG', 168, 203, 5, 5)
          }

          if (reportData.problem_solving_skills == 5) {
            doc.addImage(check_icon, 'PNG', 93, 220, 5, 5)
          }

          if (reportData.problem_solving_skills == 4) {
            doc.addImage(check_icon, 'PNG', 111, 220, 5, 5)
          }

          if (reportData.problem_solving_skills == 3) {
            doc.addImage(check_icon, 'PNG', 129, 220, 5, 5)
          }

          if (reportData.problem_solving_skills == 2) {
            doc.addImage(check_icon, 'PNG', 149, 220, 5, 5)
          }

          if (reportData.problem_solving_skills == 1) {
            doc.addImage(check_icon, 'PNG', 168, 220, 5, 5)
          }

          if (reportData.working_relationship == 5) {
            doc.addImage(check_icon, 'PNG', 93, 233, 5, 5)
          }

          if (reportData.working_relationship == 4) {
            doc.addImage(check_icon, 'PNG', 111, 233, 5, 5)
          }

          if (reportData.working_relationship == 3) {
            doc.addImage(check_icon, 'PNG', 129, 233, 5, 5)
          }

          if (reportData.working_relationship == 2) {
            doc.addImage(check_icon, 'PNG', 149, 233, 5, 5)
          }

          if (reportData.working_relationship == 1) {
            doc.addImage(check_icon, 'PNG', 168, 233, 5, 5)
          }

          if (reportData.capacity_to_develop == 5) {
            doc.addImage(check_icon, 'PNG', 93, 247, 5, 5)
          }

          if (reportData.capacity_to_develop == 4) {
            doc.addImage(check_icon, 'PNG', 111, 247, 5, 5)
          }

          if (reportData.capacity_to_develop == 3) {
            doc.addImage(check_icon, 'PNG', 129, 247, 5, 5)
          }

          if (reportData.capacity_to_develop == 2) {
            doc.addImage(check_icon, 'PNG', 149, 247, 5, 5)
          }

          if (reportData.capacity_to_develop == 1) {
            doc.addImage(check_icon, 'PNG', 168, 247, 5, 5)
          }
        }
      },
    })

    doc.setFontSize(10)
    const printReport =
      'This Report is printed through CRM at ' + moment().format('YYYY-MM-DD HH:mm:ss')
    const styleReport = { halign: 'center' }
    const pageWidth = doc.internal.pageSize.width
    const textWidth =
      (doc.getStringUnitWidth(printReport) * doc.internal.getFontSize()) / doc.internal.scaleFactor
    const startXForPrintReport = (pageWidth - textWidth) / 2
    const startYForPrintReport = doc.autoTable.previous.finalY + 20

    doc.text(printReport, startXForPrintReport, startYForPrintReport, styleReport)

    doc.addPage()
    doc.setTextColor('#3c4b64')
    doc.setFont('Helvetica', 'bold')
    doc.addImage(logo, 'PNG', pageWidth - 200, 4, 25, 25)
    doc.line(pageWidth - 173, 7, pageWidth - 173, 27) // Adjust the coordinates as needed

    doc.setFontSize(11)
    doc.text('WAH', pageWidth - 171, 10, { align: 'left' })
    doc.setFontSize(11)
    doc.setFont('Helvetica')
    doc.text('INDUSTRIES', pageWidth - 171, 15)
    doc.text('LIMITED', pageWidth - 171, 20)
    doc.setFontSize(9)
    doc.text('www.wahindustries.com', pageWidth - 171, 25)

    doc.setFontSize(12)
    doc.setTextColor('#0a0a0a')
    const text = 'Recommended Action on Probationary Status:'
    const textX = 20 // Position the text from the left margin
    const textY = 39

    // Assuming doc is your document context (for example, in PDFKit)
    doc.text(text, textX, textY, { align: 'left' })

    const lineY = textY + 1 // Position the line below the text
    const lineX = textX

    doc.setLineWidth(0.1)
    doc.line(lineX, lineY, lineX + textWidth, lineY)

    function drawCheckmark() {
      doc.addImage(checkbox_yes, 'PNG', 20, 44, 5, 5)
    }

    drawCheckmark()

    if (reportData.recommended_action === 'Successful completion') {
      doc.setFontSize(12)
      doc.setFont('Helvetica', 'plain')
      const recommended_action = `1.  ${reportData.recommended_action}`
      const infoX = 28
      const infoY = 48

      doc.setFontSize(9)

      doc.text(recommended_action, infoX, infoY)
    }

    if (reportData.recommended_action === 'Demotion') {
      doc.setFontSize(12)
      doc.setFont('Helvetica', 'plain')
      const recommended_action = `1.  ${reportData.recommended_action} with effect from ${reportData.demotion}`
      const details = `Details:  ${reportData.demotion_details}`

      const infoX = 28
      const infoY = 48

      doc.setFontSize(9)

      doc.text(recommended_action, infoX, infoY)
      doc.text(details, 32, infoY + 5)
    }

    if (reportData.recommended_action === 'Termination of employment') {
      doc.setFontSize(12)
      doc.setFont('Helvetica', 'plain')
      const recommended_action = `1.  ${reportData.recommended_action} with effect from ${reportData.termination_effective_date}`
      const details = `Details:  ${reportData.termination_details}`

      const infoX = 28
      const infoY = 48

      doc.setFontSize(9)

      doc.text(recommended_action, infoX, infoY)
      doc.text(details, 32, infoY + 5)
    }

    if (reportData.recommended_action === 'Extension of probationary period') {
      doc.setFontSize(12)
      doc.setFont('Helvetica', 'plain')
      const recommended_action = `1.  ${reportData.recommended_action} with effect from ${reportData.extended_probation}`
      const details = `Details:  ${reportData.extended_details}`

      const infoX = 28
      const infoY = 48

      doc.setFontSize(9)

      doc.text(recommended_action, infoX, infoY)
      doc.text(details, 32, infoY + 5)
    }

    // const supervisor = 'Supervisor: Faiza Sultana'
    // const submissionDate = 'Submission Date: 2023-11-14 12:47:01'
    // const probationaryStatus = 'Probationary Status: Recommended For Confirmation'

    // const infoX = 25
    // const infoY = 80

    // doc.setFontSize(9)

    // // Draw a horizontal line above supervisor details
    // const lineYAboveSupervisor = infoY - 5
    // doc.setLineWidth(0.1)
    // doc.line(infoX - 0, lineYAboveSupervisor, infoX + 60, lineYAboveSupervisor)

    // doc.text(supervisor, infoX, infoY)
    // doc.text(submissionDate, infoX, infoY + 5)
    // doc.text(probationaryStatus, infoX, infoY + 10)

    // const HOD = 'HOD: Faiza Sultana'
    // const submissionDate2 = 'Submission Date: 2023-11-14 12:48:24'
    // const Status = 'Status: Recommended For Confirmation'
    // const Remarks = 'Remarks: as per line manager'

    // // Right side coordinates
    // const rightInfoX = 130
    // const rightInfoY = 80

    // // Draw a horizontal line above right side details
    // const lineYAboveRightInfo = rightInfoY - 5
    // doc.setLineWidth(0.1)
    // doc.line(rightInfoX - 0, lineYAboveRightInfo, rightInfoX + 60, lineYAboveRightInfo)

    // doc.text(HOD, rightInfoX, rightInfoY)
    // doc.text(submissionDate2, rightInfoX, rightInfoY + 5)
    // doc.text(Status, rightInfoX, rightInfoY + 10)
    // doc.text(Remarks, rightInfoX, rightInfoY + 15)

    // const HR = 'HOD: Faiza Sultana'
    // const submissionDate3 = 'Submission Date: 2023-11-14 12:48:24'
    // const Status2 = 'Status: Approved For Demotion'
    // const Remarks2 = 'Remarks: as per line manager'

    // // center side coordinates
    // const centerInfoX = 85
    // const centerInfoY = rightInfoY + 25

    // // Draw a horizontal line above center side details
    // const lineYAboveCenterInfo = centerInfoY - 5
    // doc.setLineWidth(0.1)
    // doc.line(centerInfoX - 0, lineYAboveCenterInfo, centerInfoX + 60, lineYAboveCenterInfo)

    // doc.text(HR, centerInfoX, centerInfoY)
    // doc.text(submissionDate3, centerInfoX, centerInfoY + 5)
    // doc.text(Status2, centerInfoX, centerInfoY + 10)
    // doc.text(Remarks2, centerInfoX, centerInfoY + 15)

    doc.save('EmployeeProbationEvaluationDetails.pdf')
  }

  const onClose = () => {
    setIsAdding(false)
    setEditId(0)
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
      getDepartmentDropdown(val.value)
    }

    if (key === 'department_id') {
      setFilterDepartmentId(val.value)
      setFilterDepartmentName(val.label)
    }
    if (key === 'designation_id') {
      setFilterDesignationId(val.value)
      setFilterDesignationName(val.label)
    }
  }

  const getDepartmentDropdown = (branch_id) => {
    if (branch_id) {
      wtApiCall(
        'dropdown',
        {
          dropdown_names: 'departments',
          branch_id: branch_id,
        },
        'get',
        (result) => {
          if (result !== null) {
            if (result.data.length > 0) {
              setDepartments(result.data[0]['departments'])
            }
          }
        },
        (result) => {
          lzNotifyErrorMessageFromResult(result)
        },
      )
    }
  }

  const onEdit = (editId) => {
    setEditId(editId)
    setIsAdding(true)
  }

  const onView = (editId) => {
    setEditId(editId)
    setIsProbationFormVisible(true)
    setViewOnly(true)
  }

  //handling pagination and sorting
  const onTableChange = (pagination, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getReportData = (id) => {
    wtApiCall(
      'employee_probation_evaluations/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        generatePDF(data)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_probation_evaluations',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        employee_name: filterEmployeeName,
        branch_id: filterBranchId,
        department_id: filterDepartmentId,
        designation_id: filterDesignationId,
        rating: filterRating,
        date_of_joining: filterDateOfJoining,
        hr_recommendation: filterHrRecommendation,
        status: filterProbationaryStatus,
        hod_recommendation: filterHodRecommendation,
        recommended_action: filterProbationaryStatus,
        id: filterID,
      },
      'get',
      (response) => {
        setData(response.data.data)
        setTotalRecords(response.data.total)
        setDisplayFromCount(response.data.from)
        setDisplayToCount(response.data.to)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  // data Table columns
  const columns = [
    {
      key: 'id',
      title: () => {
        return (
          <div>
            ID
            {filterID && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterID}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_evaluation`}>
        {record.employee_id}
      </Link>
      ),
      ...getColumnSearchProps('id', filterID, setFilterID, getData),
    },

    {
      key: 'full_name',
      title: () => {
        return (
          <div>
            Full Name
            {filterEmployeeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'full_name',
      render: (text, record) => (
        <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_evaluation`}>
          {record.employee.full_name}
        </Link>
      ),
      ...getColumnSearchProps('full_name', filterEmployeeName, setFilterEmployeeName, getData),
    },

    {
      key: 'branch_id',
      title: () => {
        return (
          <div>
            Branch
            {filterBranchName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBranchName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.branch.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('branch_id', branches, changeValues, 'Select Branch', getData),
    },

    {
      key: 'department_id',
      title: () => {
        return (
          <div>
            Department
            {filterDepartmentName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDepartmentName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.employee.department.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'department_id',
        departments,
        changeValues,
        'Select Department',
        getData,
      ),
    },

    {
      key: 'designation_id',
      title: () => {
        return (
          <div>
            Designation
            {filterDesignationName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDesignationName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.employee.designation.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'designation_id',
        designations,
        changeValues,
        'Select Designation',
        getData,
      ),
    },

    {
      key: 'date_of_joining',
      title: () => {
        return (
          <div>
            Date Of Joining
            {filterDateOfJoining && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDateOfJoining}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'date_of_joining',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => {
        return <span style={{ color: 'blue' }}>{wtGetDateMonthYearFormat(record.employee.date_of_joining)}</span>
      },
      ...getColumnSearchProps(
        'date_of_joining',
        filterDateOfJoining,
        setFilterDateOfJoining,
        getData,
      ),
      
      
    },

    {
      key: 'rating',
      title: () => {
        return (
          <div>
            Rating
            {filterRating && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterRating}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => {
        const questionKeys = [
          'quantity_of_work',
          'quality_of_work',
          'job_knowledge',
          'dependability',
          'communication',
          'taking_initiative',
          'problem_solving_skills',
          'working_relationship',
          'capacity_to_develop',
        ]

        const totalPossibleRating = 5 * questionKeys.length

        const totalEmployeeRating = questionKeys.reduce((total, key) => {
          const value = record[key] || 0
          return total + value
        }, 0)

        return (
          <span style={{ color: 'blue' }}>{`${totalEmployeeRating}/${totalPossibleRating}`}</span>
        )
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('rating', filterRating, setFilterRating, getData),
    },

    {
      key: 'recommended_action',
      title: () => {
        return (
          <div>
            Probationary Status
            {filterProbationaryStatus && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterProbationaryStatus}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'recommended_action',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'recommended_action',
        filterProbationaryStatus,
        setFilterProbationaryStatus,
        getData,
      ),
    },

    {
      key: 'approval_status',
      title: 'Approval Status',
      render: (record) => {
        return (
          <>
            {record.approval_status === 1 && <span style={{ color: 'green' }}>Approved</span>}
            {record.approval_status === 2 && <span style={{ color: 'red' }}>Rejected</span>}
            {record.approval_status === 0 && <span style={{ color: 'blue' }}>Pending</span>}
          </>
        )
      },
      // dataIndex: 'approval_status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Probation Evaluations') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            <CButton
              className="text-white btn-sm"
              color="danger"
              shape="rounded-pill"
              onClick={() => getReportData(record.id)}
            >
              <CIcon icon={cilFile} />
            </CButton>
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData('branches,designations', {}, [setBranches, setDesignations], 1)
    getData()
  }, [])

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Probation Evaluation Details</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <br />
              <DataTable
                data={data}
                columns={columns}
                pageSize={pageSize}
                totalRecords={totalRecords}
                onTableChange={onTableChange}
                isLoading={isLoading}
                currentPage={currentPage}
              />
              <RowCount
                displayFromCount={displayFromCount}
                displayToCount={displayToCount}
                totalRecords={totalRecords}
              />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
      {editId > 0 && (
        <ProbationEvaluationForm
          visible={isProbationFormVisible}
          employee={employee}
          viewOnly={viewOnly}
          editId={editId}
          onClose={onClose}
        />
      )}
    </>
  )
}
