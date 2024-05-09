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
import { cilCheck, cilFile, cilList, cilPencil, cilTrash, cilX, cilArrowRight } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtFormatMoney } from 'src/helpers/commons/utils'
import {
  BANK_TRANSACTION_STATUS_NAME,
  BANK_TRANSACTION_TYPE_DROPDOWN_OPTIONS,
  BANK_TRANSACTION_TYPE_NAMES,
  BANK_TRANSACTION_STATUS_APPROVED,
  BANK_TRANSACTION_STATUS_CANCELLED,
  BANK_TRANSACTION_STATUS_JUST_PLACED,
  BANK_TRANSACTION_STATUS_DROPDOWN_OPTIONS,
  BANK_TRANSACTION_STATUS_POSTED,
} from 'src/models/bankTransactions'
import { wtGetDateOnly } from 'src/helpers/commons/moment'
import BankTransactionPDF from 'src/PDF/BankTransactionPDF'
import { VOUCHER_TYPE_NAMES, generateVoucher } from 'src/models/vouchers'
import { useLocation } from 'react-router-dom'

export default function BankTransactions() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('bank_transactions', params)
  const { state } = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [BankAccounts, setBankAccounts] = useState([])
  const [CashAccounts, setCashAccounts] = useState([])
  const [accounts, setAccounts] = useState([])
  const [Projects, setProjects] = useState([])
  const [cheques, SetCheques] = useState([])

  const [filterVoucherNo, setFilterVoucherNo] = useState('')
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterTypeId, setFilterTypeId] = useState(0)
  const [filterTypeName, setFilterTypeName] = useState('')
  const [filterHashAmount, setFilterHashAmount] = useState('')
  const [filterChequeNumber, setFilterChequeNumber] = useState('')
  const [filterReference, setFilterReference] = useState('')
  const [filterVoucherDate, setFilterVoucherDate] = useState('')
  const [filterStatusId, setFilterStatusId] = useState(state ? state.status : 0)
  const [filterStatusName, setFilterStatusName] = useState(state ? BANK_TRANSACTION_STATUS_NAME[state.status] : 0)
  const [filterFromAccount, setFilterFromAccount] = useState('')
  const [filterToAccount, setFilterToAccount] = useState('')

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
    if (key === 'type') {
      setFilterTypeId(val.value)
      setFilterTypeName(val.label)
    } else if (key === 'status') {
      setFilterStatusId(val.value)
      setFilterStatusName(val.label)
    } else if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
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

  const getPdfData = (id) => {
    wtApiCall(
      'bank_transactions/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        BankTransactionPDF(data)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'bank_transactions',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        voucher_no: filterVoucherNo,
        hash_amount: filterHashAmount,
        type: filterTypeId,
        reference: filterReference,
        cheque_no: filterChequeNumber,
        voucher_date: filterVoucherDate,
        status: filterStatusId,
        branch_id: filterBranchId,
        from_account: filterFromAccount,
        to_account: filterToAccount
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
      key: 'type',
      title: () => {
        return (
          <div>
            Type
            {filterTypeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterTypeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'type',
      render: (text, record) => BANK_TRANSACTION_TYPE_NAMES[record.type],
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'type',
        BANK_TRANSACTION_TYPE_DROPDOWN_OPTIONS,
        changeValues,
        'Select Type',
        getData,
      ),
    },
    {
      key: 'from_account_name',
      title: () => {
        return (
          <div>
            From Account
            {filterFromAccount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterFromAccount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'from_account_name',
      render: (text, record) => text,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('from_account', filterFromAccount, setFilterFromAccount, getData),
    },
    {
      key: 'to_account_name',
      title: () => {
        return (
          <div>
            To Account
            {filterToAccount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterToAccount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'to_account_name',
      render: (text, record) => text,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('to_account', filterToAccount, setFilterToAccount, getData),
    },
    {
      key: 'hash_amount',
      title: () => {
        return (
          <div>
            Amount
            {filterHashAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterHashAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'hash_amount',
      sorter: true,
      render: (text) => <span style={{ color: 'blue' }}>{wtFormatMoney(text, '')}</span>,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('hash_amount', filterHashAmount, setFilterHashAmount, getData),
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
      render: (text, record) => (record.cheque ? record.cheque.cheque_no : '-'),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('cheque_no', filterChequeNumber, setFilterChequeNumber, getData),
    },

    {
      key: 'voucher_date',
      title: () => {
        return (
          <div>
            Voucher Date
            {filterVoucherDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterVoucherDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'voucher_date',
      render: (text) => wtGetDateOnly(text),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('voucher_date', filterVoucherDate, setFilterVoucherDate, getData),
    },

    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
            {filterStatusId > 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterStatusName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      render: (text, record) => BANK_TRANSACTION_STATUS_NAME[record.status],
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'status',
        BANK_TRANSACTION_STATUS_DROPDOWN_OPTIONS,
        changeValues,
        'Select Status',
        getData,
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Bank Transactions') && (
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
            {Base.hasRights('Edit Bank Transactions') && (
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
            {Base.hasRights('Delete Bank Transactions') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('bank_transactions', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {record.status !== BANK_TRANSACTION_STATUS_CANCELLED &&
              Base.hasRights('Cancel Bank Transactions') && (
                <CButton
                  color="danger"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  onClick={() => handleStatus(BANK_TRANSACTION_STATUS_CANCELLED, record.id)}
                  title="Cancel Transaction"
                >
                  <CIcon icon={cilX} />
                </CButton>
              )}
            {record.status === BANK_TRANSACTION_STATUS_JUST_PLACED &&
              record.status !== BANK_TRANSACTION_STATUS_CANCELLED &&
              Base.hasRights('Approve Bank Transactions') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  title="Approve Transaction"
                  onClick={() => handleStatus(BANK_TRANSACTION_STATUS_APPROVED, record.id)}
                >
                  <CIcon icon={cilCheck} />
                </CButton>
              )}

            {record.status === BANK_TRANSACTION_STATUS_APPROVED &&
              record.status !== BANK_TRANSACTION_STATUS_CANCELLED &&
              Base.hasRights('Approve Bank Transactions') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  title="Post Transaction"
                  onClick={() => handleStatus(BANK_TRANSACTION_STATUS_POSTED, record.id)}
                >
                  <CIcon icon={cilArrowRight} />
                </CButton>
              )}

            {record.status !== BANK_TRANSACTION_STATUS_JUST_PLACED && record.vouchers && record.vouchers.length > 0 && (
              record.vouchers.map((voucher) => (
                <CButton
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  color={voucher.cancelled_voucher_id ? 'danger' : 'info'}
                  title={VOUCHER_TYPE_NAMES[voucher.type]}
                  onClick={() => generateVoucher(voucher.id)}
                >
                  <CIcon icon={cilFile} />
                </CButton>
              ))
            )}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData(
      'branches,bank_accounts,projects,accounts,cash_accounts,cheques',
      {},
      [setBranches, setBankAccounts, setProjects, setAccounts, setCashAccounts, SetCheques],
      1,
    )
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const handleStatus = (status, id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'bank_transactions/status/' + id,
        {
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

  const { isAdding, editId, viewId } = params

  return (
    <>
      {isAdding && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          accounts={accounts}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          cash_accounts={CashAccounts}
          reloadCashAccounts={() => Base.dropdownData('cash_accounts', {}, [setCashAccounts], 1)}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          projects={Projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          editId={editId}
          viewOnly={viewId}
          cheques={cheques}
          reloadCheques={() => Base.dropdownData('cheques', {}, [SetCheques], 1)}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          accounts={accounts}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          cash_accounts={CashAccounts}
          reloadCashAccounts={() => Base.dropdownData('cash_accounts', {}, [setCashAccounts], 1)}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          projects={Projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          editId={editId}
          viewOnly={viewId}
          cheques={cheques}
          handleStatus={handleStatus}
          reloadCheques={() => Base.dropdownData('cheques', {}, [SetCheques], 1)}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          accounts={accounts}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          cash_accounts={CashAccounts}
          reloadCashAccounts={() => Base.dropdownData('cash_accounts', {}, [setCashAccounts], 1)}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          projects={Projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          editId={viewId}
          viewOnly={viewId}
          cheques={cheques}
          reloadCheques={() => Base.dropdownData('cheques', {}, [SetCheques], 1)}
          handleStatus={handleStatus}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Transactions</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Bank Transactions') && (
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
