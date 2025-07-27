import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import {
  cilCheck,
  cilFile,
  cilList,
  cilPencil,
  cilArrowThickRight,
  cilTrash,
  cilX,
} from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import SaleOrderPDF from 'src/PDF/SaleOrderPDF'
// import PurchaseOrderPdf from 'src/PDF/PurchaseOrderPdf'

import { useNavigate } from 'react-router-dom'
import {
  PURCHASE_ORDER_CURRENCY_SYMBOL,
  PURCHASE_ORDER_STATUS_APPROVED,
  PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS,
  PURCHASE_ORDER_STATUS_JUST_PLACED,
  PURCHASE_ORDER_STATUS_NAME,
  PURCHASE_ORDER_STATUS_CANCELLED,
} from 'src/models/purchase_order'
// import { GoodsReceivedNoteForm } from '../GoodsReceivedNote/Form'
import GoodsReceivedNoteForm from 'src/views/GoodsReceivedNote/Form'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import numberToWords from 'number-to-words'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'

export default function PurchaseOrder() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('purchase_order', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [projects, setProjects] = useState([])
  const [customers, setCustomers] = useState([])
  const [InternalRequisition, setInternalRequisition] = useState([])

  const navigate = useNavigate()

  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterCustomerId, setFilterCustomerId] = useState(0)
  const [filterCustomerName, setFilterCustomerName] = useState('')
  const [filterProjectId, setFilterProjectId] = useState(0)
  const [filterProjectName, setFilterProjectName] = useState('')
  const [filtertotalItemAmount, setFiltertotalItemAmount] = useState('')
  const [filtertotalDiscount, setFiltertotalDiscount] = useState('')
  const [filtertotalTax, setFiltertotalTax] = useState('')
  const [filterGrandTotal, setFilterGrandTotal] = useState('')
  const [filterCode, setFilterCode] = useState('')
  const [filterDescription, setFilterDescription] = useState('')
  const [filterStatus, setFilterStatus] = useState([])
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const getPdfData = (id) => {
    wtApiCall(
      'purchase_order/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        PurchaseOrderPdf(data)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }
  const PurchaseOrderPdf = (pdfData) => {
    const doc = new jsPDF()
    const logo = 'assets/logo.png'
    let yPosition = 35
    // PO Page
    const pageWidth = doc.internal.pageSize.width
    doc.setTextColor('#0501ff')
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(16)
    doc.text(`Purchase Order`, pageWidth - 20, 22, { align: 'right' })

    const addLogoToAllPages = () => {
      const pageCount = doc.internal.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setTextColor('#3c4b64')
        doc.setFont('Helvetica', 'bold')

        const pageWidth = doc.internal.pageSize.width
        doc.setTextColor('#3c4b64')
        doc.setFont('Helvetica', 'bold')

        doc.addImage(logo, 'PNG', pageWidth - 200, 4, 45, 25)

        doc.setFontSize(10)
      }
    }
    addLogoToAllPages()

    const Table1 = [
      [
        {
          content: 'Purchase Order No # ' + pdfData.code + ' ' + moment().format('DD MMMM YYYY'),
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
      ],
    ]
    doc.autoTable({
      startY: yPosition,
      margin: { top: 10 },
      head: Table1.slice(0, 2), // Header rows for second table
      body: Table1.slice(2), // Body rows for second table
      theme: 'plain',
      tableLineColor: '#99bae6',
      tableLineWidth: 0.2,
      tableWidth: 'auto', // Set table width automatically
      headStyles: { fillColor: [237, 243, 253] },
      styles: {
        lineColor: '#99bae6',
        lineWidth: 0.2,
        halign: 'center',
        font: 'helvetica',
      },
    })

    const LeftSideTable = [
      [
        {
          content: 'Company Details',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
      ],
      [
        {
          content: '',
        },
      ],
      [
        {
          content: '',
        },
      ],
      [
        {
          content: '',
        },
      ],
      [
        {
          content: '',
        },
      ],
    ]

    const RightSideTable = [
      [
        {
          content: 'Customer Details',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
      ],
      [
        {
          content: '',
        },
      ],
      [
        {
          content: '',
        },
      ],
      [
        {
          content: '',
        },
      ],
      [
        {
          content: '',
        },
      ],
    ]

    const gapBetweenTables = 3
    const startYForTables = doc.autoTable.previous.finalY + gapBetweenTables

    const tableWidth1 = 85
    const leftXForTable1AndLeftSideTable = 14

    doc.autoTable({
      startY: startYForTables,
      margin: { top: 10, left: leftXForTable1AndLeftSideTable },
      head: LeftSideTable.slice(0, 1), // Header rows for first table
      body: LeftSideTable.slice(1), // Body rows for first table
      theme: 'plain',
      tableLineColor: '#99bae6',
      tableLineWidth: 0.2,
      tableWidth: tableWidth1, // Set table width automatically
      headStyles: { fillColor: [237, 243, 253] },
      styles: {
        lineColor: '#ffffff',
        lineWidth: 0.2,
        halign: 'left',
        font: 'helvetica',
      },
    })

    const tableWidth2 = 85
    const rightXForTable1AndrightSideTable = leftXForTable1AndLeftSideTable + tableWidth1 + 12

    doc.autoTable({
      startY: startYForTables,
      margin: { top: 20, left: rightXForTable1AndrightSideTable },
      head: RightSideTable.slice(0, 1), // Header rows for second table
      body: RightSideTable.slice(1), // Body rows for second table
      theme: 'plain',
      tableLineColor: '#99bae6',
      tableLineWidth: 0.2,
      tableWidth: tableWidth2, // Set table width automatically
      headStyles: { fillColor: [237, 243, 253] },
      styles: {
        lineColor: '#ffffff',
        lineWidth: 0.2,
        halign: 'right',
        font: 'helvetica',
      },
    })

    //////left side///////
    doc.setFontSize(8)
    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')

    doc.text('Name:', pageWidth - 195, 57, { align: 'left' })
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    doc.text(`${pdfData.company.name ? pdfData.company.name : ''}`, pageWidth - 183, 67, {
      align: 'left',
    })

    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.text('Mobile:', pageWidth - 195, 62, { align: 'left' })
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    doc.text(`-`, pageWidth - 180, 62, { align: 'left' })
    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.text('Country:', pageWidth - 195, 67)
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    doc.text(`${pdfData.company.country ? pdfData.company.country : ''}`, pageWidth - 178, 67, {
      align: 'left',
    })

    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.text('City:', pageWidth - 195, 72)
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    doc.text(`${pdfData.company.city ? pdfData.company.city : ''}`, pageWidth - 185, 72, {
      align: 'left',
    })

    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.text('Address:', pageWidth - 195, 77)
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    const address = pdfData.company.address ? pdfData.company.address : ''
    const startX = pageWidth - 178
    const startY = 77
    const maxWidth = pageWidth - startX

    // Function to split text into lines based on width
    const splitTextToLines = (text, maxWidth) => {
      const words = text.split(' ')
      const lines = []
      let currentLine = ''

      words.forEach((word) => {
        // Calculate the width of the current line + the new word
        const testLine = currentLine + (currentLine === '' ? '' : ' ') + word
        const width =
          (doc.getStringUnitWidth(testLine) * doc.internal.getFontSize()) / doc.internal.scaleFactor

        if (width < maxWidth) {
          currentLine = testLine // Add word to the current line if it fits
        } else {
          lines.push(currentLine) // Push the current line to lines
          currentLine = word // Start a new line with the current word
        }
      })

      lines.push(currentLine) // Push the last line

      return lines
    }

    // Split the address text into lines
    const addressLines = splitTextToLines(address, maxWidth)

    // Output lines
    let currentY = startY
    addressLines.forEach((line) => {
      doc.text(line, startX - 2, currentY)
      currentY += 10 // Adjust line spacing as needed, 10 is the line height
    })

    /////right side//////
    doc.setFontSize(8)
    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.text('Name:', pageWidth - 98, 57)
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    doc.text(`${pdfData.party.name ? pdfData.party.name : ''}`, pageWidth - 86, 57)

    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.text('NTN:', pageWidth - 98, 62)
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    doc.text(`${pdfData.party.ntn ? pdfData.party.ntn : ''}`, pageWidth - 87, 62)

    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.text('Contact Person:', pageWidth - 98, 67)
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    doc.text(`${pdfData.party.contact_person ? pdfData.party.name : ''}`, pageWidth - 69, 67)

    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.text('Phone:', pageWidth - 98, 72)
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    doc.text(`${pdfData.party.phone_1 ? pdfData.party.phone_1 : ''}`, pageWidth - 85, 72)

    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.text('Billing Address:', pageWidth - 98, 77)
    doc.setFont('Helvetica', 'normal')
    doc.setTextColor('#0202f7')
    const BillingAddress = pdfData.party.billing_address ? pdfData.party.billing_address : ''
    const startX1 = pageWidth - 69
    const startY1 = 87
    const maxWidth1 = pageWidth - startX

    // Function to split text into lines based on width
    const splitTextToLines1 = (text, maxWidth) => {
      const words = text.split(' ')
      const lines = []
      let currentLine = ''

      words.forEach((word) => {
        const width = doc.getStringUnitWidth(currentLine + word) * doc.internal.getFontSize()
        if (width < maxWidth) {
          currentLine += (currentLine === '' ? '' : ' ') + word
        } else {
          lines.push(currentLine)
          currentLine = word
        }
      })

      lines.push(currentLine) // Push the remaining part

      return lines
    }

    // Split text into lines
    const BillingAddressLines = splitTextToLines1(BillingAddress, maxWidth1)

    // Output lines
    let currentY1 = startY1
    BillingAddressLines.forEach((line) => {
      doc.text(line, startX1, currentY1)
      currentY1 += 5 // Adjust line spacing as needed
    })

    const Table2 = [
      [
        {
          content: 'Sr#',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
        {
          content: 'Item Name',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
        // { content: 'Model', styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' } },
        { content: 'Unit', styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' } },
        {
          content: 'Item Brand',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
        {
          content: 'Qty',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
        {
          content: 'Unit Price',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
        {
          content: 'Total Price',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
        // {
        //   content: 'Discount Amount',
        //   styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62', width:'50px' },
        // },
        {
          content: 'Tax Amount',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
        {
          content: 'Net Total',
          styles: { fontStyle: 'bold', halign: 'center', textColor: '#0e2d62' },
        },
      ],
    ]

    const gapBetweenTable23 = 3
    const startYForTable23 = doc.autoTable.previous.finalY + gapBetweenTable23

    const SaleOrderDetails = () => {
      let purchase_order_details = []

      if (pdfData.purchase_order_details) {
        pdfData.purchase_order_details.forEach((data, index) => {
          purchase_order_details.push([
            index + 1,
            data.item_name,
            // data.item.model,
            data.item_unit.name,
            data.item_brand.name,
            wtFormatRoundedValue(data.quantity, ''),
            wtFormatRoundedValue(data.unit_price, ''),
            wtFormatRoundedValue(data.total_price, ''),
            // wtFormatRoundedValue(data.discount_amount, ''),
            wtFormatRoundedValue(data.tax_amount, ''),
            wtFormatRoundedValue(data.net_total, ''),
          ])
        })
      }

      return purchase_order_details
    }
    let invoicequantity = 0
    let totalItems = 0
    let totalUnitPrices = 0
    let totalDiscount = 0
    let totalTax = 0
    let grandTotal = 0

    if (pdfData && pdfData.purchase_order_details && pdfData.purchase_order_details.length) {
      pdfData.purchase_order_details.forEach((item) => {
        invoicequantity += parseFloat(item.quantity) || 0
        totalUnitPrices += parseFloat(item.unit_price) || 0
        totalItems += parseFloat(item.total_price) || 0
        // totalDiscount += parseFloat(item.discount_amount) || 0
        totalTax += parseFloat(item.tax_amount) || 0
        grandTotal += parseFloat(item.net_total) || 0
      })
    }

    const grandTotalInWords = numberToWords.toWords(grandTotal)

    doc.autoTable({
      startY: startYForTable23,
      margin: { top: 12 },
      head: Table2.slice(0, 1), // Header rows for second table
      body: SaleOrderDetails(), // Body rows for second table
      foot: [
        [
          {
            content: 'Total',
            colSpan: 4,
            styles: { halign: 'center', textColor: 'black', fontStyle: 'bold' },
          },
          {
            content: wtFormatRoundedValue(invoicequantity.toFixed(2), '')
              ? `${wtFormatRoundedValue(invoicequantity.toFixed(2), '')}`
              : '',
            styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
          },
          {
            content: wtFormatRoundedValue(totalUnitPrices.toFixed(2), '')
              ? `${wtFormatRoundedValue(totalUnitPrices.toFixed(2), '')}`
              : '',
            styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
          },
          {
            content: wtFormatRoundedValue(totalItems.toFixed(2), '')
              ? `${wtFormatRoundedValue(totalItems.toFixed(2), '')}`
              : '',
            styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
          },
          // {
          //   content: wtFormatRoundedValue(totalDiscount.toFixed(2), '')
          //     ? `${wtFormatRoundedValue(totalDiscount.toFixed(2), '')}`
          //     : '',
          //   styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
          // },
          {
            content: wtFormatRoundedValue(totalTax.toFixed(2), '')
              ? `${wtFormatRoundedValue(totalTax.toFixed(2), '')}`
              : '',
            styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
          },
          {
            content: wtFormatRoundedValue(grandTotal.toFixed(2), '')
              ? `${wtFormatRoundedValue(grandTotal.toFixed(2), '')}`
              : '',
            styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
          },
        ],
        [
          {
            content: 'Amount In Words',
            colSpan: 2,
            styles: { halign: 'center', textColor: 'black', fontStyle: 'bold' },
          },

          {
            content: `${grandTotalInWords.charAt(0).toUpperCase()}${grandTotalInWords.slice(
              1,
            )} Rupees only.`,
            colSpan: 9,
            styles: { halign: 'left', textColor: 'blue', fontStyle: 'normal' },
          },
        ],
      ],
      theme: 'plain',
      tableLineColor: '#99bae6',
      tableLineWidth: 0.2,
      tableWidth: 'auto', // Set table width automatically
      headStyles: { fillColor: [237, 243, 253] },
      styles: {
        lineColor: '#99bae6',
        lineWidth: 0.2,
        halign: 'center',
        font: 'helvetica',
      },
      columnStyles: {
        // Specify the width for each column here
        1: {
          columnWidth: 30, // Adjust the width as per your requirement
        },
        7: {
          columnWidth: 20, // Adjust the width as per your requirement
        },
      },
    })

    // Terms and Conditions Header
    const termsHeader = [
      [
        {
          content: 'Terms And Condition',
          styles: { halign: 'center', fontStyle: 'bold', textColor: '#0e2d62' },
        },
      ],
    ]

    // Terms and Conditions Table Content
    const termsConditions = [[{ content: pdfData.terms_and_condition }]]

    // Render the Terms and Conditions Table with Header
    doc.autoTable({
      startY: doc.autoTable.previous.finalY + 10, // Adjust the position below the title
      head: termsHeader,
      body: termsConditions,
      theme: 'grid',
      headStyles: { fillColor: [237, 243, 253] },
      styles: {
        font: 'helvetica',
        fontSize: 10,
        lineColor: '#99bae6',
        lineWidth: 0.2,
        halign: 'left',
      },
      tableWidth: 'auto',
    })

    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'bold')
    doc.setFontSize(8)

    const gapBetweenTable = 9
    const startYForTable = doc.autoTable.previous.finalY + gapBetweenTable

    const PreparedBy = 'Prepared By'
    // const PostedBy = 'Posted By'
    const ApprovedBy = 'Approved By'

    const PreparedByValue = pdfData.created_by_id ? pdfData.created_by.name : ''
    // const PostedByValue = pdfData.sale_order_details.created_by_id
    // ? pdfData.sale_order_details.created_by.name
    // : ''
    const ApprovedByValue = pdfData.approved_by_id ? pdfData.approved_by.name : ''

    // Coordinates for PreparedBy
    const infoX = 16
    const infoY = startYForTable + 9

    // Coordinates for ApprovedBy
    const rightInfoX = 145
    const rightInfoY = startYForTable + 9

    // // Coordinates for PostedBy
    // const centerInfoX = 80
    // const centerInfoY = startYForTable + 9

    const centerText = (text, x, width) => {
      const textWidth =
        (doc.getStringUnitWidth(text) * doc.internal.getFontSize()) / doc.internal.scaleFactor
      const adjustedX = x + (width - textWidth) / 2
      return adjustedX
    }

    doc.setFontSize(9)

    // Display PreparedByValue above the line
    const lineYAbovePreparedBy = infoY - 4
    doc.setTextColor('#0501ff')
    doc.text(PreparedByValue, centerText(PreparedByValue, infoX, 50), lineYAbovePreparedBy)

    // Draw a horizontal line above PreparedBy details
    const lineYAbovePreparedByDetails = infoY - 3
    doc.setLineWidth(0.4)
    doc.line(infoX - 0, lineYAbovePreparedByDetails, infoX + 50, lineYAbovePreparedByDetails)

    doc.setTextColor('#000000')
    doc.text(PreparedBy, centerText(PreparedBy, infoX, 50), infoY)

    // Display ApprovedByValue above the line
    const lineYAboveRightInfo = rightInfoY - 4
    doc.setTextColor('#0501ff')
    doc.text(ApprovedByValue, centerText(ApprovedByValue, rightInfoX, 50), lineYAboveRightInfo)

    // Draw a horizontal line above right side details
    const lineYAboveRightInfoDetails = rightInfoY - 3
    doc.setLineWidth(0.4)
    doc.line(
      rightInfoX - 0,
      lineYAboveRightInfoDetails,
      rightInfoX + 50,
      lineYAboveRightInfoDetails,
    )

    doc.setTextColor('#000000')
    doc.text(ApprovedBy, centerText(ApprovedBy, rightInfoX, 50), rightInfoY)

    const gapBetweenNameTime = 12.9
    const startYForDateTime = doc.autoTable.previous.finalY + gapBetweenNameTime

    const CreatedAtValue = wtGetDateTimeFormat(pdfData.created_at ? pdfData.created_at : '')
    // const PostedAtValue = wtGetDateTimeFormat(pdfData.posted_at ? pdfData.posted_at : '')
    const ApprovedAtValue = wtGetDateTimeFormat(pdfData.approved_at ? pdfData.approved_at : '')

    // Coordinates for CreatedAt
    const infoX1 = 16
    const infoY1 = startYForDateTime + 12.9

    // Coordinates for ApprovedAt
    const rightInfoX1 = 145
    const rightInfoY1 = startYForDateTime + 12.9

    const centerText1 = (text, x, width) => {
      const textWidth =
        (doc.getStringUnitWidth(text) * doc.internal.getFontSize()) / doc.internal.scaleFactor
      const adjustedX = x + (width - textWidth) / 2
      return adjustedX
    }

    // Display CreatedAtValue above the line
    const lineYAboveCreatedAt = infoY1 - 4
    doc.setTextColor('#0501ff')
    doc.text(CreatedAtValue, centerText1(CreatedAtValue, infoX1, 50), lineYAboveCreatedAt)

    // Display ApprovedAtValue above the line
    const lineYAboveRightInfo1 = rightInfoY1 - 4
    doc.setTextColor('#0501ff')
    doc.text(ApprovedAtValue, centerText1(ApprovedAtValue, rightInfoX1, 50), lineYAboveRightInfo1)

    const gapAfterThis = 10
    const startYForgapAfterThis = doc.autoTable.previous.finalY + gapAfterThis

    doc.setFontSize(8)
    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'normal')
    const printText = 'This is a system-generated invoice hence does not require a signature.'

    const textWidth =
      (doc.getStringUnitWidth(printText) * doc.internal.getFontSize()) / doc.internal.scaleFactor

    const startXForPrintText = (pageWidth - textWidth) / 2
    const startYForPrintText = startYForgapAfterThis + 30
    // Display the text
    doc.text(printText, startXForPrintText, startYForPrintText - 8)
    // Draw a line below the text
    const lineY = startYForPrintText + 0.5
    doc.setLineWidth(0.2)
    doc.setDrawColor(0)
    doc.line(startXForPrintText, lineY - 8, startXForPrintText + textWidth, lineY - 8)

    const gapAfterText = 20
    const startYForgapAfterText = doc.autoTable.previous.finalY + gapAfterText

    doc.setFontSize(8)
    doc.setTextColor('#000000')
    doc.setFont('Helvetica', 'normal')
    const printReport = 'This invoice is printed through ERP at '
    const currentTime = moment().format('YYYY-MM-DD HH:mm:ss')

    const textWidth1 =
      (doc.getStringUnitWidth(printReport) * doc.internal.getFontSize()) / doc.internal.scaleFactor
    const textWidth2 =
      (doc.getStringUnitWidth(currentTime) * doc.internal.getFontSize()) / doc.internal.scaleFactor
    const totalWidth = textWidth1 + textWidth2

    const startXForPrintReport = (pageWidth - totalWidth) / 2
    const startYForPrintReport = startYForgapAfterText + 30

    doc.text(printReport, startXForPrintReport, startYForPrintReport - 8)
    doc.setFont('Helvetica', 'bold')
    doc.setTextColor('#0202f7')
    doc.text(currentTime, startXForPrintReport + textWidth1, startYForPrintReport - 8)

    ////// IR Code
    if (pdfData.internal_requisition) {
      doc.addPage()

      addLogoToAllPages()

      doc.setTextColor('#0501ff')
      doc.setFont('Helvetica', 'bold')
      doc.setFontSize(16)
      doc.text(`Internal Requisition`, pageWidth - 20, 22, { align: 'right' })
      doc.setFont('Helvetica', 'normal')
      doc.setTextColor('#000000')
      doc.setFontSize(8)
      doc.setFont('Helvetica', 'bold')
      doc.text(`Date Created :`, 16, 45)
      doc.setFont('Helvetica', 'normal')
      doc.setTextColor('#0501ff')
      doc.text(
        wtGetDateTimeFormat(
          pdfData.internal_requisition ? pdfData.internal_requisition.created_at : '',
        ),
        37,
        45,
      )

      // Department
      doc.setTextColor('#000000')
      doc.setFont('Helvetica', 'bold')
      doc.text(`Department :`, 16, 50)
      doc.setFont('Helvetica', 'normal')
      doc.setTextColor('#0501ff')
      doc.text(pdfData.internal_requisition.department?.name || '', 37, 50)

      // IR Number (on right side)
      doc.setFontSize(10)
      doc.setTextColor('#000000')
      doc.setFont('Helvetica', 'bold')
      doc.text(`IR Number :`, 125, 40) // Adjusted X position to 130 for alignment
      // doc.setFont('Helvetica', 'normal')
      doc.setTextColor('#0501ff')
      doc.text(pdfData.internal_requisition.code || '', 146, 40)
      doc.setFontSize(8)

      doc.setTextColor('#000000')
      doc.setFont('Helvetica', 'bold')
      doc.text(`Project Name :`, 125, 45)
      doc.setFont('Helvetica', 'normal')
      doc.setTextColor('#0501ff')
      doc.text(pdfData.project.name || '', 146, 45)

      doc.setTextColor('#000000')
      doc.setFont('Helvetica', 'bold')
      doc.text(`Created By :`, 125, 50)
      doc.setFont('Helvetica', 'normal')
      doc.setTextColor('#0501ff')
      doc.text(pdfData.internal_requisition.created_by.name || '', 146, 50)

      doc.autoTable({
        startY: 60,
        head: [
          [
            {
              content: 'IR Detail',
              colSpan: 6,
              styles: {
                halign: 'center',
                fillColor: [237, 243, 253], // Background color for actual header
                textColor: [0, 0, 0],
                fontStyle: 'bold',
              },
            },
          ],
          ['#', 'Item Name', 'Unit', 'Qty', 'Required Date', 'Remarks'],
        ],
        body: pdfData.internal_requisition_details.map((irDetail, index) => [
          index + 1,
          irDetail.item?.name || '',
          irDetail.item_unit?.name || '',
          irDetail.quantity || '',
          irDetail.required_date || '',
          irDetail.remarks || '',
        ]),
        theme: 'grid',
        headStyles: {
          fillColor: [237, 243, 253], // Background color for actual header
          fontStyle: 'bold',
          textColor: [0, 0, 0],
        },
        styles: {
          font: 'helvetica',
          fontSize: 10,
          lineColor: '#99bae6',
          lineWidth: 0.2,
          halign: 'left',
        },
        tableWidth: 'auto',
      })
      const finalY = doc.lastAutoTable.finalY + 15

      // === LEFT SIGNATURE (Prepared By) ===
      const leftLineStartX = 16
      const leftLineEndX = 80
      const leftLineY = finalY + 2
      const leftLineCenterX = (leftLineStartX + leftLineEndX) / 2

      doc.setFont('Helvetica', 'bold')
      doc.setTextColor('#0501ff')
      doc.text(pdfData.internal_requisition.created_by.name || '', leftLineCenterX, finalY, {
        align: 'center',
      })
      doc.setTextColor('#000000')
      doc.line(leftLineStartX, leftLineY, leftLineEndX, leftLineY)
      doc.setFont('Helvetica', 'normal')
      doc.text('Prepared By', leftLineCenterX, finalY + 10, { align: 'center' })

      // === RIGHT SIGNATURE (Approved By) ===
      const rightLineStartX = 116
      const rightLineEndX = 190
      const rightLineY = finalY + 2
      const rightLineCenterX = (rightLineStartX + rightLineEndX) / 2

      doc.setFont('Helvetica', 'bold')
      doc.setTextColor('#0501ff')
      doc.text(pdfData.internal_requisition.approved_by.name || '', rightLineCenterX, finalY, {
        align: 'center',
      })
      doc.setTextColor('#000000')
      doc.line(rightLineStartX, rightLineY, rightLineEndX, rightLineY)
      doc.setFont('Helvetica', 'normal')
      doc.text('Approved By', rightLineCenterX, finalY + 10, { align: 'center' })
    }
    const addFooter = (doc) => {
      const pageCount = doc.internal.getNumberOfPages()
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i)
        doc.setTextColor('black')
        doc.setFontSize(9)

        const lineHeight = 286
        const lineWidth = 182
        const lineX = 14
        const lineY = lineHeight
        doc.line(lineX, lineY, lineX + lineWidth, lineY)
        doc.text(`Page ${i} / ${pageCount}`, 190, 290, { align: 'right' })
      }
    }
    addFooter(doc)

    const pdfBlob = doc.output('blob')
    const pdfUrl = URL.createObjectURL(pdfBlob)
    window.open(pdfUrl, '_blank')
  }

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  //handling pagination and sorting
  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'purchase_order',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        project: filterProjectName,
        party_id: filterCustomerId,
        code: filterCode,
        status: filterStatus,
        branch_id: filterBranchId,
        total_item_amount: filtertotalItemAmount,
        total_discount: filtertotalDiscount,
        total_tax: filtertotalTax,
        grand_total: filterGrandTotal,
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

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    if (key === 'project_id') {
      setFilterProjectId(val.value)
      setFilterProjectName(val.label)
    }
    if (key === 'customer_id') {
      setFilterCustomerId(val.value)
      setFilterCustomerName(val.label)
    }

    if (key === 'status') {
      setFilterStatus(val)
    }
  }

  const handleStatus = (status, id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'purchase_order/status/' + id,
        {
          _action: 'status',
          status: status,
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
  }

  const handleShowGrn = (val) => {
    navigate('/goods_recevied_note#add:1', {
      state: {
        selectedBranchId: val.branch.id,
        selectedBranch: val.branch.name,
        selectedPurchaseOrderId: val.id,
        selectedPurchaseOrder: val.code,
      },
    })
  }

  // data Table columns
  const columns = [
    {
      key: 'code',
      title: () => {
        return (
          <div>
            PO#
            {filterCode && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCode}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'code',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('code', filterCode, setFilterCode, getData),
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
      render: (text, record) => record.branch.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'branch_id',
        branches,
        changeValues,
        'Select Company Branch',
        getData,
      ),
    },

    {
      key: 'party',
      title: () => {
        return (
          <div>
            Customer
            {filterCustomerName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCustomerName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'party',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.party.name,
      ...getDropdownSearchProps('customer_id', customers, changeValues, 'Select Customer', getData),
    },

    {
      key: 'project',
      title: () => {
        return (
          <div>
            Project
            {filterProjectName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterProjectName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'project',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.project.name,
      ...getColumnSearchProps('project', filterProjectName, setFilterProjectName, getData),
    },

    {
      key: 'total_item_amount',
      title: () => {
        return (
          <div>
            Total Price
            {filtertotalItemAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filtertotalItemAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_item_amount',
      render: (total_item_amount) =>
        wtFormatRoundedValue(total_item_amount, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3),
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps(
        'total_item_amount',
        filtertotalItemAmount,
        setFiltertotalItemAmount,
        getData,
      ),
    },

    {
      key: 'total_discount',
      title: () => {
        return (
          <div>
            Total Discount
            {filtertotalDiscount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filtertotalDiscount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_discount',
      render: (total_discount) =>
        wtFormatRoundedValue(total_discount, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3),
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps(
        'total_discount',
        filtertotalDiscount,
        setFiltertotalDiscount,
        getData,
      ),
    },
    {
      key: 'total_tax',
      title: () => {
        return (
          <div>
            Total Tax
            {filtertotalTax && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filtertotalTax}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_tax',
      render: (total_tax) => wtFormatRoundedValue(total_tax, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3),
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps('total_tax', filtertotalTax, setFiltertotalTax, getData),
    },

    {
      key: 'grand_total',
      title: () => {
        return (
          <div>
            Grand Total
            {filterGrandTotal && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterGrandTotal}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'grand_total',
      render: (grand_total) => (
        <span style={{ color: 'blue' }}>
          {wtFormatRoundedValue(grand_total, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}
        </span>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps('grand_total', filterGrandTotal, setFilterGrandTotal, getData),
    },

    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
            {filterStatus.length > 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "{filterStatus.map((item) => PURCHASE_ORDER_STATUS_NAME[item] + ',')}"
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (status) => PURCHASE_ORDER_STATUS_NAME[status],
      ...getCheckboxFilterProps(
        'status',
        PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS,
        filterStatus,
        changeValues,
        getData,
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Purchase Order') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ view: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Purchase Order') && (
              <CButton
                color="primary"
                shape="rounded-pill"
                className="text-white btn-sm"
                onClick={() =>
                  Base.setHashAction({ edit: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Purchase Order') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('purchase_order', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {record.status === PURCHASE_ORDER_STATUS_APPROVED &&
              Base.hasRights('Cancel Purchase Order') && (
                <CButton
                  color="danger"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  onClick={() => handleStatus(PURCHASE_ORDER_STATUS_CANCELLED, record.id)}
                  title="Cancel Purchase Order"
                >
                  <CIcon icon={cilX} />
                </CButton>
              )}
            {record.status === PURCHASE_ORDER_STATUS_JUST_PLACED &&
              Base.hasRights('Approve Purchase Order') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  title="Approve Order"
                  onClick={() => handleStatus(PURCHASE_ORDER_STATUS_APPROVED, record.id)}
                >
                  <CIcon icon={cilCheck} />
                </CButton>
              )}

            {record.status === PURCHASE_ORDER_STATUS_APPROVED && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="info"
                onClick={() => handleShowGrn(record)}
              >
                <CIcon icon={cilArrowThickRight} />
              </CButton>
            )}

            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="danger"
              onClick={() => getPdfData(record.id)}
            >
              <CIcon icon={cilFile} />
            </CButton>
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData(
      'branches,projects,customers,internal_requisition',
      {},
      [setBranches, setProjects, setCustomers, setInternalRequisition],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          customers={customers}
          reloadCustomers={() => Base.dropdownData('customers', {}, [setCustomers], 1)}
          InternalRequisition={InternalRequisition}
          reloadInternalRequisition={() =>
            Base.dropdownData('internal_requisition', {}, [setInternalRequisition], 1)
          }
          handleStatus={handleStatus}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          customers={customers}
          reloadCustomers={() => Base.dropdownData('customers', {}, [setCustomers], 1)}
          InternalRequisition={InternalRequisition}
          reloadInternalRequisition={() =>
            Base.dropdownData('internal_requisition', {}, [setInternalRequisition], 1)
          }
          handleStatus={handleStatus}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          viewOnly={viewId}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          customers={customers}
          reloadCustomers={() => Base.dropdownData('customers', {}, [setCustomers], 1)}
          InternalRequisition={InternalRequisition}
          reloadInternalRequisition={() =>
            Base.dropdownData('internal_requisition', {}, [setInternalRequisition], 1)
          }
          handleStatus={handleStatus}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Purchase Orders</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Purchase Order') && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() =>
                          Base.setHashAction({ add: 1 }, (value) =>
                            setParams((prev) => ({ ...prev, ...value })),
                          )
                        }
                      >
                        Add New
                      </CButton>
                    )}
                  </CCol>
                </CRow>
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
      )}
    </>
  )
}
