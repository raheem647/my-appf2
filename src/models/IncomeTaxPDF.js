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
    doc.line(lineStartX, y + 1, 195, y + 1)

    doc.setFont('helvetica', 'bold')
    const fullName = emp.full_name || ' '
    const nameWidth = doc.getTextWidth(fullName)
    const nameX = (lineStartX + lineEndX) / 2 - nameWidth / 2
    doc.text(fullName, nameX, y)

    doc.setFont('helvetica', 'normal')
    const individualNote = 'In case of an individual, his/her name in full and in case of an association of persons/company, name and style of the association of persons/company.'
    const wrappedNote = doc.splitTextToSize(individualNote, pageWidth - 10 * leftX)
    doc.text(wrappedNote, leftX, y)



    y += 20
    doc.setFont('helvetica', 'normal')
    doc.text('Holder Of CNIC No.', leftX, y)
    doc.setFont('helvetica', 'bold')
    doc.text(emp.cnic || '42301-8540781-1', leftX + 40, y)

    // Period and section
    y += 10
    doc.setFont('helvetica', 'normal')
    doc.text('Or during the period', leftX, y)
    doc.setFont('helvetica', 'bold')
    doc.text(`From ${moment(dateRange[0]).format('MMMM YYYY')} To ${moment(dateRange[1]).format('MMMM YYYY')}`, leftX + 45, y)
    doc.setFont('helvetica', 'normal')
    y += 5
    doc.text('under section 149/3 (Specify the section of Income Tax Ordinance, 2001)', leftX, y)

    // On account of Salary
    y += 10
    doc.text('On account of:', leftX, y)
    doc.setFont('helvetica', 'bold')
    doc.text('Salary', leftX + 30, y)
    y += 6
    doc.setFont('helvetica', 'normal')
    doc.text('vide (Particulars of LC, Contract etc.)', leftX, y)

    // Gross amount
    y += 6
    doc.text('on the value/amount of Rupee:', leftX, y)
    doc.setFont('helvetica', 'bold')
    doc.text(basicSalary.toLocaleString('en-IN'), leftX + 60, y)
    y += 6
    doc.setFont('helvetica', 'normal')
    doc.text(convertToWords(basicSalary), leftX + 60, y)

    // Certification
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
