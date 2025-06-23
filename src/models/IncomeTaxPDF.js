import jsPDF from 'jspdf'
import moment from 'moment'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'

const IncomeTaxPDF = (reportData, dateRange) => {
  const user = wtGetFromLocalStorage('authUser')
  const logoPath = process.env.PUBLIC_URL + '/assets/logo.png'
  const doc = new jsPDF()
  const pageWidth = doc.internal.pageSize.width

  const convertToWords = (num) => {
    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine']
    const tens = ['', 'Ten', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety']
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen']

    num = Math.floor(num)
    if (num === 0) return 'Zero'

    let result = ''
    if (num >= 10000000) {
      result += convertToWords(Math.floor(num / 10000000)) + ' Crore '
      num %= 10000000
    }
    if (num >= 100000) {
      result += convertToWords(Math.floor(num / 100000)) + ' Lakh '
      num %= 100000
    }
    if (num >= 1000) {
      result += convertToWords(Math.floor(num / 1000)) + ' Thousand '
      num %= 1000
    }
    if (num >= 100) {
      result += ones[Math.floor(num / 100)] + ' Hundred '
      num %= 100
    }
    if (num > 0) {
      if (result !== '') result += 'and '
      if (num < 10) result += ones[num]
      else if (num < 20) result += teens[num - 10]
      else {
        result += tens[Math.floor(num / 10)]
        if (num % 10 > 0) result += ' ' + ones[num % 10]
      }
    }

    return result.trim() + ' Rupees Only.'
  }

  const drawForm = (emp, basicSalary, deductionAmount, index) => {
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

    doc.setFontSize(14)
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
    doc.text('Original/Duplicate', pageWidth / 2, y, { align: 'center' })
    doc.setFont('helvetica', 'normal')
    doc.text(`Date Of Issue: ${moment().format('DD/MM/YYYY')}`, pageWidth - 15, y, { align: 'right' })

    // Deduction amount
    y += 10
    doc.text('Certified that the sum of Rupees', leftX, y)
    const lineStartX = leftX + doc.getTextWidth('Certified that the sum of Rupees') + 15
    const lineEndX = lineStartX + 45
    doc.line(lineStartX, y + 1, lineEndX, y + 1)
    const deductionStr = deductionAmount.toFixed(0)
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

    // Automatically wrap long sentence within the page width (e.g., max 180 units)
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
    const lineStartX_NTN = leftX + doc.getTextWidth('having National Tax Number') + 2
    const lineEndX_NTN = lineStartX_NTN + 80
    doc.line(lineStartX_NTN, y + 1, lineEndX_NTN, y + 1)
    doc.text(fullName, nameX, y)
    doc.text('(if any)', lineEndX_NTN + 20, y)
    y += 5
    doc.text('Holder Of CNIC No.', leftX, y)
    const lineStartX_NIC = leftX + doc.getTextWidth('having National Tax Number') + 2
    const lineEndX_NIC = lineStartX_NIC + 80
    doc.line(lineStartX_NIC, y + 1, lineEndX_NIC, y + 1)
    doc.text(fullName, nameX, y)
    doc.text('(in case of an individual)', lineEndX_NIC + 7, y)
    y += 5
    doc.text('On', leftX, y)
    const lineStartX_Doc = leftX + doc.getTextWidth('having National Tax Number') + 2
    const lineEndX_Doc = lineStartX_Doc + 80
    doc.line(lineStartX_Doc, y + 1, lineEndX_Doc, y + 1)
    doc.text(fullName, nameX, y)
    doc.setFontSize(9)
    doc.text('(Date of collection/deduction)', lineEndX_Doc + 5, y)

    y += 5
    doc.text('Or during the period', leftX, y)
    const lineStartX_period = leftX + doc.getTextWidth('Or during the period') + 2
    const lineEndX_period = lineStartX_period + 80
    const fromText = `From ${moment(dateRange[0]).format('MMMM YYYY')}`
    const toText = `To ${moment(dateRange[1]).format('MMMM YYYY')}`
    const gapSpaces = '        ' // 8 spaces ≈ two tab widths
    const dateRangeStr = fromText + gapSpaces + toText
    doc.text(dateRangeStr, leftX + 55, y)
    doc.setFont('helvetica', 'normal')
    const sectiontext = '(Period of collection/deduction)'
    const sctionNote = doc.splitTextToSize(sectiontext, pageWidth - 6 * leftX)
    doc.text(sctionNote, lineEndX_period + 19, y)

    y += 5
    doc.setFont('helvetica', 'normal')
    doc.text('under section', leftX, y)
    const lineStartX_udsection = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_udsection = lineStartX_udsection + 80
    doc.line(lineStartX_udsection, y + 1, lineEndX_udsection, y + 1)
    doc.text("149/3", nameX, y)
    const currentYear = new Date().getFullYear()
    const undercession = `(Specify the section of Income Tax Ordinance, ${currentYear})`
    const sctionNotes = doc.splitTextToSize(undercession, pageWidth - 10 * leftX,)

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
    doc.text("Salary", nameX, y)
    doc.text('(Particulars of LC, Contract etc.)', lineEndX_vide + 2, y)
    y += 5

    // doc.text('on the value/amount of Rupee', leftX, y)
    // const lineStartX_salary = leftX + doc.getTextWidth('having National Tax Number') + 6

    // const lineEndX_salary = lineStartX_salary + 80
    // doc.line(lineStartX_salary, y + 1, lineEndX_salary, y + 1)
    // const basicsalaryamount = basicSalary.toFixed(0)
    // const salarywidth = doc.getTextWidth(basicsalaryamount)
    // doc.text(deductionStr, (lineStartX_salary + lineEndX_salary) / 2 - salarywidth / 2, y)
    // doc.setFontSize(9)

    // const undercession2 = "(Gross amount on which tax collected/deducted in figures)"
    // const sctionNotes2 = doc.splitTextToSize(undercession2, pageWidth - 10 * leftX,)

    // doc.text(sctionNotes2, lineEndX_salary + 24, y, { align: 'center' })


    doc.text('on the value/amount of Rupee', leftX, y)
    const lineStartX_salary = leftX + doc.getTextWidth('having National Tax Number') + 6
    const lineEndX_salary = lineStartX_salary + 80
    doc.line(lineStartX_salary, y + 1, lineEndX_salary, y + 1)
    const basicsalaryamount = basicSalary.toFixed(0)
    const salarywidth = doc.getTextWidth(basicsalaryamount)
    doc.text(basicsalaryamount, (lineStartX_salary + lineEndX_salary) / 2 - salarywidth / 2, y) // Changed to show basic salary
    doc.setFontSize(9)

    // Change to:
    doc.text(basicsalaryamount, (lineStartX_salary + lineEndX_salary) / 2 - salarywidth / 2, y)
    const undercession2 = "(Gross amount on which tax collected/deducted in figures)"
    const sctionNotes2 = doc.splitTextToSize(undercession2, pageWidth - 10 * leftX,)

    doc.text(sctionNotes2, lineEndX_salary + 24, y, { align: 'center' })

    y += 10
doc.text('', leftX, y)
const lineStartX_salarywords = leftX + doc.getTextWidth('having National Tax Number') + 6
const lineEndX_salarywords = lineStartX_salarywords + 80
doc.line(lineStartX_salarywords, y + 1, lineEndX_salarywords, y + 1)
const salaryInWords = convertToWords(basicSalary) // Convert basic salary to words
const salarywordswidth = doc.getTextWidth(salaryInWords)
doc.text(salaryInWords, leftX + 10, y + 5, { maxWidth: 180 }) // Display salary in words
doc.setFontSize(9)
const undercession3 = "(Amount in words)"
const sctionNotes3 = doc.splitTextToSize(undercession3, pageWidth - 10 * leftX)
doc.text(sctionNotes3, lineEndX_salarywords + 24, y, { align: 'center' })


y += 12
    doc.setFont('helvetica', 'normal')
    doc.text('This is to further certify that the tax collected/deducted has been deposited in the Federal Government Account as per the', leftX, y)
    y += 6
    doc.text('Company/office etc. collecting/deducting the tax:', leftX, y)

    // Signature and seal
    y += 10
    doc.text('Name:', leftX, y)
    doc.setFont('helvetica', 'bold')
    doc.text('GCS (PVT) LTD', leftX + 20, y)

    y += 7
    doc.setFont('helvetica', 'normal')
    doc.text('Address:', leftX, y)
    doc.text('Office J-47 Block 6, GCS Head Office, Razi Road, Karachi', leftX + 25, y)

    y += 7
    doc.text('NTN (if any):', leftX, y)
    doc.text('2990677', leftX + 25, y)

    y += 7
    doc.text('Date:', leftX, y)
    doc.text(moment().format('DD/MM/YYYY'), leftX + 15, y)

    doc.text('Signature:', pageWidth - 60, y - 21)
    doc.text('Designation:', pageWidth - 60, y - 14)
    doc.text('Subject:', pageWidth - 60, y - 7)
    doc.text('Seal: ______', pageWidth - 60, y)
    doc.text('Department:', pageWidth - 60, y + 7)
    doc.text('Tax Department', pageWidth - 60, y + 14)

    // Footer note
    doc.setFont('helvetica', 'bold')
    doc.setFontSize(9)
    doc.setTextColor(0, 0, 255)
    doc.text('This is a system generated certificate hence does not require signature.', pageWidth / 2, 275, {
      align: 'center'
    })
    doc.setTextColor(0)
  }

  reportData?.forEach((item, index) => {
    if (index !== 0) doc.addPage()
    const emp = item.employee || {}
    const basicSalary = parseFloat(item.basic_salary) || 0
    const deductions = item.deduction || []
    const totalDeduction = deductions.reduce((sum, d) => sum + (parseFloat(d.amount) || 0), 0)

    drawForm(emp, basicSalary, totalDeduction, index)
  })

  const pdfBlob = doc.output('blob')
  window.open(URL.createObjectURL(pdfBlob), '_blank')
}

export default IncomeTaxPDF
