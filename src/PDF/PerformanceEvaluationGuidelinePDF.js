import jsPDF from 'jspdf'
import 'jspdf-autotable'
const PerformanceEvaluationGuidelinePDF = () => {
  const doc = new jsPDF()
  const logo = 'assets/wil-icon.png'
  let yPosition = 56

  const pageWidth = doc.internal.pageSize.width
  doc.setTextColor('#0501ff')
  doc.setFont('Helvetica', 'bold')
  doc.setFontSize(18)
  doc.text(`PERFORMANCE EVALUATION`, pageWidth - 103, 40, { align: 'center' })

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
    }
  }

  addLogoToAllPages()

  doc.setFontSize(16)
  doc.setTextColor('#0e2d62')
  doc.text('General Guidelines:', pageWidth - 195, 50, { align: 'left' })

  const tableData1 = [
    [
      {
        content: 'a.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content:
          'The principle should be that anyone who has someone reporting to him should write this performa. Irrespective of the rank.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
    [
      {
        content: 'b.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content:
          'This would mean that even the transport officer should write for all of the drivers, head guard should write for all of his guards.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
    [
      {
        content: 'c.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content:
          'It should help in clarifying who reports to whom, and everyone in the company would get to know that the message is clear.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
    [
      {
        content: 'd.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content:
          'Seek their feedback for improvement on the back side of the performa. In a very informal/simple way.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
    [
      {
        content: 'e.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content:
          'First feedback be submitted at earliest, to move the wheel in desired direction and with Contemplated aim.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
  ]

  doc.setFontSize(16)
  doc.setTextColor('#0e2d62')
  doc.text('Instructions:', pageWidth - 194, 113, { align: 'left' })

  const tableData2 = [
    [
      {
        content: 'a.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content:
          'Evaluation Form should be submitted in HR Department after completion by the concerned HoD within 3 working days.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
    [
      {
        content: 'b.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content: 'Cutting / Overwriting is not allowed.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
    [
      {
        content: 'c.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content: 'Rate the monthly performance of the individual by your initials in the box.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
    [
      {
        content: 'd.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content: 'Cutting / Overwriting is not allowed.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
    [
      {
        content: 'e.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content: 'Avoid exaggeration and gross understatement.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
    [
      {
        content: 'f.',
        styles: { halign: 'center', fontStyle: 'plain' },
      },
      {
        content: 'Be as circumspect as possible.',
        styles: { halign: 'justify', fontStyle: 'plain' },
      },
    ],
  ]

  doc.setFontSize(16)
  doc.setTextColor('#0e2d62')
  doc.text('KEY', pageWidth - 105, 176, { align: 'center' })

  const tableData3 = [
    [
      {
        content: 'a.',
        styles: { fontStyle: 'plain', halign: 'center' },
      },
      {
        content: 'Outstanding',
        styles: { fontStyle: 'plain', halign: 'left' },
      },
      {
        content: '10',
        styles: { fontStyle: 'plain', halign: 'center' },
      },
    ],
    [
      {
        content: 'b.',
        styles: { fontStyle: 'plain', halign: 'center' },
      },
      {
        content: 'Excellent',
        styles: { fontStyle: 'plain', halign: 'left' },
      },
      {
        content: '09',
        styles: { fontStyle: 'plain', halign: 'center' },
      },
    ],
    [
      {
        content: 'c.',
        styles: { halign: 'center' },
      },
      {
        content: 'Very Good',
        styles: { halign: 'left' },
      },
      {
        content: '08',
        styles: { halign: 'center' },
      },
    ],
    [
      {
        content: 'd.',
        styles: { halign: 'center' },
      },
      {
        content: 'Good',
        styles: { halign: 'left' },
      },
      {
        content: '07',
        styles: { halign: 'center' },
      },
    ],
    [
      {
        content: 'e.',
        styles: { halign: 'center' },
      },
      {
        content: 'Above Average',
        styles: { halign: 'left' },
      },
      {
        content: '06',
        styles: { halign: 'center' },
      },
    ],
    [
      {
        content: 'f.',
        styles: { halign: 'center' },
      },
      {
        content: 'Average',
        styles: { halign: 'left' },
      },
      {
        content: '05',
        styles: { halign: 'center' },
      },
    ],
    [
      {
        content: 'g.',
        styles: { halign: 'center' },
      },
      {
        content: 'Below Average',
        styles: { halign: 'left' },
      },
      {
        content: '04',
        styles: { halign: 'center' },
      },
    ],
    [
      {
        content: 'h.',
        styles: { halign: 'center' },
      },
      {
        content: 'Weak',
        styles: { halign: 'left' },
      },
      {
        content: '03',
        styles: { halign: 'center' },
      },
    ],
    [
      {
        content: 'i.',
        styles: { halign: 'center' },
      },
      {
        content: 'Very Weak',
        styles: { halign: 'left' },
      },
      {
        content: '02',
        styles: { halign: 'center' },
      },
    ],
    [
      {
        content: 'j.',
        styles: { halign: 'center' },
      },
      {
        content: 'Poor',
        styles: { halign: 'left' },
      },
      {
        content: '01',
        styles: { halign: 'center' },
      },
    ],
  ]

  doc.autoTable({
    startY: yPosition,
    head: tableData1.slice(0, 2), // Header rows for first table
    margin: { top: 20 },
    body: tableData1.slice(2), // Body rows for first table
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
    columnStyles: {
      0: { columnWidth: 6.5 },
      1: { columnWidth: 175.5 },
    },
  })
  const gapBetweenTable12 = 13
  const startYForTable12 = doc.autoTable.previous.finalY + gapBetweenTable12

  doc.autoTable({
    startY: startYForTable12,
    head: tableData2.slice(0, 2), // Header rows for second table
    margin: { top: 20 },
    body: tableData2.slice(2), // Body rows for second table
    theme: 'plain',
    tableLineColor: '#ffffff',
    tableLineWidth: 0.2,
    styles: {
      lineColor: '#ffffff',
      lineWidth: 0.2,
      halign: 'center',
      font: 'helvetica',
    },
    columnStyles: {
      0: { columnWidth: 6.5 },
      1: { columnWidth: 175.5 },
    },
  })
  const gapBetweenTable23 = 16
  const startYForTable23 = doc.autoTable.previous.finalY + gapBetweenTable23

  const tableWidth2 = 80

  const centerXForTable2 = (pageWidth - tableWidth2) / 2

  doc.autoTable({
    startY: startYForTable23,
    margin: { top: 20, left: centerXForTable2 },
    head: tableData3.slice(0, 2), // Header rows for second table
    body: tableData3.slice(2), // Body rows for second table
    theme: 'plain',
    tableLineColor: '#99bae6',
    tableLineWidth: 0.2,
    tableWidth: tableWidth2,
    styles: {
      lineColor: '#99bae6',
      lineWidth: 0.2,
      halign: 'center',
      font: 'helvetica',
    },
  })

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

  doc.save('PerformanceEvaluationGuideline.pdf')
}

export default PerformanceEvaluationGuidelinePDF
