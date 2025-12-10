import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'

const InventoryTransferRequestPDF = (pdfData) => {
  const doc = new jsPDF()
  const logo = 'assets/logo.png'
  let yPosition = 66.5
  const pageWidth = doc.internal.pageSize.width

  const addLogoToAllPages = () => {
    const pageCount = doc.internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setFont('Helvetica', 'bold')
      doc.addImage(logo, 'PNG', pageWidth - 200, 4, 50, 30)
      doc.setFontSize(16)
      doc.text(`Inventory Transfer Request`, pageWidth - 12, 14, { align: 'right' })
    }
  }
  addLogoToAllPages()

  doc.setFont('Helvetica', 'bold')
  doc.setFontSize(14)
  doc.text('ITR Number :', 120, 37, { align: 'left' })
  doc.setTextColor('#0202f7')
  doc.text(`${pdfData.id || ''}`, 155, 37, { align: 'left' })

  const creationDate = pdfData.created_at ? moment(pdfData.created_at).format('DD MMMM YYYY') : ''
  doc.setFont('Helvetica', 'normal')
  doc.setFontSize(11)
  doc.setTextColor('#000000')
  doc.text('Created Date :', 15, 47)
  doc.setTextColor('#0202f7')
  doc.text(creationDate, 41, 47)

  doc.setTextColor('#000000')
  doc.text('Created By :', 120, 47)
  doc.setTextColor('#0202f7')
  doc.text(pdfData.created_by?.name || '', 143, 47)

  doc.setTextColor('#000000')
  doc.text('Department Name :', 15, 53)
  doc.setTextColor('#0202f7')
  doc.text(pdfData.department?.name || '', 50, 53)

  doc.setTextColor('#000000')
  doc.text('Branch Name :', 120, 53)
  doc.setTextColor('#0202f7')
  doc.text(pdfData.branch?.name || '', 147, 53)


  doc.setTextColor('#000000')
  doc.text('Remarks :', 15, 59)
  doc.text(pdfData.remarks || '-', 36, 59)

  doc.setFontSize(11)

  const Table1 = [
    [
      { content: 'Sr#', styles: { fontStyle: 'bold', halign: 'center' } },
      { content: 'Item Name', styles: { fontStyle: 'bold', halign: 'center' } },
      { content: 'Unit', styles: { fontStyle: 'bold', halign: 'center' } },
      { content: 'Brand', styles: { fontStyle: 'bold', halign: 'center' } },
      { content: 'Qty', styles: { fontStyle: 'bold', halign: 'center' } },
    ],
  ]

  const InternalRequisitionDetails = () => {
    let rows = []
    if (pdfData.inventory_transfer_request_details?.length) {
      pdfData.inventory_transfer_request_details.forEach((data, index) => {
        rows.push([
          { content: index + 1, styles: { halign: 'center' } },
          { content: data.item?.name || '', styles: { halign: 'center' } },
          { content: data.item_unit?.name || '', styles: { halign: 'center' } },
          { content: data.item_brand?.name || '', styles: { halign: 'center' } },
          { content: wtFormatRoundedValue(data.required_qty, ''), styles: { halign: 'center' } },
        ])
      })
    }
    return rows
  }


  let finalY = yPosition

  doc.autoTable({
    startY: yPosition,
    margin: { top: 20 },
    head: Table1,
    body: InternalRequisitionDetails(),
    theme: 'plain',
    tableLineColor: '#3c4b64',
    tableLineWidth: 0.2,
    headStyles: { fillColor: [217, 218, 219] },
    styles: { lineColor: '#3c4b64', lineWidth: 0.2, font: 'helvetica' },
    didDrawPage: (data) => {
      finalY = data.cursor.y
    },
  })

  const lineWidth = 60
  const gapWidth = 20
  const totalWidth = lineWidth * 2 + gapWidth
  const startX = (pageWidth - totalWidth) / 2
  const secondLineX = startX + lineWidth + gapWidth

  doc.line(startX, finalY + 20, startX + lineWidth, finalY + 20)
  doc.line(secondLineX, finalY + 20, secondLineX + lineWidth, finalY + 20)

  const preparedByText = 'Prepared By'
  const approvedByText = pdfData.status === 2 ? 'Approved By' : 'Cancelled By'

  const preparedByName = pdfData.created_by?.name || ''
  const approvedByName =
    pdfData.status === 2
      ? pdfData.approved_by?.name || ''
      : pdfData.cancelled_by?.name || ''

  doc.setTextColor('#000000')
  doc.text(preparedByText, startX + 5, finalY + 25)
  doc.text(approvedByText, secondLineX + 5, finalY + 25)

  doc.setTextColor('#0202f7')
  doc.text(preparedByName, startX + 5, finalY + 18)
  doc.text(approvedByName, secondLineX + 5, finalY + 18)

  // Footer
  const pageCount = doc.internal.getNumberOfPages()
  for (let i = 1; i <= pageCount; i++) {
    doc.setPage(i)
    doc.setFontSize(9)
    doc.setTextColor('black')
    doc.line(14, 286, 196, 286)
    doc.text(`Page ${i} / ${pageCount}`, 190, 290, { align: 'right' })
  }

  const pdfBlob = doc.output('blob')
  const pdfUrl = URL.createObjectURL(pdfBlob)
  window.open(pdfUrl, '_blank')
}

export default InventoryTransferRequestPDF
