import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import { wtFormatDate } from 'src/helpers/commons/moment'
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import { SALE_ORDER_CURRENCY_SYMBOL } from 'src/models/sale-orders'
export const SaleOrderDeliveryPDF = (salesOrderData) => {
  var doc = new jsPDF()
  var totalPagesExp = '{total_pages_count_string}'
  const logo = 'assets/wil-icon.png'

  //Order confirmation copy
  doc.autoTable({
    head: headRows(),
    body: bodyRows(salesOrderData),
    theme: 'plain',
    showFoot: 'lastPage',
    foot: footerRowsFirstTable(),
    tableLineColor: '#3c4b64',
    tableLineWidth: 0.2,
    tableWidth: 180,
    styles: {
      lineColor: '#3c4b64',
      lineWidth: 0.2,
      font: 'helvetica',
    },
    headStyles: {
      fillColor: '#fff',
      textColor: [60, 75, 100],
      setFontSize: 10,
      font: 'helvetica',
    },
    didParseCell: function (data) {
      if (data.row.section === 'body') {
        if (data.column.dataKey === 0) {
          data.cell.styles.fontSize = 9
          data.cell.styles.textColor = '#3c4b64'
          data.cell.styles.fontStyle = 'bold'
          data.cell.styles.halign = 'left'
          data.cell.styles.columnWidth = 'wrap'
        } else {
          data.cell.styles.fontSize = 9
          data.cell.styles.textColor = '#3c4b64'
          data.cell.styles.font = 'helvetica'
          data.cell.styles.halign = 'right'
        }
      }
    },
    margin: { top: 70, bottom: 70, left: 15, right: 30 },
    didDrawPage: function (data) {
      //get page no
      let pageNo = doc.internal.getNumberOfPages()

      // jsPDF 1.4+ uses getWidth, <1.4 uses .width
      var pageSize = doc.internal.pageSize
      var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
      var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()

      // Header

      //Header Left
      doc.setFontSize(10)
      doc.setTextColor('#3c4b64')
      doc.setFont('Helvetica', 'bold')

      doc.text('WIL/Sales-1', data.settings.margin.left + 16, 10)

      doc.setFontSize(17)

      doc.setDrawColor(0)
      doc.setFillColor(255, 255, 255)
      doc.rect(data.settings.margin.left + 5, 12, 44, 16, 'FD')

      doc.setFontSize(8)
      doc.text('PRODUCER OF', data.settings.margin.left + 15, 16)
      doc.text('QUALITY GOODS IN', data.settings.margin.left + 13, 20)
      doc.text('FERROUS & NON FERROUS', data.settings.margin.left + 7, 24)

      //Header middle branch logo
      if (logo) {
        doc.addImage(logo, 'PNG', pageWidth - 110, 2, 15, 15)

        //Set Company Name
        doc.setFontSize(16)
        doc.text('WAH INDUSTRIES LIMITED', pageWidth - 140, 24)

        doc.setFontSize(7)
        doc.text('(Commercial Enterprises Of Pakistan Ordnance Factories)', pageWidth - 138, 28)

        doc.setFontSize(14)
        doc.text('WAH CANTT', pageWidth - 120, 38)
      }

      //Header Right
      doc.setFontSize(10)

      doc.text(salesOrderData.code, pageWidth - 48, 6)

      doc.text('Issue - 1', pageWidth - 45, 10)

      doc.setFontSize(17)

      doc.setDrawColor(0)
      doc.setFillColor(255, 255, 255)
      doc.rect(pageWidth - 60, 12, 44, 16, 'FD')

      doc.setFontSize(8)
      doc.text('PRODUCER OF', pageWidth - 50, 16)
      doc.text('12 BORE', pageWidth - 45, 20)
      doc.text('SHAHEEN CARTRIDGES', pageWidth - 55, 24)

      doc.setFontSize(10)
      doc.text('DELIVERY ORDER NO: ', data.settings.margin.left + 5, 38)
      doc.text('DATE:', pageWidth - 60, 38)
      doc.line(pageWidth - 48, 39, pageWidth - 26, 39)
      doc.text(wtFormatDate(salesOrderData.order_date), pageWidth - 48, 38)

      //Add header separator
      doc.line(14, 42, 196, 42)

      //Set Customer Details
      doc.setDrawColor(0)
      doc.setFillColor(255, 255, 255)
      doc.rect(15, 45, 180, 25, 'FD')

      doc.text('CUSTOMER ORDER NO & DATE: ', data.settings.margin.left + 2, 52)
      doc.setFontSize(9)
      doc.setFont('Helvetica', 'normal')
      doc.text(salesOrderData.party.name, data.settings.margin.left + 8, 58)
      doc.text(salesOrderData.sale_order.customer_po_no ? salesOrderData.sale_order.customer_po_no : '-', data.settings.margin.left + 2, 64)
      doc.text(
        wtFormatDate(salesOrderData.sale_order.customer_po_date),
        data.settings.margin.left + 2,
        68,
      )
      doc.line(pageWidth - 130, 45, pageWidth - 130, 70)

      doc.setFontSize(10)
      doc.setFont('Helvetica', 'bold')
      doc.text("CUSTOMER'S ADDRESS:", pageWidth - 128, 52)
      doc.setFontSize(9)
      doc.setFont('Helvetica', 'normal')
      doc.text(salesOrderData.party.billing_address, pageWidth - 128, 56)

      // Set Footer
      doc.setFontSize(9)

      //Phone No (this should be dynamic. It will come from branch details)
      doc.line(12, pageHeight - 35, 196, pageHeight - 35)
      doc.setFont('Helvetica', '', 'bold')
      doc.text('Phone No: ', 12, pageHeight - 30)
      doc.setFont('Helvetica', '', 'normal')
      doc.text('RWP', data.settings.margin.left + 24, pageHeight - 30)
      doc.text('4903196 Direct', data.settings.margin.left + 36, pageHeight - 30)
      doc.text(
        '9314101-16 Ext 23202 - 23203 - 23206',
        data.settings.margin.left + 36,
        pageHeight - 22,
      )
      doc.text('TXL', data.settings.margin.left + 24, pageHeight - 18)
      doc.text('9314283', data.settings.margin.left + 36, pageHeight - 18)

      doc.setFont('Helvetica', '', 'bold')
      doc.text('Fax: ', 12, pageHeight - 14)
      doc.setFont('Helvetica', '', 'normal')
      doc.text('RWP', data.settings.margin.left + 24, pageHeight - 14)
      doc.text('051-9314281, 9314100', data.settings.margin.left + 36, pageHeight - 14)

      doc.setFontSize(10)
      doc.setFont('Helvetica', 'bold')
      doc.text('SALES ASSISTANT', pageWidth - 80, pageHeight - 14)
      doc.text('GM SALES', pageWidth - 40, pageHeight - 14)

      //Page No
      var str = 'Page ' + pageNo
      // Total page number plugin only available in jspdf v1.0+
      if (typeof doc.putTotalPages === 'function') {
        str = str + ' of ' + totalPagesExp
      }

      doc.setTextColor('black')
      doc.text(str, 10, pageHeight - 4)
      doc.text('ORDER CONFIRMATION COPY', pageWidth - 130, pageHeight - 4)
    },
  })

  //Set last page content
  var pageSize = doc.internal.pageSize
  var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()

  doc.setTextColor('#3c4b64')
  doc.setFontSize(9)

  //Terms
  doc.setFont('Helvetica', '', 'bold')
  doc.text('Dear Sir,', 15, pageHeight - 70)
  doc.setFontSize(8)
  var bankSplitted = doc.splitTextToSize(
    '1. We feel pleasure in confirming our acceptance of your esteemed order with the following provision-',
    150,
  )
  doc.text(bankSplitted, 20, pageHeight - 66)
  doc.text(
    "A. Company's responsibility cases for quality once goods are delivered to either carriers or customers representative.",
    22,
    pageHeight - 62,
  )
  doc.text(
    'The company will not be responsible for any loss or damage when the goods are in transit with ',
    22,
    pageHeight - 58,
  )
  doc.text('Railways or Road.', 22, pageHeight - 54)
  doc.text(
    "B. Company's responsibility for variation of quantity if any will only be accepted at the time of weighment in the",
    22,
    pageHeight - 50,
  )
  doc.text(
    'presence of either customers representative or the carriers representative.',
    22,
    pageHeight - 46,
  )
  doc.text('2. Despatch Advice will follow soon.', 20, pageHeight - 42)
  doc.text('Assuring you always of our best service and attention.', 22, pageHeight - 38)

  /////////////////////////////////////Accounts Copy
  doc.addPage()
  doc.autoTable({
    head: headRows(),
    body: bodyRows(salesOrderData),
    theme: 'plain',
    showFoot: 'lastPage',
    foot: footerRows(salesOrderData),
    tableLineColor: '#3c4b64',
    tableLineWidth: 0.2,
    tableWidth: 180,
    styles: {
      lineColor: '#3c4b64',
      lineWidth: 0.2,
      font: 'helvetica',
    },
    headStyles: {
      fillColor: '#fff',
      textColor: [60, 75, 100],
      setFontSize: 10,
      font: 'helvetica',
    },
    didParseCell: function (data) {
      if (data.row.section === 'body') {
        if (data.column.dataKey === 0) {
          data.cell.styles.fontSize = 9
          data.cell.styles.textColor = '#3c4b64'
          data.cell.styles.fontStyle = 'bold'
          data.cell.styles.halign = 'left'
        } else {
          data.cell.styles.fontSize = 9
          data.cell.styles.textColor = '#3c4b64'
          data.cell.styles.font = 'helvetica'
          data.cell.styles.halign = 'right'
        }
      }
    },
    margin: { top: 70, bottom: 70, left: 15, right: 30 },
    didDrawPage: function (data) {
      //get page no
      let pageNo = doc.internal.getNumberOfPages()

      // jsPDF 1.4+ uses getWidth, <1.4 uses .width
      var pageSize = doc.internal.pageSize
      var pageHeight = pageSize.height ? pageSize.height : pageSize.getHeight()
      var pageWidth = pageSize.width ? pageSize.width : pageSize.getWidth()

      // Header

      //Header Left
      doc.setFontSize(10)
      doc.setTextColor('#3c4b64')
      doc.setFont('Helvetica', 'bold')

      doc.text('WIL/Sales-1', data.settings.margin.left + 16, 10)

      doc.setFontSize(17)

      doc.setDrawColor(0)
      doc.setFillColor(255, 255, 255)
      doc.rect(data.settings.margin.left + 5, 12, 44, 16, 'FD')

      doc.setFontSize(8)
      doc.text('PRODUCER OF', data.settings.margin.left + 15, 16)
      doc.text('QUALITY GOODS IN', data.settings.margin.left + 13, 20)
      doc.text('FERROUS & NON FERROUS', data.settings.margin.left + 7, 24)

      //Header middle branch logo
      if (logo) {
        doc.addImage(logo, 'PNG', pageWidth - 110, 2, 15, 15)

        //Set Company Name
        doc.setFontSize(16)
        doc.text('WAH INDUSTRIES LIMITED', pageWidth - 140, 24)

        doc.setFontSize(7)
        doc.text('(Commercial Enterprises Of Pakistan Ordnance Factories)', pageWidth - 138, 28)

        doc.setFontSize(14)
        doc.text('WAH CANTT', pageWidth - 120, 38)
      }

      //Header Right
      doc.setFontSize(10)

      doc.text(salesOrderData.code, pageWidth - 48, 6)

      doc.text('Issue - 1', pageWidth - 45, 10)

      doc.setFontSize(17)

      doc.setDrawColor(0)
      doc.setFillColor(255, 255, 255)
      doc.rect(pageWidth - 60, 12, 44, 16, 'FD')

      doc.setFontSize(8)
      doc.text('PRODUCER OF', pageWidth - 50, 16)
      doc.text('12 BORE', pageWidth - 45, 20)
      doc.text('SHAHEEN CARTRIDGES', pageWidth - 55, 24)

      doc.setFontSize(10)
      doc.text('DELIVERY ORDER NO: ', data.settings.margin.left + 5, 38)
      doc.text('DATE:', pageWidth - 60, 38)
      doc.line(pageWidth - 48, 39, pageWidth - 26, 39)
      doc.text(wtFormatDate(salesOrderData.delivery_date), pageWidth - 48, 38)

      //Add header separator
      doc.line(14, 42, 196, 42)

      //Set Customer Details
      doc.setDrawColor(0)
      doc.setFillColor(255, 255, 255)
      doc.rect(15, 45, 180, 25, 'FD')

      doc.text('CUSTOMER ORDER NO & DATE: ', data.settings.margin.left + 2, 52)
      doc.setFontSize(9)
      doc.setFont('Helvetica', 'normal')
      doc.text(salesOrderData.party.name, data.settings.margin.left + 8, 58)
      doc.text(salesOrderData.sale_order.customer_po_no ? salesOrderData.sale_order.customer_po_no : '-', data.settings.margin.left + 2, 64)
      doc.text(
        wtFormatDate(salesOrderData.sale_order.customer_po_date),
        data.settings.margin.left + 2,
        68,
      )
      doc.line(pageWidth - 130, 45, pageWidth - 130, 70)

      doc.setFontSize(10)
      doc.setFont('Helvetica', 'bold')
      doc.text("CUSTOMER'S ADDRESS:", pageWidth - 128, 52)
      doc.setFontSize(9)
      doc.setFont('Helvetica', 'normal')
      doc.text(salesOrderData.party.billing_address, pageWidth - 128, 56)

      // Set Footer
      doc.setFontSize(9)

      //Phone No (this should be dynamic. It will come from branch details)
      doc.line(12, pageHeight - 35, 196, pageHeight - 35)
      doc.setFont('Helvetica', '', 'bold')
      doc.text('Phone No: ', 12, pageHeight - 30)
      doc.setFont('Helvetica', '', 'normal')
      doc.text('RWP', data.settings.margin.left + 24, pageHeight - 30)
      doc.text('4903196 Direct', data.settings.margin.left + 36, pageHeight - 30)
      doc.text(
        '9314101-16 Ext 23202 - 23203 - 23206',
        data.settings.margin.left + 36,
        pageHeight - 22,
      )
      doc.text('TXL', data.settings.margin.left + 24, pageHeight - 18)
      doc.text('9314283', data.settings.margin.left + 36, pageHeight - 18)

      doc.setFont('Helvetica', '', 'bold')
      doc.text('Fax: ', 12, pageHeight - 14)
      doc.setFont('Helvetica', '', 'normal')
      doc.text('RWP', data.settings.margin.left + 24, pageHeight - 14)
      doc.text('051-9314281, 9314100', data.settings.margin.left + 36, pageHeight - 14)

      doc.setFontSize(10)
      doc.setFont('Helvetica', 'bold')
      doc.text('SALES ASSISTANT', pageWidth - 80, pageHeight - 14)
      doc.text('GM SALES', pageWidth - 40, pageHeight - 14)

      //Page No
      var str = 'Page ' + pageNo
      // Total page number plugin only available in jspdf v1.0+
      if (typeof doc.putTotalPages === 'function') {
        str = str + ' of ' + totalPagesExp
      }

      doc.setTextColor('black')
      doc.text(str, 10, pageHeight - 4)
      doc.text('ACCOUNTS COPY', pageWidth - 120, pageHeight - 4)
    },
  })

  // Total page number plugin only available in jspdf v1.0+
  if (typeof doc.putTotalPages === 'function') {
    doc.putTotalPages(totalPagesExp)
  }

  //Save Pdf
  doc.save(salesOrderData.code + '.pdf')
}

const headRows = () => {
  return [
    [
      {
        datakey: 'item_name',
        content: 'GOODS SPECIFICATION',
        rowSpan: 2,
        styles: { halign: 'center', valign: 'middle', cellWidth: 100 },
      },
      { content: 'ORDERED', dataKey: 'ordered', colSpan: 2, styles: { halign: 'center' } },
      { content: 'DELIVERED', dataKey: 'delivered', colSpan: 2, styles: { halign: 'center' } },
    ],
    [
      { content: 'QTY', dataKey: 'ordered_quantity', styles: { halign: 'center' } },
      { content: 'RATE', dataKey: 'unit_price', styles: { halign: 'center' } },
      { content: 'QTY', dataKey: 'delivered_quantity', styles: { halign: 'center' } },
      { content: 'VALUE', dataKey: 'delivered_amount', styles: { halign: 'center' } },
    ],
  ]
}

const bodyRows = (data) => {
  var body = []
  for (var i = 0; i < data.sale_order_delivery_details.length; i++) {
    const delivering_quantity = data.sale_order_delivery_details[i].delivering_quantity
    const unit_price = data.sale_order_delivery_details[i].sale_order_detail.unit_price
    body.push([
      data.sale_order_delivery_details[i].item_name,
      wtRoundValue(data.sale_order_delivery_details[i].sale_order_detail.quantity, 2),
      wtFormatRoundedValue(
        data.sale_order_delivery_details[i].sale_order_detail.unit_price,
        SALE_ORDER_CURRENCY_SYMBOL,
        false,
        3,
      ),
      wtRoundValue(data.sale_order_delivery_details[i].delivering_quantity, 3),
      wtFormatRoundedValue(delivering_quantity * unit_price, SALE_ORDER_CURRENCY_SYMBOL, false, 3),
    ])
  }
  return body
}

const footerRowsFirstTable = () => {
  return [
    [
      {
        content: 'DELIVERY',
        colSpan: 5,
        styles: { halign: 'left', textColor: '#3c4b64', fontSize: 10 },
      },
    ],
    [
      {
        content: 'SPL. INSTRUCTIONS: ',
        colSpan: 5,
        styles: { halign: 'left', textColor: '#3c4b64', fontSize: 10 },
      },
    ],
  ]
}

const footerRows = (data) => {
  // let grossPriceTotal = 0;
  // let discountTotal = 0;
  // let taxTotal = 0;
  // let grandTotal = 0;
  // for (var i = 0; i < data.sales_order_detail.length; i++) {
  //     grossPriceTotal += data.sales_order_detail[i].order_total;
  //     discountTotal += data.sales_order_detail[i].discount_amount;
  //     taxTotal += data.sales_order_detail[i].tax_amount;
  //     grandTotal += data.sales_order_detail[i].total_amount;
  // }

  return [
    [
      {
        content: 'DELIVERY',
        colSpan: 3,
        styles: { halign: 'left', textColor: '#3c4b64', fontSize: 9 },
      },
      {
        content: 'TOTAL      Rs',
        colSpan: 2,
        styles: { halign: 'left', textColor: '#3c4b64', fontSize: 9 },
      },
    ],
    [
      {
        content: "SPL. INSTRUCTIONS: \nCUSTOMER's CREDIT BALANCE Rs",
        colSpan: 3,
        styles: { halign: 'left', fontSize: 9, height: 20, textColor: '#3c4b64' },
      },
      { content: 'ADV        Rs', colSpan: 2, styles: { halign: 'left', textColor: '#3c4b64' } },
    ],
    [
      {
        content: 'DISPATCHED \nDELIVERED BY',
        styles: { halign: 'left', height: 20, textColor: '#3c4b64', fontSize: 9 },
      },
      {
        content: 'CHECKED BY',
        colSpan: 2,
        styles: { halign: 'left', textColor: '#3c4b64', fontSize: 9 },
      },
      {
        content: 'SALES BOOK \nENTERED FOLIO NO',
        colSpan: 2,
        styles: { halign: 'left', textColor: '#3c4b64', fontSize: 9 },
      },
    ],
    [
      {
        content: 'NO OF PACKAGES \nPACKED BY',
        styles: { halign: 'left', height: 20, textColor: '#3c4b64', fontSize: 9 },
      },
      {
        content: 'MANAGER (F & A)',
        colSpan: 4,
        styles: { halign: 'left', textColor: '#3c4b64', fontSize: 9 },
      },
    ],
    [
      {
        content: 'WEIGHT FREIGHT  Rs. \nR/P NO DATE',
        styles: { halign: 'left', height: 20, textColor: '#3c4b64', fontSize: 9 },
      },
      {
        content:
          'ACCTS. ASSTT                   BILL NO \n                                             DATE:',
        colSpan: 4,
        styles: { halign: 'left', textColor: '#3c4b64', fontSize: 9 },
      },
    ],
  ]
}
