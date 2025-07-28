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

const PurchaseOrderSummary = () => {
  const location = useLocation()
  const { state } = location
  const poId = state?.po_id
  const [loading, setLoading] = useState(true)
  const [summaryData, setSummaryData] = useState(null)
  const [error, setError] = useState(null)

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
          console.log('Raw response:', response) // Add this
          try {
            // If response.data is already parsed, you might not need this
            const data =
              typeof response.data === 'string' ? JSON.parse(response.data) : response.data
            setSummaryData(data)
            setLoading(false)
          } catch (e) {
            console.error('JSON parse error:', e)
            console.error('Response data:', response.data)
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
        return 'warning' // Just placed
      case 2:
        return 'success' // Approved
      case 3:
        return 'danger' // Cancelled
      default:
        return 'secondary'
    }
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

  const { purchase_order, attachments, goods_received_notes, quotations } = summaryData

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
          {/* Basic Information Section */}
          <h4 className="mb-4">Purchase Order Details</h4>
          <CRow className="mb-5">
            <CCol md={6}>
              <CTable bordered responsive>
                <CTableBody>
                  <CTableRow>
                    <CTableHeaderCell width="30%">PO Number</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.code}</CTableDataCell>
                  </CTableRow>
                  <CTableRow>
                    <CTableHeaderCell>PO Date</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.po_date}</CTableDataCell>
                  </CTableRow>
                  <CTableRow>
                    <CTableHeaderCell>Expected Receive Date</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.expected_receive_date}</CTableDataCell>
                  </CTableRow>
                  <CTableRow>
                    <CTableHeaderCell>Branch</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.branch.name}</CTableDataCell>
                  </CTableRow>
                  <CTableRow>
                    <CTableHeaderCell>Project</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.project?.name || 'N/A'}</CTableDataCell>
                  </CTableRow>
                </CTableBody>
              </CTable>
            </CCol>

            <CCol md={6}>
              <CTable bordered responsive>
                <CTableBody>
                  <CTableRow>
                    <CTableHeaderCell width="30%">Vendor</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.party.name}</CTableDataCell>
                  </CTableRow>
                  <CTableRow>
                    <CTableHeaderCell>Contact Person</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.contact_person}</CTableDataCell>
                  </CTableRow>
                  <CTableRow>
                    <CTableHeaderCell>Phone</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.party.phone}</CTableDataCell>
                  </CTableRow>
                </CTableBody>
              </CTable>

              <CTable bordered responsive className="mt-4">
                <CTableBody>
                  <CTableRow>
                    <CTableHeaderCell width="30%">Total Items</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.total_item_amount}</CTableDataCell>
                  </CTableRow>
                  <CTableRow>
                    <CTableHeaderCell>Total Discount</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.total_discount}</CTableDataCell>
                  </CTableRow>
                  <CTableRow>
                    <CTableHeaderCell>Total Tax</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.total_tax}</CTableDataCell>
                  </CTableRow>
                  <CTableRow>
                    <CTableHeaderCell>Grand Total</CTableHeaderCell>
                    <CTableDataCell>{purchase_order.grand_total}</CTableDataCell>
                  </CTableRow>
                </CTableBody>
              </CTable>
            </CCol>

            <CCol md={12} className="mt-4">
              <CTable bordered responsive>
                <CTableBody>
                  <CTableRow>
                    <CTableHeaderCell width="30%">Created</CTableHeaderCell>
                    <CTableDataCell>
                      {purchase_order.created_by.name} on{' '}
                      {wtGetDateTimeFormat(purchase_order.created_at)}
                    </CTableDataCell>
                  </CTableRow>
                  {purchase_order.approved_by && (
                    <CTableRow>
                      <CTableHeaderCell>Approved</CTableHeaderCell>
                      <CTableDataCell>
                        {purchase_order.approved_by.name} on{' '}
                        {wtGetDateTimeFormat(purchase_order.approved_at)}
                      </CTableDataCell>
                    </CTableRow>
                  )}
                </CTableBody>
              </CTable>
            </CCol>
          </CRow>

          {/* Quotations Section */}
          <h4 className="mb-4">Related Quotations</h4>
          {quotations.length > 0 ? (
            <CTable striped hover responsive className="mb-5">
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>ID</CTableHeaderCell>
                  <CTableHeaderCell>Vendor</CTableHeaderCell>
                  <CTableHeaderCell>Brand</CTableHeaderCell>
                  <CTableHeaderCell>Price</CTableHeaderCell>
                  <CTableHeaderCell>Payment Terms</CTableHeaderCell>
                  <CTableHeaderCell>Quotation Through</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {quotations.map((quote) => (
                  <CTableRow key={quote.id}>
                    <CTableDataCell>{quote.id}</CTableDataCell>
                    <CTableDataCell>{quote.party.name}</CTableDataCell>
                    <CTableDataCell>{quote.item_brand?.name || 'N/A'}</CTableDataCell>
                    <CTableDataCell>{quote.item_price}</CTableDataCell>
                    <CTableDataCell>{quote.payment_terms}</CTableDataCell>
                    <CTableDataCell>
                      {quote.quotation_through === 1
                        ? 'Whatsapp'
                        : quote.quotation_through === 2
                          ? 'Email'
                          : quote.quotation_through === 3
                            ? 'Hard Copy'
                            : 'Unknown'}
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          ) : (
            <div className="text-muted mb-5">No quotations found for this purchase order</div>
          )}

          {/* GRNs Section */}
          <h4 className="mb-4">Goods Received Notes</h4>
          {goods_received_notes.length > 0 ? (
            <CTable striped hover responsive className="mb-5">
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>GRN No.</CTableHeaderCell>
                  <CTableHeaderCell>Status</CTableHeaderCell>
                  <CTableHeaderCell>Received Date</CTableHeaderCell>
                  <CTableHeaderCell>Vendor</CTableHeaderCell>
                  <CTableHeaderCell>Created By</CTableHeaderCell>
                  <CTableHeaderCell>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {goods_received_notes.map((grn) => (
                  <CTableRow key={grn.id}>
                    <CTableDataCell>{grn.code}</CTableDataCell>
                    <CTableDataCell>
                      <CBadge color={getStatusBadgeColor(grn.status)}>{grn.status_name}</CBadge>
                    </CTableDataCell>
                    <CTableDataCell>{grn.received_date}</CTableDataCell>
                    <CTableDataCell>{grn.party.name}</CTableDataCell>
                    <CTableDataCell>{grn.created_by.name}</CTableDataCell>
                    <CTableDataCell>
                      <a href={`/goods_recevied_note#view:${grn.id}`} target="_blank" rel="noopener noreferrer">
                        <CButton color="info" size="sm">
                          View
                        </CButton>
                      </a>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          ) : (
            <div className="text-muted mb-5">No GRNs found for this purchase order</div>
          )}

          {/* Attachments Section */}
          <h4 className="mb-4">Attachments</h4>
          {attachments.length > 0 ? (
            <CTable striped hover responsive>
              <CTableHead>
                <CTableRow>
                  <CTableHeaderCell>Name</CTableHeaderCell>
                  <CTableHeaderCell>Type</CTableHeaderCell>
                  <CTableHeaderCell>Actions</CTableHeaderCell>
                </CTableRow>
              </CTableHead>
              <CTableBody>
                {attachments.map((file) => (
                  <CTableRow key={file.id}>
                    <CTableDataCell>{file.name}</CTableDataCell>
                    <CTableDataCell>{file.source_type_name}</CTableDataCell>
                    <CTableDataCell>
                      <a
                        href={file.file_preview_path}  // Use the full URL from API response
                        download={file.name || file.file_name}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                      >
                        Download
                      </a>
                    </CTableDataCell>
                  </CTableRow>
                ))}
              </CTableBody>
            </CTable>
          ) : (
            <div className="text-muted">No attachments found for this purchase order</div>
          )}
        </CCardBody>
      </CCard>
    </>
  )
}

export default PurchaseOrderSummary
