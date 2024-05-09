import jsPDF from 'jspdf'
import 'jspdf-autotable'
const InternshipFormPDF = (pdfData) => {
  const doc = new jsPDF()
  const logo = 'assets/wil-icon.png'
  let yPosition = 39
  const pageWidth = doc.internal.pageSize.width
  doc.setTextColor('#3c4b64')
  doc.setFont('Helvetica', 'bold')
  doc.setFontSize(10)
  doc.text('Internee Information', pageWidth - 195, 35, { align: 'left' })

  const Table1 = [
    [
      {
        content: 'Personal Information',
        styles: {
          halign: 'center',
          fontStyle: 'bold',
          textColor: '#0202f7',
          fontSize: 10,
          cellPadding: 0.1,
        },
      },
    ],
  ]

  doc.autoTable({
    startY: yPosition,
    margin: { top: 20 },
    head: Table1,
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
    didDrawPage: function (data) {},
  })

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'normal')
  doc.setFontSize(9)

  const lineHeight = 1
  function drawLine(x1, y1, x2, y2) {
    doc.moveTo(x1, y1).lineTo(x2, y2).stroke()
  }
  const gapBetweenTableAndText = 6
  const startYForFullName = doc.autoTable.previous.finalY + gapBetweenTableAndText
  const startXForFullName = 16
  const startYForText = startYForFullName + 3
  const fullNameWidth = 160.5
  doc.text(`FullName:`, startXForFullName, startYForText, { align: 'left' })
  const fullName = `${pdfData.first_name ? pdfData.first_name : ''}\t\t\t\t\t\t\t\t\t\t ${
    pdfData.last_name ? pdfData.last_name : ''
  }`
  doc.text(fullName, startXForFullName + 19, startYForText, { align: 'left' })

  const FullNameLineStartX = 33
  const FullNameLineStartY = 53
  const FullNameLineEndX = FullNameLineStartX + fullNameWidth
  const FullNameLineEndY = FullNameLineStartY

  drawLine(FullNameLineStartX, FullNameLineStartY, FullNameLineEndX, FullNameLineEndY)
  doc.setFont('Helvetica', 'italic')
  doc.text('First', pageWidth - 175, 57.5, { align: 'left' })
  doc.text('Last', pageWidth - 90, 57.5, { align: 'right' })

  doc.setFont('Helvetica', 'normal')
  doc.text(`Address:`, 16, 65, { align: 'left' })
  doc.text(`${pdfData.address ? pdfData.address : ''}`, 35, 65, {
    align: 'left',
  })
  const addressWidth = 160.5
  const addressLineStartX = 33
  const addressLineStartY = 65
  const addressLineEndX = addressLineStartX + addressWidth
  const addressLineEndY = addressLineStartY
  drawLine(
    addressLineStartX,
    addressLineStartY + lineHeight,
    addressLineEndX,
    addressLineEndY + lineHeight,
  )
  const CityStateZipCodeWidth = 160.5
  const CityStateZipCodeLineStartX = 33
  const CityStateZipCodeLineStartY = 74
  const CityStateZipCodeLineEndX = CityStateZipCodeLineStartX + CityStateZipCodeWidth
  const CityStateZipCodeLineEndY = CityStateZipCodeLineStartY

  drawLine(
    CityStateZipCodeLineStartX,
    CityStateZipCodeLineStartY,
    CityStateZipCodeLineEndX,
    CityStateZipCodeLineEndY,
  )

  doc.setFont('Helvetica', 'italic')
  doc.text('City', pageWidth - 175, 78.5, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.text(`${pdfData.city ? pdfData.city : ''}`, pageWidth - 175, 73, {
    align: 'left',
  })
  doc.setFont('Helvetica', 'italic')
  doc.text('State', pageWidth - 100, 78.5, { align: 'center' })
  doc.setFont('Helvetica', 'normal')
  doc.text(`${pdfData.state ? pdfData.state : ''}`, pageWidth - 100, 73, {
    align: 'center',
  })
  doc.setFont('Helvetica', 'italic')
  doc.text('Zip Code', pageWidth - 45, 78.5, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.text(`${pdfData.zip_code ? pdfData.zip_code : ''}`, pageWidth - 45, 73, {
    align: 'left',
  })

  doc.text(`Home Phone:`, 16, 85, { align: 'left' })
  doc.text(`${pdfData.home_phone ? pdfData.home_phone : ''}`, 40, 85, { align: 'left' })

  const HomePhoneWidth = 60

  const HomePhoneLineStartX = 39
  const HomePhoneLineStartY = 85
  const HomePhoneLineEndX = HomePhoneLineStartX + HomePhoneWidth
  const HomePhoneLineEndY = HomePhoneLineStartY

  drawLine(
    HomePhoneLineStartX,
    HomePhoneLineStartY + lineHeight,
    HomePhoneLineEndX,
    HomePhoneLineEndY + lineHeight,
  )

  doc.text(`Mobile Phone:`, 100, 85, { align: 'left' })
  doc.text(`${pdfData.mobile_phone ? pdfData.mobile_phone : ''}`, 125, 85, {
    align: 'left',
  })

  const MobilePhoneWidth = 69

  const MobilePhoneLineStartX = 124
  const MobilePhoneLineStartY = 85
  const MobilePhoneLineEndX = MobilePhoneLineStartX + MobilePhoneWidth
  const MobilePhoneLineEndY = MobilePhoneLineStartY
  drawLine(
    MobilePhoneLineStartX,
    MobilePhoneLineStartY + lineHeight,
    MobilePhoneLineEndX,
    MobilePhoneLineEndY + lineHeight,
  )

  doc.text(`Email:`, 16, 94, { align: 'left' })
  doc.text(`${pdfData.email ? pdfData.email : ''}`, 35, 94, { align: 'left' })

  const EmailWidth = 60

  const EmailLineStartX = 33
  const EmailLineStartY = 94
  const EmailLineEndX = EmailLineStartX + EmailWidth
  const EmailLineEndY = EmailLineStartY

  drawLine(EmailLineStartX, EmailLineStartY + lineHeight, EmailLineEndX, EmailLineEndY + lineHeight)

  doc.text(`CNIC:`, 96, 94, { align: 'left' })
  doc.text(`${pdfData.cnic ? pdfData.cnic : ''}`, 112, 94, {
    align: 'left',
  })

  const CnicWidth = 84

  const CnicLineStartX = 109
  const CnicLineStartY = 94
  const CnicLineEndX = CnicLineStartX + CnicWidth
  const CnicLineEndY = CnicLineStartY
  drawLine(CnicLineStartX, CnicLineStartY + lineHeight, CnicLineEndX, CnicLineEndY + lineHeight)

  doc.text(`University Name:`, 16, 103, { align: 'left' })
  doc.text(`${pdfData.university_name ? pdfData.university_name : ''}`, 45, 103, {
    align: 'left',
  })
  const UniversityNameWidth = 150.8
  const UniversityNameLineStartX = 43
  const UniversityNameLineStartY = 103
  const UniversityNameLineEndX = UniversityNameLineStartX + UniversityNameWidth
  const UniversityNameLineEndY = UniversityNameLineStartY
  drawLine(
    UniversityNameLineStartX,
    UniversityNameLineStartY + lineHeight,
    UniversityNameLineEndX,
    UniversityNameLineEndY + lineHeight,
  )

  doc.text(`Internship Facilitated`, 16, 110, { align: 'left' })
  doc.text('Through:', 16, 113, { align: 'left' })
  doc.text(
    `${pdfData.internship_facilitied_through ? pdfData.internship_facilitied_through : ''}`,
    50,
    112,
    {
      align: 'left',
    },
  )
  const InternshipFacilitiedThroughWidth = 147
  const InternshipFacilitiedThroughLineStartX = 47
  const InternshipFacilitiedThroughLineStartY = 112
  const InternshipFacilitiedThroughLineEndX =
    InternshipFacilitiedThroughLineStartX + InternshipFacilitiedThroughWidth
  const InternshipFacilitiedThroughLineEndY = InternshipFacilitiedThroughLineStartY
  drawLine(
    InternshipFacilitiedThroughLineStartX,
    InternshipFacilitiedThroughLineStartY + lineHeight,
    InternshipFacilitiedThroughLineEndX,
    InternshipFacilitiedThroughLineEndY + lineHeight,
  )

  doc.text(`Father's Name:`, 16, 121, { align: 'left' })
  doc.text(`${pdfData.father_name ? pdfData.father_name : ''}`, 50, 121, {
    align: 'left',
  })
  const FatherNameWidth = 147
  const FatherNameLineStartX = 47
  const FatherNameLineStartY = 121
  const FatherNameLineEndX = FatherNameLineStartX + FatherNameWidth
  const FatherNameLineEndY = FatherNameLineStartY
  drawLine(
    FatherNameLineStartX,
    FatherNameLineStartY + lineHeight,
    FatherNameLineEndX,
    FatherNameLineEndY + lineHeight,
  )

  doc.text(`Father's Employer:`, 16, 130, { align: 'left' })
  doc.text(`${pdfData.father_employer ? pdfData.father_employer : ''}`, 50, 130, {
    align: 'left',
  })
  const FatherEmployerWidth = 147
  const FatherEmployerLineStartX = 47
  const FatherEmployerLineStartY = 130
  const FatherEmployerLineEndX = FatherEmployerLineStartX + FatherEmployerWidth
  const FatherEmployerLineEndY = FatherEmployerLineStartY
  drawLine(
    FatherEmployerLineStartX,
    FatherEmployerLineStartY + lineHeight,
    FatherEmployerLineEndX,
    FatherEmployerLineEndY + lineHeight,
  )

  const Table2 = [
    [
      {
        content: 'Emergency Contact Information',
        styles: {
          halign: 'center',
          fontStyle: 'bold',
          textColor: '#0202f7',
          fontSize: 10,
          cellPadding: 0.1,
        },
      },
    ],
  ]
  const gapBetweenTextAndTable = 7
  const startYForTextAndTable = FatherEmployerLineStartY + lineHeight + gapBetweenTextAndTable

  doc.autoTable({
    startY: startYForTextAndTable,
    margin: { top: 20 },
    head: Table2,
    theme: 'plain',
    tableLineColor: '#3c4b64',
    tableLineWidth: 0.2,
    tableWidth: 'auto',
    headStyles: { fillColor: [217, 218, 219] },
    styles: {
      lineColor: '#3c4b64',
      lineWidth: 0.2,
      font: 'helvetica',
    },
    didDrawPage: function (data) {},
  })

  doc.setTextColor('#000000')
  doc.setFont('Helvetica', 'normal')
  doc.setFontSize(9)

  const gapBetweenTableAndText1 = 6
  const startYForEmergencyFullName = doc.autoTable.previous.finalY + gapBetweenTableAndText1
  const startXForEmergencyFullName = 16
  const startYForText1 = startYForEmergencyFullName + 2
  const EmergencyfullNameWidth = 160.5
  doc.text(`FullName:`, startXForEmergencyFullName, startYForText1, { align: 'left' })
  const EmergencyfullName = `${
    pdfData.emergency_first_name ? pdfData.emergency_first_name : ''
  }\t\t\t\t\t\t\t\t\t\t ${pdfData.emergency_last_name ? pdfData.emergency_last_name : ''}`
  doc.text(EmergencyfullName, startXForEmergencyFullName + 19, startYForText1, { align: 'left' })

  const EmergencyFullNameLineStartX = 33
  const EmergencyFullNameLineStartY = 151.5
  const EmergencyFullNameLineEndX = EmergencyFullNameLineStartX + EmergencyfullNameWidth
  const EmergencyFullNameLineEndY = EmergencyFullNameLineStartY

  drawLine(
    EmergencyFullNameLineStartX,
    EmergencyFullNameLineStartY,
    EmergencyFullNameLineEndX,
    EmergencyFullNameLineEndY,
  )
  doc.setFont('Helvetica', 'italic')
  doc.text('First', pageWidth - 175, 156.5, { align: 'left' })
  doc.text('Last', pageWidth - 90, 156.5, { align: 'right' })

  doc.setFont('Helvetica', 'normal')
  doc.text(`Address:`, 16, 163.5, { align: 'left' })
  doc.text(`${pdfData.emergency_address ? pdfData.emergency_address : ''}`, 35, 163.5, {
    align: 'left',
  })
  const EmergencyAddressWidth = 160.5
  const EmergencyAddressLineStartX = 33
  const EmergencyAddressLineStartY = 163.5
  const EmergencyAddressLineEndX = EmergencyAddressLineStartX + EmergencyAddressWidth
  const EmergencyAddressLineEndY = EmergencyAddressLineStartY
  drawLine(
    EmergencyAddressLineStartX,
    EmergencyAddressLineStartY + lineHeight,
    EmergencyAddressLineEndX,
    EmergencyAddressLineEndY + lineHeight,
  )
  const EmergencyCityStateZipCodeWidth = 160.5
  const EmergencyCityStateZipCodeLineStartX = 33
  const EmergencyCityStateZipCodeLineStartY = 172
  const EmergencyCityStateZipCodeLineEndX =
    EmergencyCityStateZipCodeLineStartX + EmergencyCityStateZipCodeWidth
  const EmergencyCityStateZipCodeLineEndY = EmergencyCityStateZipCodeLineStartY

  drawLine(
    EmergencyCityStateZipCodeLineStartX,
    EmergencyCityStateZipCodeLineStartY,
    EmergencyCityStateZipCodeLineEndX,
    EmergencyCityStateZipCodeLineEndY,
  )

  doc.setFont('Helvetica', 'italic')
  doc.text('City', pageWidth - 175, 176.6, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.text(`${pdfData.emergency_city ? pdfData.emergency_city : ''}`, pageWidth - 175, 171, {
    align: 'left',
  })
  doc.setFont('Helvetica', 'italic')
  doc.text('State', pageWidth - 100, 176.6, { align: 'center' })
  doc.setFont('Helvetica', 'normal')
  doc.text(`${pdfData.emergency_state ? pdfData.emergency_state : ''}`, pageWidth - 100, 171, {
    align: 'center',
  })
  doc.setFont('Helvetica', 'italic')
  doc.text('Zip Code', pageWidth - 45, 176.6, { align: 'left' })
  doc.setFont('Helvetica', 'normal')
  doc.text(`${pdfData.emergency_zip_code ? pdfData.emergency_zip_code : ''}`, pageWidth - 45, 171, {
    align: 'left',
  })

  doc.text(`Primary Phone:`, 16, 183, { align: 'left' })
  doc.text(`${pdfData.emergency_primary_phone ? pdfData.emergency_primary_phone : ''}`, 43, 183, { align: 'left' })

  const EmergencyPrimaryPhoneWidth = 54

  const EmergencyPrimaryPhoneLineStartX = 41
  const EmergencyPrimaryPhoneLineStartY = 183
  const EmergencyPrimaryPhoneLineEndX = EmergencyPrimaryPhoneLineStartX + EmergencyPrimaryPhoneWidth
  const EmergencyPrimaryPhoneLineEndY = EmergencyPrimaryPhoneLineStartY

  drawLine(
    EmergencyPrimaryPhoneLineStartX,
    EmergencyPrimaryPhoneLineStartY + lineHeight,
    EmergencyPrimaryPhoneLineEndX,
    EmergencyPrimaryPhoneLineEndY + lineHeight,
  )

  doc.text(`Alternate Phone:`, 96, 183, { align: 'left' })
  doc.text(`${pdfData.emergency_alternate_phone ? pdfData.emergency_alternate_phone : ''}`, 125, 183, {
    align: 'left',
  })

  const EmergencyAlternatePhoneWidth = 69

  const EmergencyAlternatePhoneLineStartX = 124
  const EmergencyAlternatePhoneLineStartY = 183
  const EmergencyAlternatePhoneLineEndX = EmergencyAlternatePhoneLineStartX + EmergencyAlternatePhoneWidth
  const EmergencyAlternatePhoneLineEndY = EmergencyAlternatePhoneLineStartY
  drawLine(
    EmergencyAlternatePhoneLineStartX,
    EmergencyAlternatePhoneLineStartY + lineHeight,
    EmergencyAlternatePhoneLineEndX,
    EmergencyAlternatePhoneLineEndY + lineHeight,
  )
  doc.text(`Relationship:`, 16, 192, { align: 'left' })
  doc.text(`${pdfData.relationship_with_employee ? pdfData.relationship_with_employee : ''}`, 39, 192, {
    align: 'left',
  })
  const RelationshipWidth = 155.5
  const RelationshipLineStartX = 37
  const RelationshipLineStartY = 192
  const RelationshipLineEndX = RelationshipLineStartX + RelationshipWidth
  const RelationshipLineEndY = RelationshipLineStartY
  drawLine(
    RelationshipLineStartX,
    RelationshipLineStartY + lineHeight,
    RelationshipLineEndX,
    RelationshipLineEndY + lineHeight,
  )

  const addLogoToAllPages = () => {
    const pageCount = doc.internal.getNumberOfPages()
    for (let i = 1; i <= pageCount; i++) {
      doc.setPage(i)
      doc.setTextColor('#3c4b64')
      doc.setFont('Helvetica', 'bold')

      const pageWidth = doc.internal.pageSize.width
      doc.setTextColor('#3c4b64')
      doc.setFont('Helvetica', 'bold')

      doc.addImage(logo, 'PNG', pageWidth - 200, 4, 23, 23)

      doc.setFontSize(10)
      doc.text(`Wah Industries Limited`, pageWidth - 12, 24, { align: 'right' })
    }
  }

  addLogoToAllPages()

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

  doc.save('InternshipForm.pdf')
}

export default InternshipFormPDF
