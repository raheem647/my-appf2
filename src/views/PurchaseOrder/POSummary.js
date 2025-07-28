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
import { cilCheck, cilArrowThickRight, cilFile, cilList, cilPencil, cilTrash, cilX, cilCloudDownload } from '@coreui/icons'
import DataTable from 'src/widgets/DataTables/DataTable';
import RowCount from 'src/widgets/DataTables/RowCount';
import { wtRoundNumberToSpecifedDigits } from 'src/helpers/commons/utils'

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

  if (summaryData) {
    // This ensures we only set it once when we get the data
    if (totalRecords === 0 && summaryData.attachments) {
      setTotalRecords(summaryData.attachments.length)
    }
  }

  const { purchase_order, attachments, goods_received_notes, quotations } = summaryData
  const attachmentsColumns = [
    {
      key: 'name',
      title: 'Name',
      dataIndex: 'name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'source_type_name',
      title: 'Type',
      dataIndex: 'source_type_name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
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
  ];

  const grnColumns = [
    {
      key: 'code',
      title: 'GRN No.',
      dataIndex: 'code',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'status',
      title: 'Status',
      render: (record) => (
        <CBadge color={getStatusBadgeColor(record.status)}>
          {record.status_name}
        </CBadge>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'received_date',
      title: 'Received Date',
      dataIndex: 'received_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'vendor',
      title: 'Vendor',
      render: (record) => record.party.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'created_by',
      title: 'Created By',
      render: (record) => record.created_by.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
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
  ];
  const quotationColumns = [
    {
      key: 'id',
      title: 'ID',
      dataIndex: 'id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'vendor',
      title: 'Vendor',
      render: (record) => record.party.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'brand',
      title: 'Brand',
      render: (record) => record.item_brand?.name || 'N/A',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'price',
      title: 'Price',
      dataIndex: 'item_price',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'payment_terms',
      title: 'Payment Terms',
      dataIndex: 'payment_terms',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'quotation_through',
      title: 'Quotation Through',
      render: (record) =>
        record.quotation_through === 1 ? 'Whatsapp' :
          record.quotation_through === 2 ? 'Email' :
            record.quotation_through === 3 ? 'Hard Copy' : 'Unknown',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
  ];

  const onTableChange = (pagination, filter, sorter) => {
    if (!summaryData?.attachments) return; // Early return if no data

    const current_page = pagination.current;
    const Size = pagination.pageSize;
    setPageSize(Size);
    setCurrentPage(current_page);
    // You can implement sorting logic here if needed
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
          {/* Basic Information Section */}
          <h4 className="mb-4">Purchase Order Details</h4>
          <CRow className="mb-4 g-4">
            {/* First Row */}
            <CCol md={6}>
              <CCard className="shadow-sm border-light h-100">
                <CCardHeader className="bg-light">
                  <strong>Order Info</strong>
                </CCardHeader>
                <CCardBody>
                  <p><strong>PO Number:</strong> {purchase_order.code}</p>
                  <p><strong>PO Date:</strong> {purchase_order.po_date}</p>
                  <p><strong>Expected Receive Date:</strong> {purchase_order.expected_receive_date}</p>
                  <p><strong>Branch:</strong> {purchase_order.branch.name}</p>
                  <p><strong>Project:</strong> {purchase_order.project?.name || 'N/A'}</p>
                </CCardBody>
              </CCard>
            </CCol>

            <CCol md={6}>
              <CCard className="shadow-sm border-light h-100">
                <CCardHeader className="bg-light">
                  <strong>Vendor Info</strong>
                </CCardHeader>
                <CCardBody>
                  <p><strong>Vendor:</strong> {purchase_order.party.name}</p>
                  <p><strong>Contact Person:</strong> {purchase_order.contact_person}</p>
                  <p><strong>Phone:</strong> {purchase_order.party.phone}</p>
                </CCardBody>
              </CCard>
            </CCol>

            {/* Second Row */}
            <CCol md={6}>
              <CCard className="shadow-sm border-light">
                <CCardHeader className="bg-light">
                  <strong>Financial Summary</strong>
                </CCardHeader>
                <CCardBody>
                  <p><strong>Total Items:</strong> {wtRoundNumberToSpecifedDigits(purchase_order.total_item_amount)}</p>
                  <p><strong>Total Discount:</strong> {wtRoundNumberToSpecifedDigits(purchase_order.total_discount)}</p>
                  <p><strong>Total Tax:</strong> {wtRoundNumberToSpecifedDigits(purchase_order.total_tax)}</p>
                  <p><strong>Grand Total:</strong> <CBadge color="primary">{wtRoundNumberToSpecifedDigits(purchase_order.grand_total)}</CBadge></p>
                </CCardBody>
              </CCard>
            </CCol>

            <CCol md={6}>
              <CCard className="shadow-sm border-light">
                <CCardHeader className="bg-light">
                  <strong>Audit Trail</strong>
                </CCardHeader>
                <CCardBody>
                  <p><strong>Created By:</strong> {purchase_order.created_by.name} on {wtGetDateTimeFormat(purchase_order.created_at)}</p>
                  {purchase_order.approved_by && (
                    <p><strong>Approved By:</strong> {purchase_order.approved_by.name} on {wtGetDateTimeFormat(purchase_order.approved_at)}</p>
                  )}
                </CCardBody>
              </CCard>
            </CCol>
          </CRow>




          {/* Quotations Section */}
          <h4 className="mb-4">Related Quotations</h4>
          {quotations.length > 0 ? (
            <CAccordion className="mb-5">
              {quotations.map((itemGroup) => (
                <CAccordionItem key={itemGroup.item.id} itemKey={itemGroup.item.id}>
                  <CAccordionHeader>
                    Item: {itemGroup.item.name} ({itemGroup.quotations.length} quotations)
                  </CAccordionHeader>
                  <CAccordionBody>
                    <DataTable
                      data={itemGroup.quotations}
                      columns={quotationColumns}
                      pageSize={pageSize}
                      totalRecords={itemGroup.quotations.length}
                      onTableChange={onTableChange}
                      isLoading={false}
                      currentPage={currentPage}
                    />
                    <RowCount
                      displayFromCount={1}
                      displayToCount={itemGroup.quotations.length}
                      totalRecords={itemGroup.quotations.length}
                    />
                  </CAccordionBody>
                </CAccordionItem>
              ))}
            </CAccordion>
          ) : (
            <div className="text-muted mb-5">No quotations found for this purchase order</div>
          )}

          {/* GRNs Section */}
          <h4 className="mb-4">Goods Received Notes</h4>
          <>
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
          </>

          {/* Attachments Section */}
          <h4 className="mb-4">Attachments</h4>
          <>
            <DataTable
              data={attachments}
              columns={attachmentsColumns}
              pageSize={pageSize}
              totalRecords={totalRecords}
              onTableChange={onTableChange}
              isLoading={false}
              currentPage={currentPage}
            />
            <RowCount
              displayFromCount={1}
              displayToCount={attachments.length}
              totalRecords={attachments.length}
            />
          </>
        </CCardBody>
      </CCard>
    </>
  )
}

export default PurchaseOrderSummary
