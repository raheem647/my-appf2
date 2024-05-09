import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilRecycle, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import StatusModal from './StatusModal'
import { StatusOptions } from 'src/helpers/commons/dropdownOptions'

export default function BankAccounts() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('bank_accounts', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [Banks, setBanks] = useState([])
  const [accounts, setAccounts] = useState([])
  const [filterBankId, setFilterBankId] = useState(0)
  const [filterBankName, setFilterBankName] = useState('')
  const [filterBankBranchName, setFilterBankBranchName] = useState('')
  const [filterPoc, setFilterPoc] = useState('')
  const [filterAccountNo, setFilterAccountNo] = useState('')
  const [filterDescription, setFilterDescription] = useState('')
  const [filterAddress, setFilterAddress] = useState('')
  const [filterContact, setFilterContact] = useState('')
  const [filterStatusName, setFilterStatusName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [showStatusModal, setShowStatusModal] = useState(false)
  const [EditStatus, setEditStatus] = useState(0)
  const closeModal = () => {
    setShowStatusModal(false)
    setEditStatus(null)
    getData()
  }

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'bank_id') {
      setFilterBankId(val.value)
      setFilterBankName(val.label)
    }
    if (key === 'status') {
      setFilterStatusName(val.value)
    }
  }

  //handling pagination and sorting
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
      'bank_accounts',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        bank_id: filterBankId,
        bank_branch_name: filterBankBranchName,
        poc: filterPoc,
        account_no: filterAccountNo,
        description: filterDescription,
        address: filterAddress,
        contact: filterContact,
        status: filterStatusName,
      },
      'get',
      (response) => {
        // console.log(response)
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
      key: 'bank_id',
      title: () => {
        return (
          <div>
            Bank Name
            {filterBankName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBankName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.bank.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('bank_id', Banks, changeValues, 'Select Bank Name', getData),
    },

    {
      key: 'bank_branch_name',
      title: () => {
        return (
          <div>
            Branch Name
            {filterBankBranchName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBankBranchName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'bank_branch_name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'bank_branch_name',
        filterBankBranchName,
        setFilterBankBranchName,
        getData,
      ),
    },

    {
      key: 'poc',
      title: () => {
        return (
          <div>
            POC(Bank)
            {filterPoc && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterPoc}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'poc',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('poc', filterPoc, setFilterPoc, getData),
    },

    {
      key: 'description',
      title: () => {
        return (
          <div>
            Account Description
            {filterDescription && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDescription}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'description',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('description', filterDescription, setFilterDescription, getData),
    },

    {
      key: 'account_no',
      title: () => {
        return (
          <div>
            Account No
            {filterAccountNo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterAccountNo}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'account_no',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('account_no', filterAccountNo, setFilterAccountNo, getData),
    },

    {
      key: 'address',
      title: () => {
        return (
          <div>
            Branch Address
            {filterAddress && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterAddress}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'address',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('address', filterAddress, setFilterAddress, getData),
    },

    {
      key: 'contact',
      title: () => {
        return (
          <div>
            Contact Number
            {filterContact && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterContact}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'contact',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('contact', filterContact, setFilterContact, getData),
    },
    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
            {filterStatusName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>"{filterStatusName === 1 ? 'Active' : 'Inactive'}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      render: (value) => {
        let color = 'blue'
        if (value === 1) {
          color = 'green'
        } else if (value === 2) {
          color = 'red'
        }
        return (
          <span style={{ color }}>{value === 1 ? 'Active' : value === 2 ? 'Inactive' : 'N/A'}</span>
        )
      },
      ...getDropdownSearchProps('status', StatusOptions, changeValues, 'Select Status', getData),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Bank Accounts') && (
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
            {Base.hasRights('Edit Bank Accounts') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ edit: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Bank Accounts') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('bank_accounts', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {Base.hasRights('Edit Bank Accounts') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="info"
                title="Change Status"
                style={{ marginLeft: 5 }}
                onClick={() => {
                  setShowStatusModal(true)
                  setEditStatus(record.id)
                }}
              >
                <CIcon icon={cilRecycle} />
              </CButton>
            )}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData('banks,accounts', {}, [setBanks, setAccounts], 1)
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {showStatusModal && (
        <StatusModal visible={showStatusModal} onClose={closeModal} editId={EditStatus} />
      )}
      {isAdding && (
        <Form
          onClose={() => onClose()}
          banks={Banks}
          reloadBanks={() => Base.dropdownData('banks', {}, [setBanks], 1)}
          accounts={accounts}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          editId={editId}
          viewOnly={viewId}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          banks={Banks}
          reloadBanks={() => Base.dropdownData('banks', {}, [setBanks], 1)}
          accounts={accounts}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          editId={editId}
          viewOnly={viewId}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          banks={Banks}
          reloadBanks={() => Base.dropdownData('banks', {}, [setBanks], 1)}
          accounts={accounts}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          editId={viewId}
          viewOnly={viewId}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Bank Accounts</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Bank Accounts') && (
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
