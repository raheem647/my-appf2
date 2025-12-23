import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import numberToWords from 'number-to-words'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'

const InternalRequisitionPDF = (pdfData) => {
  console.log(pdfData)
  const doc = new jsPDF()
  // const logo = 'assets/logo.png'
   const logo = pdfData ? pdfData.company.logo : ''
  let logoPath = process.env.PUBLIC_URL + `/assets/${logo}`
  if (logo === '') {
    logoPath = ''
  }
  let yPosition = 66.5

  const pageWidth = doc.internal.pageSize.width
  const addLogoToAllPages = () => {
    const pageCount = doc.internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setTextColor('#3c4b64')
      doc.setFont('Helvetica', 'bold')

      const pageWidth = doc.internal.pageSize.width
      doc.setTextColor('black')
      doc.setFont('Helvetica', 'bold') //Header middle branch logo

      doc.addImage(logoPath, 'PNG', pageWidth - 200, 4, 50, 30)
      // doc.line(pageWidth - 173, 7, pageWidth - 173, 27) // Adjust the coordinates as needed


      doc.setFontSize(16)
      doc.text(`Internal Requisition`, pageWidth - 12, 14, { align: 'right' })
    }
  }
  addLogoToAllPages()

  doc.setFont('Helvetica', 'bold')
  doc.setFontSize(14)

  doc.text('IR Number :', 120, 37, { align: 'left' })
  doc.setFont('Helvetica', 'bold')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.code ? pdfData.code : ''}`, 150, 37, {align: 'left',})

  const creationDate = pdfData.created_at ? moment(pdfData.created_at).format('DD MMMM YYYY') : '';
  doc.setFont('Helvetica', 'normal')
  doc.setFontSize(11)

  doc.setTextColor('#black')
  doc.text('Created Date :', 15, 47, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(creationDate, 41, 47, { align: 'left' });

  doc.setTextColor('#black')
  doc.text('Created By :', 120, 47, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.created_by.name ? pdfData.created_by.name : ''}`, 143, 47, {align: 'left'})

  doc.setTextColor('#black')
  doc.text('Department Name :', 15, 53, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.department.name ? pdfData.department.name : ''}`, 50, 53, {align: 'left',})

  doc.setTextColor('#black')
  doc.text('Branch Name :', 120, 53, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.branch.name ? pdfData.branch.name : ''}`, 147, 53, {align: 'left',})

  doc.setFontSize(14)
  doc.setFont('Helvetica', 'bold')
  doc.text('IR Details.', 15, 64, { align: 'left' })

  doc.setFontSize(11)

  /////////////// Table Start From Here //////////////////////

  const Table1 = [
    [
      {
        content: 'Sr#',
        styles: { fontStyle: 'bold', halign: 'center', width: 10 },
      },
      {
        content: 'Item Name',
        styles: { fontStyle: 'bold', halign: 'center', width: 200 },
      },
      {
        content: 'Unit',
        styles: { fontStyle: 'bold', halign: 'center', width: 100 },
      },
      {
        content: 'Qty',
        styles: { fontStyle: 'bold', halign: 'center', width: 50 },
      },
      {
        content: 'Required Date',
        styles: { fontStyle: 'bold', halign: 'center', width: 50 },
      },
      {
        content: 'Remarks',
        styles: { fontStyle: 'bold', halign: 'center', width: 50 },
      },
    ],
  ]

  const InternalRequisitionDetails = () => {
    let internal_requisition_details = []

    if (pdfData.internal_requisition_details.length) {
      pdfData.internal_requisition_details.forEach((data, index) => {
        internal_requisition_details.push([
          index + 1,
          data.item.name,
          data.item_unit.name,
          wtFormatRoundedValue(data.quantity, ""),
          data.required_date,
          data.remarks,
        ])
      })
    }

    return internal_requisition_details
  }

  let finalY = yPosition;

  doc.autoTable({
    startY: yPosition,
    margin: { top: 20 },
    head: Table1, // Header rows for second table
    body: InternalRequisitionDetails(), // Body rows for second table
    theme: 'plain',
    tableLineColor: '#3c4b64',
    tableLineWidth: 0.2,
    tableWidth: 'auto', // Set table width automatically
    headStyles: { fillColor: [217, 218, 219] },
    styles: {
      lineColor: '#3c4b64',
      lineWidth: 0.2,
      font: 'helvetica',
    },
    didDrawPage: function (data) {
      finalY = data.cursor.y; // Update finalY to the end of the table
    }
  });

  const lineWidth = 60; // Width of each line
  const gapWidth = 20; // Gap between the lines
  const totalWidth = lineWidth * 2 + gapWidth; // Total width of both lines and the gap
  const startX = (pageWidth - totalWidth) / 2; // Starting x position to center the lines and gap

  // Draw the first line
  doc.line(startX, finalY + 20, startX + lineWidth, finalY + 20);

  // Draw the second line
  const secondLineX = startX + lineWidth + gapWidth; // Starting x position for the second line
  doc.line(secondLineX, finalY + 20, secondLineX + lineWidth, finalY + 20);

  const preparedByText = 'Prepared By';
  const approvedByText = 'Approved By';
  const preparedByName = `${pdfData.created_by_id ? pdfData.created_by.name : ''}`;
  const approvedByName =  `${pdfData.approved_by_id ? pdfData.approved_by.name : ''}`;

  const textWidthPrepared = doc.getTextWidth(preparedByText);
  const textWidthApproved = doc.getTextWidth(approvedByText);
  const nameWidthPrepared = doc.getTextWidth(preparedByName);
  const nameWidthApproved = doc.getTextWidth(approvedByName);

  // Calculate positions to center the text above the lines
  const preparedByX = startX + (lineWidth - textWidthPrepared) / 2;
  const approvedByX = secondLineX + (lineWidth - textWidthApproved) / 2;
  const nameXPrepared = startX + (lineWidth - nameWidthPrepared) / 2;
  const nameXApproved = secondLineX + (lineWidth - nameWidthApproved) / 2;

  doc.setTextColor('#000000');
  doc.text(preparedByText, preparedByX, finalY + 25);
  doc.text(approvedByText, approvedByX, finalY + 25);

  doc.setTextColor('#0202f7');
  doc.text(preparedByName, nameXPrepared, finalY + 18); // Adjust the y-position as needed
  doc.text(approvedByName, nameXApproved, finalY + 18); // Adjust the y-position as needed


  const gapAfterText = 10
  const startYForgapAfterText = doc.autoTable.previous.finalY + gapAfterText

  doc.setFontSize(10)
  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'normal')
  const printReport = 'This IR is printed through ERP at  '
  const currentTime = moment().format('YYYY-MM-DD HH:mm:ss')

  const textWidth1 =
    (doc.getStringUnitWidth(printReport) * doc.internal.getFontSize()) / doc.internal.scaleFactor
  const textWidth2 =
    (doc.getStringUnitWidth(currentTime) * doc.internal.getFontSize()) / doc.internal.scaleFactor
  const totalWidtht = textWidth1 + textWidth2

  const startXForPrintReport = (pageWidth - totalWidtht) / 2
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
  const pdfBlob = doc.output('blob');
  const pdfUrl = URL.createObjectURL(pdfBlob);
  window.open(pdfUrl, '_blank');
}

export default InternalRequisitionPDF;
