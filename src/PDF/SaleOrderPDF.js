import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import numberToWords from 'number-to-words'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'

const SaleOrderPDF = (pdfData) => {
  const doc = new jsPDF()
  const logo = 'assets/wil-icon.png'
  let yPosition = 69.5

  const pageWidth = doc.internal.pageSize.width

  const addLogoToAllPages = () => {
    const pageCount = doc.internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setTextColor('#3c4b64')
      doc.setFont('Helvetica', 'bold')

      const pageWidth = doc.internal.pageSize.width
      doc.setTextColor('#3c4b64')
      doc.setFont('Helvetica', 'bold') //Header middle branch logo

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
      doc.setFontSize(14)
      doc.text(`Sales Order`, pageWidth - 12, 10, { align: 'right' })
    }
  }

  addLogoToAllPages()

  //////left side///////
  doc.setFontSize(10)
  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')

  doc.text('Project:', pageWidth - 195, 45, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.project.name ? pdfData.project.name : '-'}`, pageWidth - 180, 45, {
    align: 'left',
  })

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('Customer PO Date:', pageWidth - 195, 50)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.customer_po_date ? pdfData.customer_po_date : '-'}`, pageWidth - 160, 50)

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('SOD Date:', pageWidth - 195, 55)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.sod_date ? pdfData.sod_date : ''}`, pageWidth - 175, 55)

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('Expected Delivery Date:', pageWidth - 195, 60)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(
    `${pdfData.expected_delivery_date ? pdfData.expected_delivery_date : ''}`,
    pageWidth - 152,
    60,
  )

  /////right side//////
  doc.setFontSize(10)
  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('Branch:', pageWidth - 90, 45)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.branch.name ? pdfData.branch.name : ''}`, pageWidth - 74, 45)

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('Creation Date:', pageWidth - 90, 50)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(
    `${pdfData.created_at ? wtGetDateTimeFormat(pdfData.created_at) : ''}`,
    pageWidth - 63,
    50,
  )

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('Customer PO No:', pageWidth - 90, 55)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.customer_po_no ? pdfData.customer_po_no : '-'}`, pageWidth - 58, 55)

  /////////////////////////////////////////////
  doc.setFontSize(10)
  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')

  doc.text('Order No:', 15, 40, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.code ? pdfData.code : ''}`, 33, 40, {
    align: 'left',
  })

  doc.setFontSize(13)
  doc.setTextColor('#0202f7')
  doc.setFont('Helvetica', 'bold')
  doc.text('Customer Details:', pageWidth - 195, 67)
  const textWidth = 39
  doc.setLineWidth(0.2)
  doc.line(pageWidth - 195, 68, pageWidth - 195 + textWidth, 68)

  doc.setFontSize(10)
  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')

  doc.text('Name:', pageWidth - 195, 74.5, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.party.name ? pdfData.party.name : '-'}`, pageWidth - 183, 74.5, {
    align: 'left',
  })

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('NTN / CNIC:', pageWidth - 195, 80)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.party.ntn ? pdfData.party.ntn : pdfData.party.cnic}`, pageWidth - 172, 80)

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('Contact Person:', pageWidth - 195, 85)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.contact_person ? pdfData.contact_person : '-'}`, pageWidth - 165, 85)

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('Phone:', pageWidth - 195, 90)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.party.phone_1 ? pdfData.party.phone_1 : '-'}`, pageWidth - 180, 90)

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.text('Billing Address:', pageWidth - 195, 95.5)
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(
    `${pdfData.party.billing_address ? pdfData.party.billing_address : '-'}`,
    pageWidth - 165,
    95.5,
  )

  const Table1 = [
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
    [
      {
        content: '',
      },
    ],
  ]

  doc.autoTable({
    startY: yPosition,
    margin: { top: 20 },
    body: Table1, // Body rows for second table
    theme: 'plain',
    tableLineColor: '#000000',
    tableLineWidth: 0.2,
    tableWidth: 'auto', // Set table width automatically
    styles: {
      lineColor: '#ffffff',
      lineWidth: 0.2,
      halign: 'center',
      font: 'helvetica',
      cellPadding: { top: 0.8, right: 0.8, bottom: 0.8, left: 0.8 },
    },
    didDrawPage: function (data) { },
  })

  const Table2 = [
    [
      {
        content: 'Sr#',
        styles: { fontStyle: 'bold', halign: 'center', width: 10 },
      },
      {
        content: 'Item Name',
        styles: { fontStyle: 'bold', halign: 'center', width: 200 },
      },
      // { content: 'Model', styles: { fontStyle: 'bold', halign: 'center' } },
      // { content: 'Unit', styles: { fontStyle: 'bold', halign: 'center' } },
      {
        content: 'Item Brand',
        styles: { fontStyle: 'bold', halign: 'center', width: 100 },
      },
      {
        content: 'Qty',
        styles: { fontStyle: 'bold', halign: 'center', width: 50 },
      },
      {
        content: 'Unit\nPrice',
        styles: { fontStyle: 'bold', halign: 'center', width: 50 },
      },
      {
        content: 'Total\nPrice',
        styles: { fontStyle: 'bold', halign: 'center', width: 50 },
      },
      {
        content: 'Discount\nAmount',
        styles: { fontStyle: 'bold', halign: 'center', width: 50 },
      },
      {
        content: 'Tax\nAmount',
        styles: { fontStyle: 'bold', halign: 'center', width: 50 },
      },
      {
        content: 'Net\nTotal',
        styles: { fontStyle: 'bold', halign: 'center', width: 50 },
      },
    ],
  ]

  const gapBetweenTable23 = 3
  const startYForTable23 = doc.autoTable.previous.finalY + gapBetweenTable23

  const SaleOrderDetails = () => {
    let sale_order_details = []

    if (pdfData.sale_order_details.length) {
      pdfData.sale_order_details.forEach((data, index) => {
        sale_order_details.push([
          index + 1,
          data.item.name,
          // data.item.model,
          // data.item_unit.name,
          data.item_brand.name,
          wtFormatRoundedValue(data.quantity, ""),
          wtFormatRoundedValue(data.unit_price, ""),
          wtFormatRoundedValue(data.total_price, ""),
          wtFormatRoundedValue(data.discount_amount, ""),
          wtFormatRoundedValue(data.tax_amount, ""),
          wtFormatRoundedValue(data.net_total, ""),
        ])
      })
    }

    return sale_order_details
  }

  let totalUnitPrice = 0
  let totalQuantity = 0
  let totalItems = 0
  let totalDiscount = 0
  let totalTax = 0
  let grandTotal = 0

  if (pdfData && pdfData.sale_order_details && pdfData.sale_order_details.length) {
    pdfData.sale_order_details.forEach((item) => {
      totalItems += parseFloat(item.total_price) || 0
      totalDiscount += parseFloat(item.discount_amount) || 0
      totalTax += parseFloat(item.tax_amount) || 0
      grandTotal += parseFloat(item.net_total) || 0
      totalQuantity += parseFloat(item.quantity) || 0
      totalUnitPrice += parseFloat(item.unit_price) || 0
    })
  }

  const grandTotalInWords = numberToWords.toWords(grandTotal)

  doc.autoTable({
    startY: startYForTable23,
    margin: { top: 20 },
    head: Table2.slice(0, 1), // Header rows for second table
    body: SaleOrderDetails(), // Body rows for second table
    foot: [
      [
        {
          content: 'Total',
          colSpan: 3,
          styles: { halign: 'center', textColor: 'black', fontStyle: 'bold' },
        },
        {
          content: wtFormatRoundedValue(totalQuantity, '')
            ? `${wtFormatRoundedValue(totalQuantity, '')}`
            : '',
          styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
        },
        {
          content: wtFormatRoundedValue(totalUnitPrice, '')
            ? `${wtFormatRoundedValue(totalUnitPrice, '')}`
            : '',
          styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
        },
        {
          content: wtFormatRoundedValue(totalItems, '')
            ? `${wtFormatRoundedValue(totalItems, '')}`
            : '',
          styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
        },
        {
          content: wtFormatRoundedValue(totalDiscount, '')
            ? `${wtFormatRoundedValue(totalDiscount, '')}`
            : '',
          styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
        },
        {
          content: wtFormatRoundedValue(totalTax, '')
            ? `${wtFormatRoundedValue(totalTax, '')}`
            : '',
          styles: { textColor: 'blue', fontStyle: 'bold', halign: 'center' },
        },
        {
          content: wtFormatRoundedValue(grandTotal, '')
            ? `${wtFormatRoundedValue(grandTotal, '')}`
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
          content : `${grandTotalInWords.charAt(0).toUpperCase()}${grandTotalInWords.slice(1)} Rupees only.`,
          colSpan: 9,
          styles: { halign: 'left', textColor: 'blue', fontStyle: 'normal' },
        },
      ],
    ],
    theme: 'plain',
    tableLineColor: '#3c4b64',
    tableLineWidth: 0.2,
    tableWidth: 'auto', // Set table width automatically
    headStyles: { fillColor: [217, 218, 219] },
    styles: {
      lineColor: '#3c4b64',
      lineWidth: 0.2,
      // halign: 'center',
      font: 'helvetica',
    },
  })

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'bold')
  doc.setFontSize(10)

  const gapBetweenTable = 9
  const startYForTable = doc.autoTable.previous.finalY + gapBetweenTable

  const PreparedBy = 'Prepared By'
  // const PostedBy = 'Posted By'
  const ApprovedBy = 'Approved By'

  const PreparedByValue = pdfData.created_by_id ? pdfData.created_by.name : ''
  // const PostedByValue = pdfData.created_by_id
  // ? pdfData.created_by.name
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
  doc.line(rightInfoX - 0, lineYAboveRightInfoDetails, rightInfoX + 50, lineYAboveRightInfoDetails)

  doc.setTextColor('#000000')
  doc.text(ApprovedBy, centerText(ApprovedBy, rightInfoX, 50), rightInfoY)

  // Display PostedByValue above the line
  // const lineYAboveCenterInfo = centerInfoY - 4
  // doc.setTextColor('#0501ff')
  // doc.text(PostedByValue, centerText(PostedByValue, centerInfoX, 50), lineYAboveCenterInfo)

  // // Draw a horizontal line above center side details
  // const lineYAboveCenterInfoDetails = centerInfoY - 3
  // doc.setLineWidth(0.4)
  // doc.line(
  //   centerInfoX - 0,
  //   lineYAboveCenterInfoDetails,
  //   centerInfoX + 50,
  //   lineYAboveCenterInfoDetails,
  // )

  // doc.setTextColor('#000000')
  // doc.text(PostedBy, centerText(PostedBy, centerInfoX, 50), centerInfoY)

  ////////DATE TIME////////////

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

  // Coordinates for PostedAt
  const centerInfoX1 = 80
  const centerInfoY1 = startYForDateTime + 12.9

  const centerText1 = (text, x, width) => {
    const textWidth =
      (doc.getStringUnitWidth(text) * doc.internal.getFontSize()) / doc.internal.scaleFactor
    const adjustedX = x + (width - textWidth) / 2
    return adjustedX
  }

  doc.setFontSize(9)

  // Display CreatedAtValue above the line
  const lineYAboveCreatedAt = infoY1 - 4
  doc.setTextColor('#0501ff')
  doc.text(CreatedAtValue, centerText1(CreatedAtValue, infoX1, 50), lineYAboveCreatedAt)

  // Display ApprovedAtValue above the line
  const lineYAboveRightInfo1 = rightInfoY1 - 4
  doc.setTextColor('#0501ff')
  doc.text(ApprovedAtValue, centerText1(ApprovedAtValue, rightInfoX1, 50), lineYAboveRightInfo1)

  // Display PostedAtValue above the line
  // const lineYAboveCenterInfo1 = centerInfoY1 - 4
  // doc.setTextColor('#0501ff')
  // doc.text(PostedAtValue, centerText1(PostedAtValue, centerInfoX1, 50), lineYAboveCenterInfo1)

  const gapAfterText = 10
  const startYForgapAfterText = doc.autoTable.previous.finalY + gapAfterText

  doc.setFontSize(10)
  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'normal')
  const printReport = 'This SOD is printed through ERP at '
  const currentTime = moment().format('YYYY-MM-DD HH:mm:ss')

  const textWidth1 =
    (doc.getStringUnitWidth(printReport) * doc.internal.getFontSize()) / doc.internal.scaleFactor
  const textWidth2 =
    (doc.getStringUnitWidth(currentTime) * doc.internal.getFontSize()) / doc.internal.scaleFactor
  const totalWidth = textWidth1 + textWidth2

  const startXForPrintReport = (pageWidth - totalWidth) / 2
  const startYForPrintReport = startYForgapAfterText + 30

  doc.text(printReport, startXForPrintReport, startYForPrintReport)
  doc.setFont('Helvetica', 'bold')
  doc.setTextColor('#0202f7')
  doc.text(currentTime, startXForPrintReport + textWidth1, startYForPrintReport)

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

  doc.save(`${pdfData.code}.pdf`)
}

export default SaleOrderPDF
