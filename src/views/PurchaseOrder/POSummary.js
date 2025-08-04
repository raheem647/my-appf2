import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
  CBadge,
  CSpinner,
  CButton,
  CAccordion,
  CAccordionItem,
  CAccordionHeader,
  CAccordionBody,
} from '@coreui/react'
import { Link } from 'react-router-dom'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from 'src/helpers/commons/notifications'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'
import { useLocation } from 'react-router-dom'
import POTabs from 'src/widgets/tabs/POTabs'
import CIcon from '@coreui/icons-react'
import { cilList, cilCloudDownload } from '@coreui/icons'
import DataTable from 'src/widgets/DataTables/DataTable';
import RowCount from 'src/widgets/DataTables/RowCount';
import { wtRoundNumberToSpecifedDigits, wtFormatRoundedValue } from 'src/helpers/commons/utils'
import { PURCHASE_ORDER_CURRENCY_SYMBOL } from 'src/models/purchase_order'

const PurchaseOrderSummary = () => {
  const location = useLocation()
  const { state } = location
  const poId = state?.po_id
  const [loading, setLoading] = useState(true)
  const [summaryData, setSummaryData] = useState(null)
  const [error, setError] = useState(null)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [totalRecords, setTotalRecords] = useState(0)

  useEffect(() => {
    fetchSummaryData()
  }, [poId])

  const fetchSummaryData = () => {
    if (poId) {
      setLoading(true)
      setError(null)

      wtApiCall(
        `purchase_order_get_summary/${poId}`,
        {},
        'get',
        (response) => {
          try {
            const data = typeof response.data === 'string' ? JSON.parse(response.data) : response.data
            setSummaryData(data)
            setTotalRecords(data.attachments?.length || 0)
            setLoading(false)
          } catch (e) {
            console.error('JSON parse error:', e)
            lzNotifyErrorMessageFromResult('Failed to parse response')
            setError('Failed to parse response data')
            setLoading(false)
          }
        },
        (error) => {
          console.error('API error:', error)
          lzNotifyErrorMessageFromResult(error.message)
          setError(error.message)
          setLoading(false)
        },
      )
    } else {
      setLoading(false)
    }
  }

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case 1:
        return 'warning'
      case 2:
        return 'success'
      case 3:
        return 'danger'
      default:
        return 'secondary'
    }
  }

  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
  }

  if (loading) {
    return (
      <div className="d-flex justify-content-center align-items-center" style={{ height: '200px' }}>
        <CSpinner color="primary" />
      </div>
    )
  }

  if (error) {
    return (
      <CCard>
        <CCardBody>
          <div className="text-danger">Error loading purchase order summary: {error}</div>
        </CCardBody>
      </CCard>
    )
  }

  if (!summaryData) {
    return (
      <CCard>
        <CCardBody>
          <div>No summary data available</div>
        </CCardBody>
      </CCard>
    )
  }

  const {
    purchase_order = {},
    purchase_order_details = [],
    attachments = [],
    goods_received_notes = [],
    quotations = []
  } = summaryData

  // Calculate totals for the footer
  const calculateTotals = () => {
    let totals = {
      quantity: 0,
      totalPrice: 0,
      discount: 0,
      subTotal: 0,
      taxAmount: 0,
      netTotal: 0
    }

    purchase_order_details.forEach(detail => {
      totals.quantity += parseFloat(detail.quantity) || 0
      totals.totalPrice += parseFloat(detail.total_price) || 0
      totals.discount += parseFloat(detail.discount_amount) || 0
      totals.subTotal += parseFloat(detail.sub_total) || 0
      totals.taxAmount += parseFloat(detail.tax_amount) || 0
      totals.netTotal += parseFloat(detail.net_total) || 0
    })

    return totals
  }

  const totals = calculateTotals()

  const attachmentsColumns = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
    },
    {
      key: 'source_type_name',
      title: 'Type',
      dataIndex: 'source_type_name',
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (record) => (
        <a
          href={record.file_preview_path}
          download={record.name || record.file_name}
          className="btn btn-danger btn-sm rounded-pill text-white"
        >
          <CIcon icon={cilCloudDownload} />
        </a>
      ),
      sorter: false,
    },
  ]

  const grnColumns = [
    {
      key: 'code',
      title: 'GRN No.',
      dataIndex: 'code',
    },
    {
      key: 'status',
      title: 'Status',
      render: (record) => (
        <CBadge color={getStatusBadgeColor(record.status)}>
          {record.status_name}
        </CBadge>
      ),
    },
    {
      key: 'received_date',
      title: 'Received Date',
      dataIndex: 'received_date',
    },
    {
      key: 'vendor',
      title: 'Vendor',
      render: (record) => record.party?.name || 'N/A',
    },
    {
      key: 'created_by',
      title: 'Created By',
      render: (record) => record.created_by?.name || 'N/A',
    },
    {
      key: 'actions',
      title: 'Actions',
      render: (record) => (
        <a href={`/goods_recevied_note#view:${record.id}`} target="_blank" rel="noopener noreferrer">
          <CButton className="text-white btn-sm" color="success" shape="rounded-pill">
            <CIcon icon={cilList} />
          </CButton>
        </a>
      ),
      sorter: false,
    },
  ]

  const quotationColumns = [
    {
      key: 'id',
      title: 'ID',
      dataIndex: 'id',
    },
    {
      key: 'vendor',
      title: 'Vendor',
      render: (record) => record.party?.name || 'N/A',
    },
    {
      key: 'brand',
      title: 'Brand',
      render: (record) => record.item_brand?.name || 'N/A',
    },
    {
      key: 'price',
      title: 'Price',
      dataIndex: 'item_price',
    },
    {
      key: 'payment_terms',
      title: 'Payment Terms',
      dataIndex: 'payment_terms',
    },
    {
      key: 'quotation_through',
      title: 'Quotation Through',
      render: (record) =>
        record.quotation_through === 1 ? 'Whatsapp' :
          record.quotation_through === 2 ? 'Email' :
            record.quotation_through === 3 ? 'Hard Copy' : 'Unknown',
    },
  ]

  const numberToWords = (num) => {
    if (isNaN(num)) return 'Invalid Number';

    const ones = ['', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine'];
    const teens = ['Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
    const tens = ['', 'Ten', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];

    // Handle decimal part
    const decimalValue = Math.round((num - Math.floor(num)) * 100);
    let wholeValue = Math.floor(num);

    if (num === 0) return 'Zero';

    let result = '';

    if (wholeValue >= 10000000) {
      const crore = Math.floor(wholeValue / 10000000);
      result += numberToWords(crore) + ' Crore ';
      wholeValue = wholeValue % 10000000;
    }

    if (wholeValue >= 100000) {
      const lakh = Math.floor(wholeValue / 100000);
      result += numberToWords(lakh) + ' Lakh ';
      wholeValue = wholeValue % 100000;
    }

    if (wholeValue >= 1000) {
      const thousand = Math.floor(wholeValue / 1000);
      result += numberToWords(thousand) + ' Thousand ';
      wholeValue = wholeValue % 1000;
    }

    if (wholeValue >= 100) {
      const hundred = Math.floor(wholeValue / 100);
      result += ones[hundred] + ' Hundred ';
      wholeValue = wholeValue % 100;
    }

    if (wholeValue >= 20) {
      const ten = Math.floor(wholeValue / 10);
      result += tens[ten] + ' ';
      wholeValue = wholeValue % 10;
    } else if (wholeValue >= 10) {
      result += teens[wholeValue - 10] + ' ';
      wholeValue = 0;
    }

    if (wholeValue > 0) {
      result += ones[wholeValue] + ' ';
    }

    // Add decimal part if exists
    if (decimalValue > 0) {
      result += 'and ' + numberToWords(decimalValue) + ' Paisa';
    }

    return result.trim() + ' Only';
  };

  return (
    <>
      <POTabs tab_id={2} viewId={poId} />
      <CCard>
        <CCardHeader>
          <CCardTitle>
            Purchase Order Summary - {purchase_order.code}
            <CBadge color={getStatusBadgeColor(purchase_order.status)} className="ms-2">
              {purchase_order.status_name}
            </CBadge>
          </CCardTitle>
        </CCardHeader>
        <CCardBody>
          <h4 className="mb-4">Purchase Order Details</h4>
          <CRow className="mb-4 g-4">
            <CCol md={6}>
              <CCard className="shadow-sm border-light h-100">
                <CCardHeader className="bg-light">
                  <strong>Order Info</strong>
                </CCardHeader>
                <CCardBody>
                  <p><strong>PO Number:</strong> {purchase_order.code}</p>
                  <p><strong>PO Date:</strong> {purchase_order.po_date}</p>
                  <p><strong>Expected Receive Date:</strong> {purchase_order.expected_receive_date}</p>
                  <p><strong>Company:</strong><span style={{ color: 'blue', fontWeight: 'bold' }}> {purchase_order.company?.name || 'N/A'}</span></p>
                  <p><strong>Branch:</strong> <span style={{ color: 'blue' }}>{purchase_order.branch?.name || 'N/A'}</span></p>
                  <p><strong>Project:</strong><span style={{ color: 'blue' }}> {purchase_order.project?.name || 'N/A'}</span></p>
                </CCardBody>
              </CCard>
            </CCol>

            <CCol md={6}>
              <CCard className="shadow-sm border-light h-100">
                <CCardHeader className="bg-light">
                  <strong>Vendor Info</strong>
                </CCardHeader>
                <CCardBody>
                  <p ><strong>Name:</strong><span style={{ color: 'blue' }}> {purchase_order.party?.name || 'N/A'} </span></p>
                  <p><strong>NTN:</strong> <span style={{ color: 'blue' }}>{purchase_order.party?.ntn || 'N/A'}</span></p>
                  <p><strong>Contact Person:</strong> <span style={{ color: 'blue' }}>{purchase_order.party.contact_person || 'N/A'}</span></p>
                  <p><strong>Phone:</strong><span style={{ color: 'blue' }}> {purchase_order.party?.phone || 'N/A'} </span></p>
                  <p><strong>Billing Address:</strong> <span style={{ color: 'blue' }}>{purchase_order.party?.billing_address || 'N/A'} </span></p>
                </CCardBody>
              </CCard>
            </CCol>

            <CCol md={12}>
              <CCard className="shadow-sm border-light">
                <CCardHeader className="bg-light">
                  <strong>Order Detail Summary</strong>
                </CCardHeader>
                <CCardBody>
                  {purchase_order_details.length > 0 ? (
                    <div className="table-responsive">
                      <CTable striped bordered responsive className="mb-0">
                        <CTableHead>
                          <CTableRow>
                            <CTableHeaderCell style={{ textAlign: 'center', width: '2%' }}>S#</CTableHeaderCell>
                            <CTableHeaderCell style={{ textAlign: 'center', width: '10%' }}>Items</CTableHeaderCell>
                            <CTableHeaderCell style={{ textAlign: 'center', width: '8%' }}>Brands</CTableHeaderCell>
                            <CTableHeaderCell style={{ textAlign: 'center', width: '2%' }}>UOM</CTableHeaderCell>
                            <CTableHeaderCell style={{ textAlign: 'center', width: '5%' }}>Quantity</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '5%', textAlign: 'center' }}>Unit Price</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '5%', textAlign: 'center' }}>Total Price</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '5%', textAlign: 'center' }}>Discount Amount</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '5%', textAlign: 'center' }}>Sub Total</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '8%', textAlign: 'center' }}>Tax Head</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '5%', textAlign: 'center' }}>Tax Amount</CTableHeaderCell>
                            <CTableHeaderCell style={{ width: '5%', textAlign: 'center' }}>Net Total</CTableHeaderCell>
                          </CTableRow>
                        </CTableHead>
                        <CTableBody>
                          {purchase_order_details.map((detail, index) => (
                            <CTableRow key={index}>
                              <CTableDataCell style={{ textAlign: 'center' }}>{index + 1}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{detail.item_name}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{detail.item_brand?.name || 'N/A'}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{detail.item_unit?.name || 'N/A'}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{wtRoundNumberToSpecifedDigits(detail.quantity)}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{wtFormatRoundedValue(detail.unit_price, PURCHASE_ORDER_CURRENCY_SYMBOL)}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{wtFormatRoundedValue(detail.total_price, PURCHASE_ORDER_CURRENCY_SYMBOL)}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{wtFormatRoundedValue(detail.discount_amount, PURCHASE_ORDER_CURRENCY_SYMBOL)}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{wtFormatRoundedValue(detail.sub_total, PURCHASE_ORDER_CURRENCY_SYMBOL)}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{detail.tax_head?.name || 'N/A'}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{wtFormatRoundedValue(detail.tax_amount, PURCHASE_ORDER_CURRENCY_SYMBOL)}</CTableDataCell>
                              <CTableDataCell style={{ textAlign: 'center' }}>{wtFormatRoundedValue(detail.net_total, PURCHASE_ORDER_CURRENCY_SYMBOL)}</CTableDataCell>
                            </CTableRow>
                          ))}
                        </CTableBody>
                        <tfoot>
                          <tr>
                            <th colSpan={4} style={{ textAlign: 'center' }}>Total</th>
                            <th style={{ textAlign: 'center', color: 'blue' }}>{wtRoundNumberToSpecifedDigits(totals.quantity)}</th>
                            <th></th>
                            <th style={{ textAlign: 'center', color: 'blue' }}>{wtFormatRoundedValue(totals.totalPrice, PURCHASE_ORDER_CURRENCY_SYMBOL)}</th>
                            <th style={{ textAlign: 'center', color: 'blue' }}>{wtFormatRoundedValue(totals.discount, PURCHASE_ORDER_CURRENCY_SYMBOL)}</th>
                            <th style={{ textAlign: 'center', color: 'blue' }}>{wtFormatRoundedValue(totals.subTotal, PURCHASE_ORDER_CURRENCY_SYMBOL)}</th>
                            <th></th>
                            <th style={{ textAlign: 'center', color: 'blue' }}>{wtFormatRoundedValue(totals.taxAmount, PURCHASE_ORDER_CURRENCY_SYMBOL)}</th>
                            <th style={{ textAlign: 'center', color: 'blue' }}>{wtFormatRoundedValue(totals.netTotal, PURCHASE_ORDER_CURRENCY_SYMBOL)}</th>
                          </tr>
                          <tr>
                            <td colSpan={2} style={{ fontWeight: 'bold', textAlign: 'center' }}>
                              Amount In Words
                            </td>
                            <td colSpan={10} style={{ color: 'blue' }}>
                              {numberToWords(totals.netTotal)} {PURCHASE_ORDER_CURRENCY_SYMBOL}
                            </td>
                          </tr>
                        </tfoot>
                      </CTable>
                    </div>
                  ) : (
                    <p>No order details found.</p>
                  )}
                </CCardBody>
              </CCard>
            </CCol>
            <CCol md={6}>
              <CCard className="shadow-sm border-light h-100">
                <CCardHeader className="bg-light">
                  <strong>Financial Summary</strong>
                </CCardHeader>
                <CCardBody>
                  <p><strong>Total Price:</strong> {wtRoundNumberToSpecifedDigits(purchase_order.total_item_amount)}</p>
                  <p><strong>Total Discount:</strong> {wtRoundNumberToSpecifedDigits(purchase_order.total_discount)}</p>
                  <p><strong>Total Tax:</strong> {wtRoundNumberToSpecifedDigits(purchase_order.total_tax)}</p>
                  <p><strong>Grand Total:</strong> <CBadge color="primary">{wtRoundNumberToSpecifedDigits(purchase_order.grand_total)}</CBadge></p>
                </CCardBody>
              </CCard>
            </CCol>
            <CCol md={6}>
              <CCard className="shadow-sm border-light h-100">
                <CCardHeader className="bg-light">
                  <strong>Terms And Condition</strong>
                </CCardHeader>
                <CCardBody>
                  <p><strong></strong> {purchase_order.terms_and_condition || 'N/A'}</p>
                </CCardBody>
              </CCard>
            </CCol>
            <CCol md={12}>
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  padding: '10px',
                }}
              >
                <div style={{ textAlign: 'center' }}>
                  <div
                    style={{
                      fontWeight: 'bold',
                      color: 'blue',
                      borderBottom: '2px solid black',
                      width: '250px',
                      textAlign: 'center',
                    }}
                  >
                    {purchase_order.created_by?.name || 'N/A'}
                  </div>
                  <div style={{ color: 'black', fontWeight: 'bold', fontSize: '1' }}>
                    Prepared By
                  </div>
                  <div style={{ color: 'blue', fontWeight: 'bold', fontSize: '1' }}>
                    {wtGetDateTimeFormat(purchase_order.created_at)}
                  </div>
                </div>

                {purchase_order.approved_by && (
                  <div style={{ textAlign: 'center' }}>
                    <div
                      style={{
                        fontWeight: 'bold',
                        color: 'blue',
                        borderBottom: '2px solid black',
                        width: '250px',
                        textAlign: 'center',
                      }}
                    >
                      {purchase_order.approved_by.name}
                    </div>
                    <div style={{ color: 'black', fontWeight: 'bold', fontSize: '1' }}>
                      Approved By
                    </div>
                    <div style={{ color: 'blue', fontWeight: 'bold', fontSize: '1' }}>
                      {wtGetDateTimeFormat(purchase_order.approved_at)}
                    </div>
                  </div>
                )}
              </div>
            </CCol>



          </CRow>

          <h4 className="mb-4">Related Quotations</h4>
          {quotations.length > 0 ? (
            <CAccordion className="mb-5">
              {quotations.map((itemGroup) => (
                <CAccordionItem key={itemGroup.item?.id} itemKey={itemGroup.item?.id}>
                  <CAccordionHeader>
                    Item: {itemGroup.item?.name} ({itemGroup.quotations?.length || 0} quotations)
                  </CAccordionHeader>
                  <CAccordionBody>
                    <DataTable
                      data={itemGroup.quotations || []}
                      columns={quotationColumns}
                      pageSize={pageSize}
                      totalRecords={itemGroup.quotations?.length || 0}
                      onTableChange={onTableChange}
                      isLoading={false}
                      currentPage={currentPage}
                    />
                    <RowCount
                      displayFromCount={1}
                      displayToCount={itemGroup.quotations?.length || 0}
                      totalRecords={itemGroup.quotations?.length || 0}
                    />
                  </CAccordionBody>
                </CAccordionItem>
              ))}
            </CAccordion>
          ) : (
            <div className="text-muted mb-5">No quotations found for this purchase order</div>
          )}

          <h4 className="mb-4">Goods Received Notes</h4>
          <DataTable
            data={goods_received_notes}
            columns={grnColumns}
            pageSize={pageSize}
            totalRecords={goods_received_notes.length}
            onTableChange={onTableChange}
            isLoading={false}
            currentPage={currentPage}
          />
          <RowCount
            displayFromCount={1}
            displayToCount={goods_received_notes.length}
            totalRecords={goods_received_notes.length}
          />

          <h4 className="mb-4 mt-5">Attachments</h4>
          <DataTable
            data={attachments}
            columns={attachmentsColumns}
            pageSize={pageSize}
            totalRecords={attachments.length}
            onTableChange={onTableChange}
            isLoading={false}
            currentPage={currentPage}
          />
          <RowCount
            displayFromCount={1}
            displayToCount={attachments.length}
            totalRecords={attachments.length}
          />
        </CCardBody>
      </CCard>
    </>
  )
}

export default PurchaseOrderSummary
