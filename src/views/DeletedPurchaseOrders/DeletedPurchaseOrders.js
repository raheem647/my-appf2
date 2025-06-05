import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilActionUndo } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import {
  PURCHASE_ORDER_CURRENCY_SYMBOL,
  PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS,
  PURCHASE_ORDER_STATUS_NAME,
} from 'src/models/purchase_order'
import PurchesOrderTab from 'src/widgets/tabs/PurchaseOrderTabs'

export default function DeletedPurchaseOrders() {
  const Base = new BaseListing('purchase_order')
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [projects, setProjects] = useState([])
  const [customers, setCustomers] = useState([])
  const [filterDeletedAt, setFilterDeletedAt] = useState('')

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
  const [filterStatus, setFilterStatus] = useState([])
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'deleted_purchase_order',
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
        deleted_at: filterDeletedAt,
        deleted_true: true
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
    if (key === 'party_id') {
      setFilterCustomerId(val.value)
      setFilterCustomerName(val.label)
    }
    if (key === 'status') {
      setFilterStatus(val)
    }
  }

  const handleRestore = (id) => {
    if (confirm('Are you sure you want to restore this purchase order?')) {
      wtApiCall(
        'purchase_order/' + id + '/restore',
        {},
        'put',
        (response) => {
          lzNotifySuccessMessage(response.data)
          getData()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }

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
      ...getDropdownSearchProps('branch_id', branches, changeValues, 'Select Branch', getData,),
    },
    {
      key: 'party_id',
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
      render: (text, record) => record.party.name,
      sorter: true,
      ...getDropdownSearchProps(
        'party_id',
        customers,
        changeValues,
        'Select Customer',
        getData,
      ),
    },
    {
      key: 'project_id',
      title: () => {
        return (
          <div>
            Project
            {filterProjectName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{filterProjectName}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      render: (text, record) => record.project.name,
      sorter: true,
      // ...getColumnSearchProps('project_id', filterProjectName, setFilterProjectName, getData),
      ...getDropdownSearchProps('project_id', projects, changeValues, 'Select Project', getData),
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
      key: 'deleted_at',
      title: () => {
        return (
          <div>
            Deleted At
            {filterDeletedAt && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDeletedAt}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'deleted_at',
      render: (deleted_at) => {
        const date = new Date(deleted_at);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
      },
      sorter: true,
      ...getColumnSearchProps('deleted_at', filterDeletedAt, setFilterDeletedAt, getData, {
        inputType: 'date', // This tells the search component to use a date input
        dateFormat: 'DD/MM/YYYY' // Optional: specify the display format
      }),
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
                onClick={() => (window.location.href = `/purchase_order#view:${record.id}`)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {/* {Base.hasRights('Delete Purchase Order') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="success"
                onClick={() => handleRestore(record.id)}
              >
                <CIcon icon={cilActionUndo} />
              </CButton>
            )} */}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData(
      'branches,projects,customers',
      {},
      [setBranches, setProjects, setCustomers],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'deleted_at' })
  }, [])

  return (
    <>
      <PurchesOrderTab tab_id={3} />
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Deleted Purchase Orders</CCardTitle>
            </CCardHeader>
            <CCardBody>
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
  )
}
