import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps, getCheckboxFilterProps } from 'src/widgets/Filters/ColumnSearch'
import { TAXHEAD_STATUS_ACTIVE, TAXHEAD_STATUS_DROPDOWN_OPTIONS, TAXHEAD_STATUS_NAMES } from 'src/models/tax-head'

export default function TaxHeads() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('tax_heads', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [Accounts, setAccounts] = useState([])
  const [branches, setBranches] = useState([])

  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterAccountId, setFilterAccountId] = useState(0)
  const [filterAccountName, setFilterAccountName] = useState('')
  const [filterName, setFilterName] = useState('')
  const [filterCode, setFilterCode] = useState('')
  const [filterRate, setFilterRate] = useState('')
  const [filterStatus, setFilterStatus] = useState([])
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'account_id') {
      setFilterAccountId(val.value)
      setFilterAccountName(val.label)
    }
    if (key === 'status') {
      setFilterStatus(val)
    }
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
      'tax_heads',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        rate: filterRate,
        name: filterName,
        code: filterCode,
        status: filterStatus,
        account_id: filterAccountId,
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
  // data Table columns
  const columns = [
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
      render: (record) => record.branch.name,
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
      key: 'account_id',
      title: () => {
        return (
          <div>
            Account
            {filterAccountName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterAccountName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.account.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('account_id', Accounts, changeValues, 'Select Account', getData),
    },
    {
      key: 'code',
      title: () => {
        return (
          <div>
            Code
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
      key: 'name',
      title: () => {
        return (
          <div>
            Name
            {filterName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', filterName, setFilterName, getData),
    },

    {
      key: 'rate',
      title: () => {
        return (
          <div>
            Rate
            {filterRate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterRate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'rate',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('rate', filterRate, setFilterRate, getData),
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
                  Filtering:<span style={{ color: 'green' }}>"{filterStatus.map((item) => TAXHEAD_STATUS_NAMES[item] + ',')}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('status', filterStatus, setFilterStatus, getData),
      render: (status) => (
        <span style={{ color: status === TAXHEAD_STATUS_ACTIVE ? 'green' : 'red' }}>
          {TAXHEAD_STATUS_NAMES[status]}
        </span>
      ),
      ...getCheckboxFilterProps("status", TAXHEAD_STATUS_DROPDOWN_OPTIONS,
        filterStatus,
        changeValues,
        getData
      )
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Tax Heads') && (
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
            {Base.hasRights('Edit Tax Heads') && (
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
            {Base.hasRights('Delete Tax Heads') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('tax_heads', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData('accounts,branches', {}, [setAccounts, setBranches], 1)
    Base.loadActionFromHash((value) => setParams(value))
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
          accounts={Accounts}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          branches={branches}
          reloadBranches={() => Base.dropdownData("branches", {}, [setBranches], 1)}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          accounts={Accounts}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          branches={branches}
          reloadBranches={() => Base.dropdownData("branches", {}, [setBranches], 1)}
        />
      )}
      {viewId > 0 && <Form onClose={() => onClose()} editId={viewId} viewOnly={viewId}
        accounts={Accounts}
        reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
        branches={branches}
        reloadBranches={() => Base.dropdownData("branches", {}, [setBranches], 1)}
      />}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Tax Heads</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Tax Heads') && (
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
