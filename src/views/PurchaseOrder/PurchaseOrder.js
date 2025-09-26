import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import {
  cilCheck,
  cilFile,
  cilList,
  cilPencil,
  cilArrowThickRight,
  cilTrash,
  cilX,
} from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import SaleOrderPDF from 'src/PDF/SaleOrderPDF'
// import PurchaseOrderPdf from 'src/PDF/PurchaseOrderPdf'

import { useNavigate } from 'react-router-dom'
import {
  PURCHASE_ORDER_CURRENCY_SYMBOL,
  PURCHASE_ORDER_STATUS_APPROVED,
  PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS,
  PURCHASE_ORDER_STATUS_JUST_PLACED,
  PURCHASE_ORDER_STATUS_NAME,
  PURCHASE_ORDER_STATUS_CANCELLED,
} from 'src/models/purchase_order'
// import { GoodsReceivedNoteForm } from '../GoodsReceivedNote/Form'
import GoodsReceivedNoteForm from 'src/views/GoodsReceivedNote/Form'
import PurchesOrderTab from 'src/widgets/tabs/PurchaseOrderTabs'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import numberToWords from 'number-to-words'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'
import PurchaseOrderPdf from 'src/PDF/PurchaseOrderPdf'

export default function PurchaseOrder() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('purchase_order', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [projects, setProjects] = useState([])
  const [customers, setCustomers] = useState([])
  const [InternalRequisition, setInternalRequisition] = useState([])

  const navigate = useNavigate()

  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterCustomerId, setFilterCustomerId] = useState(0)
  const [filterCustomerName, setFilterCustomerName] = useState('')
  const [filterProjectId, setFilterProjectId] = useState(0)
  const [filterProjectName, setFilterProjectName] = useState('')
  const [filtertotalItemAmount, setFiltertotalItemAmount] = useState('')
  const [filtertotalDiscount, setFiltertotalDiscount] = useState('')
  const [filtertotalTax, setFiltertotalTax] = useState('')
  const [filterGrandTotal, setFilterGrandTotal] = useState('')
  const [filterCode, setFilterCode] = useState('')
  const [FilterExpectedDate, setFilterExpectedDate] = useState('')
  const [filterStatus, setFilterStatus] = useState([])
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

const getPdfData = (id, is_supplier) => {
    wtApiCall(
      'purchase_order/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        PurchaseOrderPdf(data,is_supplier)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  //handling pagination and sorting
  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }


  const getData = (page = '', size = '', sorter = { order: 'descend', columnKey: 'created_at' }) => {
    setIsLoading(true)
    if (Object.keys(sorter).length === 0 || sorter === null) {
      sorter = { order: 'descend', columnKey: 'created_at' };
    }
    const pageIndex = typeof page === 'number' ? page : parseInt(page, 10) || currentPage
    wtApiCall(
      'purchase_order',
      {
        _page_index: pageIndex,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        project: filterProjectName,
        party_id: filterCustomerId,
        code: filterCode,
        status: filterStatus,
        branch_id: filterBranchId,
        total_item_amount: filtertotalItemAmount,
        total_discount: filtertotalDiscount,
        total_tax: filtertotalTax,
        grand_total: filterGrandTotal,
        expected_date: FilterExpectedDate,
      },
      'get',
      (response) => {
        setData(response.data.data)
        setTotalRecords(response.data.total)
        setDisplayFromCount(response.data.from)
        setDisplayToCount(response.data.to)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    if (key === 'project_id') {
      setFilterProjectId(val.value)
      setFilterProjectName(val.label)
    }
    if (key === 'customer_id') {
      setFilterCustomerId(val.value)
      setFilterCustomerName(val.label)
    }

    if (key === 'status') {
      setFilterStatus(val)
    }
  }

  const handleStatus = (status, id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'purchase_order/status/' + id,
        {
          _action: 'status',
          status: status,
        },
        'put',
        (response) => {
          lzNotifySuccessMessage(response.data)
          onClose()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }

  const handleShowGrn = (val) => {
    navigate('/goods_recevied_note#add:1', {
      state: {
        selectedBranchId: val.branch.id,
        selectedBranch: val.branch.name,
        selectedPurchaseOrderId: val.id,
        selectedPurchaseOrder: val.code,
      },
    })
  }

  // data Table columns
  const columns = [
    {
      key: 'code',
      title: () => {
        return (
          <div>
            PO#
            {filterCode && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCode}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'code',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      defaultSortOrder: 'descend',
      ...getColumnSearchProps('code', filterCode, setFilterCode, getData),
    },
    {
      key: 'branch_id',
      title: () => {
        return (
          <div>
            Branch
            {filterBranchName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBranchName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.branch.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'branch_id',
        branches,
        changeValues,
        'Select Company Branch',
        getData,
      ),
    },

    {
      key: 'party',
      title: () => {
        return (
          <div>
            Vendor
            {filterCustomerName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCustomerName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'party',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.party.name,
      ...getDropdownSearchProps('customer_id', customers, changeValues, 'Select Vendor', getData),
    },

    {
      key: 'project',
      title: () => {
        return (
          <div>
            Project
            {filterProjectName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterProjectName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'project',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.project.name,
      ...getColumnSearchProps('project', filterProjectName, setFilterProjectName, getData),
    },
    {
      key: 'expected_receive_date',
      title: () => {
        return (
          <div>
            Expected Date
            {FilterExpectedDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterExpectedDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'expected_receive_date',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'expected_receive_date',
        FilterExpectedDate,
        setFilterExpectedDate,
        getData,
      ),
    },

    {
      key: 'total_item_amount',
      title: () => {
        return (
          <div>
            Total Price
            {filtertotalItemAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filtertotalItemAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_item_amount',
      render: (total_item_amount) =>
        wtFormatRoundedValue(total_item_amount, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'total_item_amount',
        filtertotalItemAmount,
        setFiltertotalItemAmount,
        getData,
      ),
    },

    {
      key: 'total_discount',
      title: () => {
        return (
          <div>
            Total Discount
            {filtertotalDiscount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filtertotalDiscount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_discount',
      render: (total_discount) =>
        wtFormatRoundedValue(total_discount, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3),
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps(
        'total_discount',
        filtertotalDiscount,
        setFiltertotalDiscount,
        getData,
      ),
    },
    {
      key: 'total_tax',
      title: () => {
        return (
          <div>
            Total Tax
            {filtertotalTax && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filtertotalTax}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_tax',
      render: (total_tax) => wtFormatRoundedValue(total_tax, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3),
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps('total_tax', filtertotalTax, setFiltertotalTax, getData),
    },

    {
      key: 'grand_total',
      title: () => {
        return (
          <div>
            Grand Total
            {filterGrandTotal && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterGrandTotal}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'grand_total',
      render: (grand_total) => (
        <span style={{ color: 'blue' }}>
          {wtFormatRoundedValue(grand_total, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}
        </span>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps('grand_total', filterGrandTotal, setFilterGrandTotal, getData),
    },

    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
            {filterStatus.length > 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "{filterStatus.map((item) => PURCHASE_ORDER_STATUS_NAME[item] + ',')}"
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (status) => PURCHASE_ORDER_STATUS_NAME[status],
      ...getCheckboxFilterProps(
        'status',
        PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS,
        filterStatus,
        changeValues,
        getData,
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Purchase Order') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ view: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Purchase Order') && (
              <CButton
                color="primary"
                shape="rounded-pill"
                className="text-white btn-sm"
                onClick={() =>
                  Base.setHashAction({ edit: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Purchase Order') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('purchase_order', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {record.status === PURCHASE_ORDER_STATUS_APPROVED &&
              Base.hasRights('Cancel Purchase Order') && (
                <CButton
                  color="danger"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  onClick={() => handleStatus(PURCHASE_ORDER_STATUS_CANCELLED, record.id)}
                  title="Cancel Purchase Order"
                >
                  <CIcon icon={cilX} />
                </CButton>
              )}
            {record.status === PURCHASE_ORDER_STATUS_JUST_PLACED &&
              Base.hasRights('Approve Purchase Order') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  title="Approve Order"
                  onClick={() => handleStatus(PURCHASE_ORDER_STATUS_APPROVED, record.id)}
                >
                  <CIcon icon={cilCheck} />
                </CButton>
              )}

            {record.status === PURCHASE_ORDER_STATUS_APPROVED && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="info"
                onClick={() => handleShowGrn(record)}
              >
                <CIcon icon={cilArrowThickRight} />
              </CButton>
            )}

            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="warning"
              onClick={() => getPdfData(record.id, false)}
            >
              <CIcon icon={cilFile} />
            </CButton>

            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="info"
              title="Supplier"
              onClick={() => getPdfData(record.id, true)}
            >
              <CIcon icon={cilFile} />
            </CButton>
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData(
      'branches,projects,vendors,internal_requisition',
      {},
      [setBranches, setProjects, setCustomers, setInternalRequisition],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'created_at' })

  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          customers={customers}
          reloadCustomers={() => Base.dropdownData('customers', {}, [setCustomers], 1)}
          InternalRequisition={InternalRequisition}
          reloadInternalRequisition={() =>
            Base.dropdownData('internal_requisition', {}, [setInternalRequisition], 1)
          }
          handleStatus={handleStatus}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          customers={customers}
          reloadCustomers={() => Base.dropdownData('customers', {}, [setCustomers], 1)}
          InternalRequisition={InternalRequisition}
          reloadInternalRequisition={() =>
            Base.dropdownData('internal_requisition', {}, [setInternalRequisition], 1)
          }
          handleStatus={handleStatus}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          viewOnly={viewId}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          customers={customers}
          reloadCustomers={() => Base.dropdownData('customers', {}, [setCustomers], 1)}
          InternalRequisition={InternalRequisition}
          reloadInternalRequisition={() =>
            Base.dropdownData('internal_requisition', {}, [setInternalRequisition], 1)
          }
          handleStatus={handleStatus}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <>
          <PurchesOrderTab tab_id={1} />
          <CRow>
            <CCol md="12">
              <CCard className="card-dark">
                <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                  <CCardTitle className="text-white">Purchase Orders</CCardTitle>
                </CCardHeader>
                <CCardBody>
                  <CRow>
                    <CCol md={12}>
                      {Base.hasRights('Add Purchase Order') && (
                        <CButton
                          color="success"
                          className="text-white"
                          style={{ float: 'right' }}
                          onClick={() =>
                            Base.setHashAction({ add: 1 }, (value) =>
                              setParams((prev) => ({ ...prev, ...value })),
                            )
                          }
                        >
                          Add New
                        </CButton>
                      )}
                    </CCol>
                  </CRow>
                  <br />
                  <DataTable
                    data={data}
                    columns={columns}
                    pageSize={pageSize}
                    totalRecords={totalRecords}
                    onTableChange={onTableChange}
                    isLoading={isLoading}
                    currentPage={currentPage}
                  />
                  <RowCount
                    displayFromCount={displayFromCount}
                    displayToCount={displayToCount}
                    totalRecords={totalRecords}
                  />
                </CCardBody>
              </CCard>
            </CCol>
          </CRow>
        </>
      )}
    </>
  )
}
