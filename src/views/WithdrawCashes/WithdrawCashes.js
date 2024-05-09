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
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

export default function WithdrawCashes() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('withdraw_cashes', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [BankAccounts, setBankAccounts] = useState([])
  const [filterBankAccountId, setFilterBankAccountId] = useState(0)
  const [filterBankAccountName, setFilterBankAccountName] = useState('')
  const [Accounts, setAccounts] = useState([])
  const [filterAccountId, setFilterAccountId] = useState(0)
  const [filterAccountName, setFilterAccountName] = useState('')
  const [Projects, setProjects] = useState([])
  const [filterProjectId, setFilterProjectId] = useState(0)
  const [filterProjectName, setFilterProjectName] = useState('')
  const [filterChequeAmount, setFilterChequeAmount] = useState('')
  const [filterChequeNumber, setFilterChequeNumber] = useState('')
  const [filterDateOnCheque, setFilterDateOnCheque] = useState('')
  const [filterChequeIssuanceDate, setFilterChequeIssuanceDate] = useState('')
  const [filterRemarks, setFilterRemarks] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    if (key === 'bank_account_id') {
      setFilterBankAccountId(val.value)
      setFilterBankAccountName(val.label)
    }
    if (key === 'account_id') {
      setFilterAccountId(val.value)
      setFilterAccountName(val.label)
    }
    if (key === 'project_id') {
      setFilterProjectId(val.value)
      setFilterProjectName(val.label)
    }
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
      'withdraw_cashes',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        branch_id: filterBranchId,
        bank_account_id: filterBankAccountId,
        account_id: filterAccountId,
        project_id: filterProjectId,
        cheque_amount: filterChequeAmount,
        cheque_no: filterChequeNumber,
        date_on_cheque: filterDateOnCheque,
        cheque_issuance_date: filterChequeIssuanceDate,
        remarks: filterRemarks,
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
            Company Branch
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
      key: 'bank_account_id',
      title: () => {
        return (
          <div>
            Bank Name
            {filterBankAccountName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBankAccountName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.bank_account.bank.name + '-' + record.bank_account.account_no,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'bank_account_id',
        BankAccounts,
        changeValues,
        'Select Bank Account',
        getData,
      ),
    },

    {
      key: 'account_id',
      title: () => {
        return (
          <div>
            Cash Account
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
      ...getDropdownSearchProps(
        'account_id',
        Accounts,
        changeValues,
        'Select Cash Account',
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
                  Filtering:<span style={{ color: 'green' }}>"{filterProjectName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.project.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('project_id', Projects, changeValues, 'Select Project', getData),
    },

    {
      key: 'cheque_amount',
      title: () => {
        return (
          <div>
            Cheque Amount
            {filterChequeAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterChequeAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'cheque_amount',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('cheque_amount', filterChequeAmount, setFilterChequeAmount, getData),
    },

    {
      key: 'cheque_no',
      title: () => {
        return (
          <div>
            Cheque Number
            {filterChequeNumber && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterChequeNumber}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'cheque_no',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('cheque_no', filterChequeNumber, setFilterChequeNumber, getData),
    },

    {
      key: 'date_on_cheque',
      title: () => {
        return (
          <div>
            Date on Cheque
            {filterDateOnCheque && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDateOnCheque}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'date_on_cheque',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('date_on_cheque', filterDateOnCheque, setFilterDateOnCheque, getData),
    },

    {
      key: 'cheque_issuance_date',
      title: () => {
        return (
          <div>
            Cheque Issuance Date
            {filterChequeIssuanceDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterChequeIssuanceDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'cheque_issuance_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'cheque_issuance_date',
        filterChequeIssuanceDate,
        setFilterChequeIssuanceDate,
        getData,
      ),
    },

    {
      key: 'remarks',
      title: () => {
        return (
          <div>
            Remarks
            {filterRemarks && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterRemarks}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'remarks',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('remarks', filterRemarks, setFilterRemarks, getData),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Withdraw Cashes') && (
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
            {Base.hasRights('Edit Withdraw Cashes') && (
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
            {Base.hasRights('Delete Withdraw Cashes') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('withdraw_cashes', record.id, getData)}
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
    Base.dropdownData(
      'branches,bank_accounts,projects,accounts',
      {},
      [setBranches, setBankAccounts, setProjects, setAccounts],
      1,
    )
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params

  return (
    <>
      {isAdding && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          accounts={Accounts}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_account', {}, [setBankAccounts], 1)}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          projects={Projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          editId={editId}
          viewOnly={viewId}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          accounts={Accounts}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_account', {}, [setBankAccounts], 1)}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          projects={Projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          editId={editId}
          viewOnly={viewId}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          accounts={Accounts}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_account', {}, [setBankAccounts], 1)}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          projects={Projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          editId={viewId}
          viewOnly={viewId}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Withdraw Cashes</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Withdraw Cashes') && (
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
