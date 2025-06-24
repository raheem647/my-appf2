import jsPDF from 'jspdf'
import moment from 'moment'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'

const IncomeTaxPDF = (reportData, dateRange) => {
  const user = wtGetFromLocalStorage('authUser')
  const logoPath = process.env.PUBLIC_URL + '/assets/logo.png'
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.width

  // Add number handling functions from the first code
  const ensureNumber = (value) => {
    if (typeof value === 'string') {
      const num = Number(value.replace(/,/g, ''))
      return isNaN(num) ? 0 : num
    }
    return Number(value) || 0
  }

  const formatCurrency = (value) => {
    const num = ensureNumber(value)
    return num.toLocaleString('en-IN', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    })
  }

  const convertToWords = (num) => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
    const tens = ['', 'Ten', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']

    num = Math.floor(num)
    if (num === 0) return 'Zero Rupees Only'

    let result = ''

    // Handle crore part
    if (num >= 10000000) {
      const crore = Math.floor(num / 10000000)
      result += convertToWords(crore).replace(' Rupees Only', '') + ' Crore '
      num %= 10000000
    }

    // Handle lakh part
    if (num >= 100000) {
      const lakh = Math.floor(num / 100000)
      result += convertToWords(lakh).replace(' Rupees Only', '') + ' Lakh '
      num %= 100000
    }

    // Handle thousand part - only add if there's actually a thousand value
    if (num >= 1000) {
      const thousand = Math.floor(num / 1000)
      // Only add "Thousand" if the amount is actually 1000 or more
      if (thousand > 0) {
        result += convertToWords(thousand).replace(' Rupees Only', '') + ' Thousand '
      }
      num %= 1000
    }

    // Handle hundred part
    if (num >= 100) {
      const hundred = Math.floor(num / 100)
      result += ones[hundred] + ' Hundred '
      num %= 100
    }

    // Handle tens and ones
    if (num > 0) {
      if (result !== '') result += 'and '

      if (num < 10) {
        result += ones[num]
      } else if (num < 20) {
        result += teens[num - 10]
      } else {
        result += tens[Math.floor(num / 10)]
        if (num % 10 > 0) {
          result += ' ' + ones[num % 10]
        }
      }
    }

    return result.trim() + ' Rupees Only'
  }
  const drawForm = (emp, basicSalary, deductionAmount, index, deductions = []) => {
    doc.setFont('helvetica')
    doc.setFontSize(10)

    // Header
    try {
      doc.addImage(logoPath, 'PNG', 15, 10, 30, 20)
    } catch (e) {
      console.warn('Logo load failed', e)
    }

    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('Corporate Office', 50, 15)
    doc.setFontSize(10)
    doc.text('Office J-47 Block 6, GCS Head Office, Razi Road, Karachi', 50, 21)
    doc.setFontSize(12)
    doc.setFont('helvetica', 'bold')
    doc.text('Certificate of Collection or Deduction of Tax (Including salary)', pageWidth / 2, 35, { align: 'center' })

    doc.setFontSize(10)
    doc.setFont('helvetica', 'normal')
    doc.text('(Under Rule 42)', pageWidth / 2, 40, { align: 'center' })

    const leftX = 15
    let y = 50

    // Certificate details
    doc.text(`S.No.${index + 1}`, leftX, y)
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(12)
    doc.text('Original/Duplicate', pageWidth / 2, y, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text(`Date Of Issue: ${moment().format('DD/MM/YYYY')}`, pageWidth - 15, y, { align: 'right' })

    // Deduction amount - using ensureNumber for safety
    y += 10
    doc.text('Certified that the sum of Rupees', leftX, y)
    const lineStartX = leftX + doc.getTextWidth('Certified that the sum of Rupees') + 15
    const lineEndX = lineStartX + 45
    doc.line(lineStartX, y + 1, lineEndX, y + 1)
    const deductionStr = formatCurrency(deductionAmount)
    const amountTextWidth = doc.getTextWidth(deductionStr)
    doc.text(deductionStr, (lineStartX + lineEndX) / 2 - amountTextWidth / 2, y)
    doc.setFontSize(9)
    doc.text('(Amount of tax collected/deducted in figures)', lineEndX + 5, y)

    // Amount in words
    y += 10
    const amountWords = convertToWords(deductionAmount)
    const amountWordsWidth = doc.getTextWidth(amountWords)

    doc.setFontSize(10)
    doc.text('(Amount in words)', lineEndX + 10, y)
    const amountWordsX = (lineStartX + lineEndX) / 2 - amountWordsWidth / 2
    doc.text(amountWords, amountWordsX, y)
    // Draw underline just below text
    doc.line(lineStartX, y + 1, lineEndX, y + 1)
    doc.setFont('helvetica', 'bold')

    // Deduction statement
    y += 10
    doc.setFont('helvetica', 'normal')

    const deductionStatement = 'on account of Income tax has been deducted/collected from (Name and address of the person from whom tax collected/deducted)'
    const wrappedLines = doc.splitTextToSize(deductionStatement, pageWidth - 10 * leftX)
    doc.text(wrappedLines, leftX, y)
    doc.line(lineStartX, y + 1, 200, y + 1)

    doc.setFont('helvetica', 'bold')
    const fullName = emp.full_name || ' '
    const nameWidth = doc.getTextWidth(fullName)
    const nameX = (lineStartX + lineEndX) / 2 - nameWidth / 2
    doc.text(fullName, nameX, y)

    doc.setFont('helvetica', 'normal')
    const individualNote = 'In case of an individual, his/her name in full and in case of an association of persons/company, name and style of the association of persons/company.'
    const wrappedNote = doc.splitTextToSize(individualNote, pageWidth - 6 * leftX)
    doc.text(wrappedNote, 82, y + 4)

    // National Tax Number line
    y += 20
    doc.text('having National Tax Number', leftX, y)
    const lineStartX_NTN = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_NTN = lineStartX_NTN + 80
    doc.line(lineStartX_NTN, y + 1, lineEndX_NTN, y + 1)
    doc.text('', nameX, y)
    doc.text('(if any)', lineEndX_NTN + 20, y)
    y += 5
    // 1. Draw the label
    const cnic = emp.cnic || ' '
    doc.text('Holder Of CNIC No.', leftX, y)
    const lineStartX_NIC = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_NIC = lineStartX_NIC + 80
    doc.line(lineStartX_NIC, y + 1, lineEndX_NIC, y + 1)
    // 3. Center CNIC inside the line
    const cnicWidth = doc.getTextWidth(cnic)
    const cnicX = lineStartX_NIC + (80 - cnicWidth) / 2
    doc.text(cnic, cnicX, y)
    doc.text('(in case of an individual)', lineEndX_NIC + 7, y)
    y += 5

    const deductiondate = deductions.length > 0 ? moment(deductions[0].deductiondate).format('DD/MM/YYYY') : ' '
    doc.text('On', leftX, y)
    const lineStartX_Doc = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_Doc = lineStartX_Doc + 80
    doc.line(lineStartX_Doc, y + 1, lineEndX_Doc, y + 1)

    const dateWidth = doc.getTextWidth(deductiondate)
    const dateX = lineStartX_Doc + (80 - dateWidth) / 2
    doc.text(deductiondate, dateX, y)
    doc.text('(Date of collection/deduction)', lineEndX_Doc + 5, y)

    y += 5
    // Get the first deduction's date range (if available)
    const periodFrom = deductions.length > 0 && deductions[0].start_date
      ? moment(deductions[0].start_date).format('MMMM YYYY')
      : moment(dateRange[0]).format('MMMM YYYY')

    const periodTo = deductions.length > 0 && deductions[0].end_date
      ? moment(deductions[0].end_date).format('MMMM YYYY')
      : moment(dateRange[1]).format('MMMM YYYY')

    doc.text('Or during the period', leftX, y)
    const lineStartX_period = leftX + doc.getTextWidth('Or during the period') + 6
    const lineEndX_period = lineStartX_period + 80
    const fromText = `From ${periodFrom}`
    const toText = `To ${periodTo}`
    const gapSpaces = '        '
    const dateRangeStr = fromText + gapSpaces + toText
    doc.text(dateRangeStr, leftX + 55, y)
    doc.setFont('helvetica', 'normal')
    const sectiontext = '(Period of collection/deduction)'
    const sctionNote = doc.splitTextToSize(sectiontext, pageWidth - 6 * leftX)
    doc.text(sctionNote, lineEndX_period + 19, y)
    y += 7
    doc.setFont('helvetica', 'normal')
    doc.text('under section', leftX, y)
    const lineStartX_udsection = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_udsection = lineStartX_udsection + 80
    doc.line(lineStartX_udsection, y + 1, lineEndX_udsection, y + 1)
    doc.text("149/3", nameX, y)
    const currentYear = new Date().getFullYear()
    const undercession = `(Specify the section of Income Tax Ordinance, ${currentYear})`
    const sctionNotes = doc.splitTextToSize(undercession, pageWidth - 10 * leftX)

    doc.text(sctionNotes, lineEndX_udsection + 25, y, { align: 'center' })
    y += 10
    doc.text('On account of.', leftX, y)
    const lineStartX_Oaccount = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_Oaccount = lineStartX_Oaccount + 80
    doc.line(lineStartX_Oaccount, y + 1, lineEndX_Oaccount, y + 1)
    doc.text("Salary", nameX, y)
    doc.text('(Specify nature)', lineEndX_Oaccount + 10, y)
    y += 5

    doc.text('vide', leftX, y)
    const lineStartX_vide = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_vide = lineStartX_vide + 80
    doc.line(lineStartX_vide, y + 1, lineEndX_vide, y + 1)
    doc.text(" ", nameX, y)
    doc.text('(Particulars of LC, Contract etc.)', lineEndX_vide + 2, y)
    y += 5

    doc.text('on the value/amount of Rupee', leftX, y)
    const lineStartX_salary = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_salary = lineStartX_salary + 80
    doc.line(lineStartX_salary, y + 1, lineEndX_salary, y + 1)
    const basicsalaryamount = formatCurrency(basicSalary)
    const salarywidth = doc.getTextWidth(basicsalaryamount)
    doc.text(basicsalaryamount, (lineStartX_salary + lineEndX_salary) / 2 - salarywidth / 2, y)

    const undercession2 = "(Gross amount on which tax collected/deducted in figures)"
    const sctionNotes2 = doc.splitTextToSize(undercession2, pageWidth - 10 * leftX)

    doc.text(sctionNotes2, lineEndX_salary + 24, y, { align: 'center' })

    y += 10
    doc.text('', leftX, y)
    const lineStartX_salarywords = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_salarywords = lineStartX_salarywords + 80
    doc.line(lineStartX_salarywords, y + 1, lineEndX_salarywords, y + 1)
    const salaryInWords = convertToWords(basicSalary)
    const salarywordswidth = doc.getTextWidth(salaryInWords)
    doc.text(salaryInWords, (lineStartX_salarywords + lineEndX_salarywords) / 2 - salarywordswidth / 2, y)
    const undercession3 = "(Amount in words)"
    const sctionNotes3 = doc.splitTextToSize(undercession3, pageWidth - 10 * leftX)
    doc.text(sctionNotes3, lineEndX_salarywords + 24, y, { align: 'center' })

    y += 10
    doc.setFont('helvetica', 'normal')
    doc.text('This is to further certify that the tax collected/deducted has been deposited in the Federal Government Account as per the', leftX, y)
    y += 5
    doc.text('Company/office etc. collecting/deducting the tax:', leftX, y)
    y += 12

    const labelY = y
    const nameLabel = 'Name.'
    const signatureLabel = 'Signature.'
    const nameValue = 'CONEXION (PVT) LTD'
    doc.setFont('helvetica', 'bold')
    doc.text(nameLabel, leftX, labelY)
    doc.setFont('helvetica', 'normal')
    const nameLineStartX = leftX + doc.getTextWidth(nameLabel) + 20
    const nameLineEndX = nameLineStartX + 50
    doc.line(nameLineStartX, labelY + 1, nameLineEndX, labelY + 1)
    doc.text(nameValue, nameLineStartX + 1, labelY)
    const signatureLabelX = nameLineEndX + 20
    doc.setFont('helvetica', 'bold')
    doc.text(signatureLabel, signatureLabelX, labelY)
    doc.setFont('helvetica', 'normal')
    const signatureLineStartX = signatureLabelX + doc.getTextWidth(signatureLabel) + 10
    const signatureLineEndX = signatureLineStartX + 60
    doc.line(signatureLineStartX, labelY + 1, signatureLineEndX, labelY + 1)
    y += 10

    const labelYAd = y
    const addressLabel = 'Address.'
    const designationLabel = 'Designation.'
    const addressValue = 'Office J-47 Block 6, CONEXION Head Office, Razi Road, Karachi'
    doc.setFontSize(9)
    doc.setFont('helvetica', 'bold')
    doc.text(addressLabel, leftX, labelYAd)
    doc.setFont('helvetica', 'normal')
    const addressLineStartX = leftX + doc.getTextWidth(addressLabel) + 17
    const addressLineEndX = addressLineStartX + 50
    const maxWidth = 50
    const wrappedLinesAddress = doc.splitTextToSize(addressValue, maxWidth)

    wrappedLinesAddress.forEach((line, index) => {
      doc.text(line, addressLineStartX + 1, labelYAd + index * 6)
    })

    const lastLineY = labelYAd + (wrappedLinesAddress.length - 1) * 6
    doc.line(addressLineStartX, lastLineY + 1, addressLineEndX, lastLineY + 1)
    doc.setFont('helvetica', 'bold')
    const designationLabelX = addressLineEndX + 20
    doc.text(designationLabel, designationLabelX, labelYAd)
    doc.setFont('helvetica', 'normal')
    const designationLineStartX = designationLabelX + doc.getTextWidth(designationLabel) + 7
    const designationLineEndX = designationLineStartX + 60
    doc.line(designationLineStartX, labelYAd + 1, designationLineEndX, labelYAd + 1)

    y += 15

    const labelNTN = y
    const ntnLabel = 'NTN (if any).'
    const sealLabel = 'Seal.'
    const ntnValue = ' '
    doc.setFont('helvetica', 'bold')

    doc.text(ntnLabel, leftX, labelNTN)
    doc.setFont('helvetica', 'normal')

    const ntnLineStartX = leftX + doc.getTextWidth(ntnLabel) + 12
    const ntnLineEndX = ntnLineStartX + 50
    doc.line(ntnLineStartX, labelNTN + 1, ntnLineEndX, labelNTN + 1)
    doc.text(ntnValue, ntnLineStartX + 1, labelNTN)
    const sealLabelX = ntnLineEndX + 20
    doc.setFont('helvetica', 'bold')

    doc.text(sealLabel, sealLabelX, labelNTN)
    doc.setFont('helvetica', 'normal')

    const sealLineStartX = sealLabelX + doc.getTextWidth(sealLabel) + 17
    const sealLineEndX = sealLineStartX + 60
    doc.line(sealLineStartX, labelNTN + 1, sealLineEndX, labelNTN + 1)
    y += 10

    const labelDate = y
    const dateLabel = 'Date.'
    const dateValue = new Date().toLocaleDateString('en-GB')
    const departmentLabel = 'Department.'
    const departmentValue = 'Tax Department'

    doc.setFont('helvetica', 'bold')

    doc.text(dateLabel, leftX, labelDate)
    doc.setFont('helvetica', 'normal')

    const dateLineStartX = leftX + doc.getTextWidth(dateLabel) + 22
    const dateLineEndX = dateLineStartX + 50
    doc.line(dateLineStartX, labelDate + 1, dateLineEndX, labelDate + 1)
    doc.text(dateValue, dateLineStartX + 1, labelDate)
    const departmentLabelX = dateLineEndX + 20
    doc.setFont('helvetica', 'bold')

    doc.text(departmentLabel, departmentLabelX, labelDate)
    doc.setFont('helvetica', 'normal')

    const deptLineStartX = departmentLabelX + doc.getTextWidth(departmentLabel) + 7
    const deptLineEndX = deptLineStartX + 60
    doc.line(deptLineStartX, labelDate + 1, deptLineEndX, labelDate + 1)

    if (departmentValue) {
      doc.text(departmentValue, deptLineStartX + 1, labelDate)
    }

    // Footer note
    doc.setFont('helvetica', 'bold')

    doc.setTextColor(0, 0, 255)
    doc.text('This is a system generated certificate hence does not require signature.', pageWidth / 2, 230, {
      align: 'center'
    })
    doc.setTextColor(0)
  }

  reportData?.forEach((item, index) => {
    if (index !== 0) doc.addPage()
    const emp = item.employee || {}
    const basicSalary = ensureNumber(item.basic_salary)
    const deductions = item.deduction || []

    // Calculate total deduction using ensureNumber
    const totalDeduction = deductions.reduce((sum, d) => sum + ensureNumber(d.amount), 0)
    drawForm(emp, basicSalary, totalDeduction, index, deductions)
  })

  const pdfBlob = doc.output('blob')
  window.open(URL.createObjectURL(pdfBlob), '_blank')
}

export default IncomeTaxPDF
