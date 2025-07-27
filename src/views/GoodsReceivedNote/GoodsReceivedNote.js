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
import { cilCheck, cilArrowThickRight, cilFile, cilList, cilPencil, cilTrash, cilX } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'
import {
  PURCHASE_ORDER_STATUS_APPROVED,
  PURCHASE_ORDER_STATUS_CANCELLED,
  PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS,
  PURCHASE_ORDER_STATUS_JUST_PLACED,
  PURCHASE_ORDER_STATUS_NAME,
} from 'src/models/purchase_order'
// import { GoodsReceivedNotePDF } from 'src/PDF/GoodsReceivedNotePDF'
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import PurchesOrderTab from 'src/widgets/tabs/PurchaseOrderTabs'
export default function GoodsReceivedNote({ purchase_order_id }) {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('goods_received_note', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [projects, setProjects] = useState([])
  const [customers, setCustomers] = useState([])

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
  const [filterDescription, setFilterDescription] = useState('')
  const [filterStatus, setFilterStatus] = useState([])
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const location = useLocation()

  const navigate = useNavigate()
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

  // const getPdfData = (id) => {
  //   wtApiCall(
  //     'goods_recevied_note/' + id,
  //     {},
  //     'get',
  //     (response) => {
  //       const { data } = response
  //       GoodsReceivedNotePDF(data)
  //     },
  //     (error) => {
  //       lzNotifyErrorMessageFromResult(error)
  //     },
  //   )
  // }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'goods_received_note',
      {
        _page_index: page ? page : currentPage,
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
        purchase_order_id: purchase_order_id,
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
        'goods_received_note/status/' + id,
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

  const handleShowPayment = (val) => {
    navigate('/purchase_order_payments#add:1', {
      state: {
        selectedBranchId: val.branch.id,
        selectedBranch: val.branch.name,
        selectedPurchaseOrderId: val.purchase_order.id,
        selectedPurchaseOrder: val.purchase_order.code,
        selectedGRNId: val.id,
        selectedGRN: val.code,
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
            GRN#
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
            Customer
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
      // sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.party.name,
      ...getDropdownSearchProps('customer_id', customers, changeValues, 'Select Customer', getData),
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
      // sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.project.name,
      ...getColumnSearchProps('project', filterProjectName, setFilterProjectName, getData),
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
            {Base.hasRights('View Goods Received Note') && (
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
            {!purchase_order_id && (
              <>
                {Base.hasRights('Edit Goods Received Note') && (
                  <CButton
                    color="primary"
                    shape="rounded-pill"
                    className="text-white btn-sm"
                    onClick={() =>
                      Base.setHashAction({ edit: record.id }, (value) =>
                        setParams((prev) => ({ ...prev, ...value }))
                      )
                    }
                  >
                    <CIcon icon={cilPencil} />
                  </CButton>
                )}

                {Base.hasRights('Delete Goods Received Note') && (
                  <CButton
                    className="text-white btn-sm"
                    shape="rounded-pill"
                    color="danger"
                    onClick={() => Base.deleteData('goods_received_note', record.id, getData)}
                  >
                    <CIcon icon={cilTrash} />
                  </CButton>
                )}

                {record.status === PURCHASE_ORDER_STATUS_APPROVED &&
                  Base.hasRights('Cancel Goods Received Note') && (
                    <CButton
                      color="danger"
                      className="text-white btn-sm"
                      shape="rounded-pill"
                      onClick={() => handleStatus(PURCHASE_ORDER_STATUS_CANCELLED, record.id)}
                      title="Cancel Voucher"
                    >
                      <CIcon icon={cilX} />
                    </CButton>
                  )}

                {record.status === PURCHASE_ORDER_STATUS_JUST_PLACED &&
                  Base.hasRights('Approve Goods Received Note') && (
                    <CButton
                      color="success"
                      className="text-white btn-sm"
                      shape="rounded-pill"
                      title="Approve GRN"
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
                    onClick={() => handleShowPayment(record)}
                  >
                    <CIcon icon={cilArrowThickRight} />
                  </CButton>
                )}
              </>
            )}
            {/* <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="info"
              onClick={() => getPdfData(record.id)}
            >
              <CIcon icon={cilFile} />
            </CButton> */}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData(
      'branches,projects,customers',
      {},
      [setBranches, setProjects, setCustomers],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params
  // alert(branch_id)

  return (
    <>
      <PurchesOrderTab tab_id={4} />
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
          handleStatus={handleStatus}
          purchase_order_id={purchase_order_id || null}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className={!purchase_order_id ? 'card-dark' : ''} style={purchase_order_id ? { border: 'none', boxShadow: 'none' } : {}}>
              {!purchase_order_id && (
                <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                  <CCardTitle className="text-white"> Goods Received Note</CCardTitle>
                </CCardHeader>
              )}
              <CCardBody>
                <CRow>
                  {!purchase_order_id && (
                    <CCol md={12}>
                      {Base.hasRights('Add Goods Received Note') && (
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
                  )}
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
      )}
    </>
  )
}
