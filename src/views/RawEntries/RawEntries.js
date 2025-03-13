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
import { cilCheck, cilFile, cilList, cilPencil, cilTrash, cilX } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'
import {
  RAW_ENTRY_STATUS_APPROVED,
  RAW_ENTRY_STATUS_CANCELLED,
  RAW_ENTRY_STATUS_DROPDOWN_OPTIONS,
  RAW_ENTRY_STATUS_JUST_PLACED,
  RAW_ENTRY_STATUS_NAME,
  RAW_ENTRY_TYPE_GOODS_IN,
  RAW_ENTRY_TYPE_NAME,
} from 'src/models/raw-entry'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import SaleOrderPDF from 'src/PDF/SaleOrderPDF'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'

export default function RawEntries() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('raw_entries', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [projects, setProjects] = useState([])
  const [Vendors, setVendors] = useState([])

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

  const getPdfData = (id) => {
    wtApiCall(
      'raw_entries/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        SaleOrderPDF(data)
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
  const onTableChange = (pagination, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'raw_entries',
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
        'raw_entries/status/' + id,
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

  // data Table columns
  const columns = [
    {
      key: 'raw_entry_no',
      title: () => {
        return (
          <div>
            Entry#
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
      dataIndex: 'raw_entry_no',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('raw_entry_no', filterCode, setFilterCode, getData),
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
      key: 'warehouse_id',
      title: () => {
        return (
          <div>
            Warehouse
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
      render: (text, record) => record.warehouse.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'warehouse_id',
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.party.name,
      ...getDropdownSearchProps('customer_id', Vendors, changeValues, 'Select Customer', getData),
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.project.name,
      ...getColumnSearchProps('project', filterProjectName, setFilterProjectName, getData),
    },
    {
      key: 'transaction_date',
      title: () => {
        return (
          <div>
            Transaction Date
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
      dataIndex: 'transaction_date',
      render: (transaction_date) => wtGetDateMonthYearFormat(transaction_date),
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps(
        'transaction_date',
        filtertotalDiscount,
        setFiltertotalDiscount,
        getData,
      ),
    },
    {
      key: 'total_cost',
      title: () => {
        return (
          <div>
            Total Cost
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
      dataIndex: 'total_cost',
      render: (total_cost) => wtFormatRoundedValue(total_cost, '', '', 3),
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps(
        'total_cost',
        filtertotalItemAmount,
        setFiltertotalItemAmount,
        getData,
      ),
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
                    "{filterStatus.map((item) => RAW_ENTRY_STATUS_NAME[item] + ',')}"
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
      render: (status) => (
        <span style={{ color: status === RAW_ENTRY_STATUS_CANCELLED ? 'red' : 'green' }}>{RAW_ENTRY_STATUS_NAME[status]}</span>
      ),
      ...getCheckboxFilterProps(
        'status',
        RAW_ENTRY_STATUS_DROPDOWN_OPTIONS,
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
            {Base.hasRights('View Raw Entries') && (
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
            {Base.hasRights('Edit Raw Entries') && (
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
            {Base.hasRights('Delete Raw Entries') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('raw_entries', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {/* {record.status === RAW_ENTRY_STATUS_APPROVED && Base.hasRights('Cancel Vouchers') && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => handleStatus(RAW_ENTRY_STATUS_CANCELLED, record.id)}
                title="Cancel Sale Order"
              >
                <CIcon icon={cilX} />
              </CButton>
            )} */}
            {record.status === RAW_ENTRY_STATUS_JUST_PLACED &&
              Base.hasRights('Approve Raw Entries') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  title="Approve Voucher"
                  onClick={() => handleStatus(RAW_ENTRY_STATUS_APPROVED, record.id)}
                >
                  <CIcon icon={cilCheck} />
                </CButton>
              )
            }
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData(
      'branches,projects,vendors',
      {},
      [setBranches, setProjects, setVendors],
      1,
    )
    getData()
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
          Vendors={Vendors}
          reloadVendors={() => Base.dropdownData('vendors', {}, [setVendors], 1)}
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
          Vendors={Vendors}
          reloadVendors={() => Base.dropdownData('vendors', {}, [setVendors], 1)}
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
          Vendors={Vendors}
          reloadVendors={() => Base.dropdownData('vendors', {}, [setVendors], 1)}
          handleStatus={handleStatus}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Raw Entries</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Raw Entries') && (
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
      )}
    </>
  )
}
