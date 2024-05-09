import jsPDF from 'jspdf'
import 'jspdf-autotable'
const MedicalFormPDF = (pdfData) => {
  const doc = new jsPDF()
  const logo = 'assets/wil-icon.png'
  let yPosition = 79

  const pageWidth = doc.internal.pageSize.width
  doc.setTextColor('#000000') // Set text color to black
  doc.setFont('Helvetica', 'bold')
  doc.setFontSize(14)
  const label = 'Personal File No: '
  const value = pdfData.personal_file_no ? pdfData.personal_file_no : ''
  const labelWidth =
    (doc.getStringUnitWidth(label) * doc.internal.getFontSize()) / doc.internal.scaleFactor
  const valueWidth =
    (doc.getStringUnitWidth(value) * doc.internal.getFontSize()) / doc.internal.scaleFactor
  const startX = pageWidth - 80
  const startY = 10
  doc.text(label, startX, startY, { align: 'left' })
  doc.setTextColor('blue') // Set text color to blue
  doc.text(value, startX + labelWidth, startY, { align: 'left' })
  // Draw an underline for the entire text
  const lineY = startY + 1 // Adjust the Y position for the line below the text
  const totalWidth = labelWidth + valueWidth
  const endX = startX + totalWidth

  doc.setDrawColor(0) // Set draw color to black
  doc.line(startX, lineY, endX, lineY) // Draw a line below the text

  doc.setFontSize(16)
  doc.setTextColor('black')
  doc.text('PERSONAL STATEMENT', pageWidth - 100, 46, { align: 'center' })

  // yPosition -= -5
  // Set alignment for the text that follows the line
  doc.setFont('helvetica', 'normal')
  doc.setTextColor('Black')

  doc.setFontSize(9.5)

  doc.text(`Name:`, 16, 52, { align: 'left' })
  doc.text(
    `${pdfData.first_name ? pdfData.first_name : ''} ${pdfData.last_name ? pdfData.last_name : ''}`,
    33,
    52,
    { align: 'left' },
  )

  const textWidth = 70
  function drawLine(x1, y1, x2, y2) {
    doc.moveTo(x1, y1).lineTo(x2, y2).stroke()
  }

  const lineHeight = 1
  drawLine(30, 52 + lineHeight, 30 + textWidth, 52 + lineHeight)

  if (pdfData.gender === 'Male') {
    doc.text('S/O:', 102, 52, { align: 'left' })
  } else if (pdfData.gender === 'Female') {
    doc.text('D/O:', 102, 52, { align: 'left' })
  }
  doc.text(`${pdfData.father ? pdfData.father : ''}`, 115, 52, { align: 'left' })

  const lastNameWidth = 70

  const lineStartX = 110
  const lineStartY = 52
  const lineEndX = lineStartX + lastNameWidth
  const lineEndY = lineStartY

  drawLine(lineStartX, lineStartY + lineHeight, lineEndX, lineEndY + lineHeight)

  function drawLine(x1, y1, x2, y2) {
    doc.moveTo(x1, y1).lineTo(x2, y2).stroke()
  }

  doc.text(`CNIC:`, 16, 60, { align: 'left' })
  doc.text(`${pdfData.cnic ? pdfData.cnic : ''}`, 33, 60, { align: 'left' })

  const cnicWidth = 70

  const cnicLineStartX = 30
  const cnicLineStartY = 60
  const cnicLineEndX = cnicLineStartX + cnicWidth
  const cnicLineEndY = cnicLineStartY

  drawLine(cnicLineStartX, cnicLineStartY + lineHeight, cnicLineEndX, cnicLineEndY + lineHeight)

  doc.text(`D.O.B:`, 107, 60, { align: 'left' })
  doc.text(`${pdfData.date_of_birth ? pdfData.date_of_birth : ''}`, 123, 60, { align: 'left' })

  const dobWidth = 64

  const dobLineStartX = 120
  const dobLineStartY = 60
  const dobLineEndX = dobLineStartX + dobWidth
  const dobLineEndY = dobLineStartY

  drawLine(dobLineStartX, dobLineStartY + lineHeight, dobLineEndX, dobLineEndY + lineHeight)

  doc.text(`Address:`, 16, 68, { align: 'left' })
  doc.text(`${pdfData.permanent_address ? pdfData.permanent_address : ''}`, 35, 68, {
    align: 'left',
  })

  const addressWidth = 145

  const addressLineStartX = 33
  const addressLineStartY = 68
  const addressLineEndX = addressLineStartX + addressWidth
  const addressLineEndY = addressLineStartY

  // Draw the line
  drawLine(
    addressLineStartX,
    addressLineStartY + lineHeight,
    addressLineEndX,
    addressLineEndY + lineHeight,
  )

  doc.text(`Religion:`, 16, 76, { align: 'left' })
  doc.text(`${pdfData.religion_status ? pdfData.religion_status : ''}`, 33, 76, { align: 'left' })

  const religionWidth = 45

  const religionLineStartX = 32
  const religionLineStartY = 76
  const religionLineEndX = religionLineStartX + religionWidth
  const religionLineEndY = religionLineStartY

  drawLine(
    religionLineStartX,
    religionLineStartY + lineHeight,
    religionLineEndX,
    religionLineEndY + lineHeight,
  )

  doc.text(`Education:`, 79, 76, { align: 'left' })
  doc.text(`${pdfData.last_education.degree ? pdfData.last_education.degree : ''}`, 98, 76, {
    align: 'left',
  })

  const educationWidth = 87

  const educationLineStartX = 96
  const educationLineStartY = 76
  const educationLineEndX = educationLineStartX + educationWidth
  const educationLineEndY = educationLineStartY

  // Draw the line
  drawLine(
    educationLineStartX,
    educationLineStartY + lineHeight,
    educationLineEndX,
    educationLineEndY + lineHeight,
  )

  const BasicDetailsTable = [
    [
      {
        content: 'How you ever suffered from any of the following?',
        styles: { halign: 'left' },
      },
    ],
    [
      {
        content:
          'i) Tuberculosis: ______________________________  ii) Diabetes:_________________________________',
        styles: { halign: 'left' },
      },
    ],
    [
      {
        content:
          'iii) High Blood Pressure: ______________________  iv) Heart Diseases: ___________________________',
        styles: { halign: 'left' },
      },
    ],
    [
      {
        content:
          'v) Mental illness: ___________________________  vi) Epilepsy: __________________________________',
        styles: { halign: 'left' },
      },
    ],
    [
      {
        content:
          'vii) Under gone any Surgical Operation: ______________________________________________________',
        styles: { halign: 'left' },
      },
    ],
    [
      {
        content: '',
      },
    ],
    [
      {
        content: 'Signature of Candidate:  ___________________________________',
        styles: { halign: 'right' },
      },
    ],
    [
      {
        content: 'Name:  ___________________________________',
        styles: { halign: 'right' },
      },
    ],
    [
      {
        content: 'Date:  ___________________________________',
        styles: { halign: 'right' },
      },
    ],
  ]

  const MedicalFitnessTable = [
    [
      {
        content: 'MEDICAL FITNESS CERTIFICATE',
        colSpan: 4,
        styles: { halign: 'center', fontStyle: 'bold', fontSize: 16 },
      },
    ],
    [
      {
        content:
          'Vision: _________________ Heart: ____________________ Blood Pressure: _______________________',
        styles: { halign: 'left' },
      },
    ],
    [
      {
        content:
          'CNS: _______________ Respiratory System: _______________ Digestive System: __________________',
        styles: { halign: 'left' },
      },
    ],
    [
      {
        content:
          'X-Ray Chest: _______________________________ Unit RE: ____________________________________',
        styles: { halign: 'left' },
      },
    ],
    [
      {
        content:
          'Identification Mark: ______________________________________________________________________',
        styles: { halign: 'left' },
      },
    ],
  ]

  const FitUnfitTable = [
    [
      {
        content: 'FIT / UNFIT',
        colSpan: 4,
        styles: { halign: 'center', fontStyle: 'bold', fontSize: 16 },
      },
    ],
    [
      {
        content: 'Signature of Medical Consultant:  ___________________________________',
        styles: { halign: 'right' },
      },
    ],
    [
      {
        content: 'Name:  ___________________________________',
        styles: { halign: 'right' },
      },
    ],
    [
      {
        content: 'Date:  ___________________________________',
        styles: { halign: 'right' },
      },
    ],
  ]

  doc.autoTable({
    startY: yPosition,
    margin: { top: 40 }, // Header rows for first table
    body: BasicDetailsTable, // Body rows for first table
    theme: 'plain',
    tableLineColor: '#ffffff',
    tableLineWidth: 0.2,
    tableWidth: 'auto', // Set table width automatically
    // headStyles: { fillColor: [217, 218, 219] },
    styles: {
      lineColor: '#ffffff',
      lineWidth: 0.2,
      halign: 'center',
      font: 'helvetica',
    },
    didDrawPage: function (data) {},
  })
  const gapBetweenTable23 = 8
  const startYForTable3 = doc.autoTable.previous.finalY + gapBetweenTable23
  doc.autoTable({
    startY: startYForTable3,
    margin: { top: 40 },
    body: MedicalFitnessTable, // Body rows for second table
    theme: 'plain',
    tableLineColor: '#ffffff',
    tableLineWidth: 0.2,
    tableWidth: 'auto', // Set table width automatically
    styles: {
      lineColor: '#ffffff',
      lineWidth: 0.2,
      halign: 'center',
      font: 'helvetica',
    },
    didDrawPage: function (data) {},
  })
  const gapBetweenTable34 = 8
  const startYForTable4 = doc.autoTable.previous.finalY + gapBetweenTable34
  doc.autoTable({
    startY: startYForTable4,
    margin: { top: 40 },
    body: FitUnfitTable, // Body rows for second table
    theme: 'plain',
    tableLineColor: '#ffffff',
    tableLineWidth: 0.2,
    tableWidth: 'auto', // Set table width automatically
    styles: {
      lineColor: '#ffffff',
      lineWidth: 0.2,
      halign: 'center',
      font: 'helvetica',
    },
    didDrawPage: function (data) {},
  })
  const addLogoToAllPages = () => {
    const pageCount = doc.internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)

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
    }
  }
  addLogoToAllPages()

  const addFooter = (doc) => {
    const pageCount = doc.internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setTextColor('black')
      doc.setFontSize(9)

      const lineHeight = 286 // Adjust this value as needed
      const lineWidth = 182 // Adjust this value as needed
      const lineX = 14 // Adjust this value as needed
      const lineY = lineHeight
      doc.line(lineX, lineY, lineX + lineWidth, lineY)
      doc.text(`Page ${i} / ${pageCount}`, 190, 290, { align: 'right' })
    }
  }
  addFooter(doc)

  doc.save('MedicalForm.pdf')
}

export default MedicalFormPDF
