import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import VoucherPDF from 'src/PDF/VoucherPDF'
import VouchersTab from 'src/widgets/tabs/VouchersTab'
import { wtFormatMoney } from 'src/helpers/commons/utils'
import { STATUS_APPROVED, STATUS_CANCELLED, STATUS_JUST_PLACED, STATUS_POSTED, VOUCHER_STATUS_DROPDOWN_OPTIONS, VOUCHER_TYPE_DROPDOWN_OPTIONS } from 'src/models/vouchers'
import { wtGetDateTimeFormat } from '../../helpers/commons/moment'
import { Link } from 'react-router-dom'
import { cilList } from '@coreui/icons'

export default function Vouchers() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('vouchers', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [BankAccounts, setBankAccounts] = useState([])
  const [CashAccounts, setCashAccounts] = useState([])
  const [accounts, setAccounts] = useState([])
  const [Projects, setProjects] = useState([])
  const [filterVoucherNo, setFilterVoucherNo] = useState('')
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterTypeId, setFilterTypeId] = useState(0)
  const [filterTypeName, setFilterTypeName] = useState('')
  const [filterHashAmount, setFilterHashAmount] = useState('')
  const [filterChequeNumber, setFilterChequeNumber] = useState('')
  const [filterReference, setFilterReference] = useState('')
  const [filterVoucherDate, setFilterVoucherDate] = useState('')
  const [filterStatusId, setFilterStatusId] = useState(0)
  const [filterStatusName, setFilterStatusName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [FilterNarration, setFilterNarration] = useState('')
  const [filterAccountName, setFilterAccountName] = useState('')
  const [FilterDebit, setFilterDebit] = useState()
  const [FilterCredit, setFilterCredit] = useState()
  const [FilterProjectName, setFilterProjectName] = useState('')
  const [filterCreationDate, setFilterCreationDate] = useState('')
  const [Parties, setParties] = useState([])
  const [Employees, setEmployees] = useState([])
  const [PartyFilter, setPartyFilter] = useState('')
  const [Partyid, setPartyid] = useState('')
  const [EmployeeFilter, setEmployeeFilter] = useState('')
  const [EmployeeId, setEmployeeId] = useState('')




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
    }
    else if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    else if (key === 'party_id') {
      setPartyid(val.value)
      setPartyFilter(val.label)
    }
    else if (key === 'employee_id') {
      setEmployeeId(val.value)
      setEmployeeFilter(val.label)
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
      'vouchers/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        VoucherPDF(data)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'vouchers_details',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        voucher_no: filterVoucherNo,
        type: filterTypeId,
        hash_amount: filterHashAmount,
        reference: filterReference,
        cheque_no: filterChequeNumber,
        status: filterStatusId,
        branch_id: filterBranchId,
        narration: FilterNarration,
        account_name: filterAccountName,
        debit: FilterDebit,
        credit: FilterCredit,
        project_name: FilterProjectName,
        created_at: filterCreationDate,
        party_id: Partyid,
        employee_id: EmployeeId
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
      key: 'voucher_no',
      title: () => {
        return (
          <div>
            Voucher #
            {filterVoucherNo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterVoucherNo}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      // render: (record) => record.voucher.voucher_no,
      dataIndex: 'voucher_no',

      render: (text, record) => (
        <span style={{ color: 'green' }}>
          {`${record.voucher.type_short_name}-${record.voucher.company_voucher_no}-${record.voucher.voucher_no}`}
        </span>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('voucher_no', filterVoucherNo, setFilterVoucherNo, getData),
    },
    // {
    //   key: 'type',
    //   title: () => {
    //     return (
    //       <div>
    //         Type
    //       </div>
    //     )
    //   },
    //   render: (record) => record.voucher.type_name,
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    //   ...getDropdownSearchProps(
    //     'type',
    //     VOUCHER_TYPE_DROPDOWN_OPTIONS,
    //     changeValues,
    //     'Select Type',
    //     getData,
    //   ),
    // },
    {
      key: 'account_id',
      title: () => {
        return (
          <div>
            Account Name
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
      ...getColumnSearchProps('account name', filterAccountName, setFilterAccountName, getData),
    },
    {
      key: 'project_id',
      title: () => {
        return (
          <div>
            Project Name
            {FilterProjectName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterProjectName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.project.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('project', FilterProjectName, setFilterProjectName, getData),
    },
    {
      key: 'debit',
      title: () => {
        return (
          <div>
            Debit
            {FilterDebit && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }} >"{FilterDebit}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.debit ? wtFormatMoney(record.debit, "PKR") : '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('debit', FilterDebit, setFilterDebit, getData),
    },
    {
      key: 'credit',
      title: () => {
        return (
          <div>
            Credit
            {FilterCredit && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterCredit}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.credit ? wtFormatMoney(record.credit, "PKR") : '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('credit', FilterCredit, setFilterCredit, getData),

    },
    {
      key: 'party_id',
      title: () => {
        return (
          <div>
            Party
            {PartyFilter && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{PartyFilter}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.party ? record.party.name : '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'party_id',
        Parties,
        changeValues,
        'Select Party',
        getData,
      ),
    },
    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee
            {EmployeeFilter && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{EmployeeFilter}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.employee ? record.employee.first_name + ' ' + record.employee.last_name : '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'employee_id',
        Employees,
        changeValues,
        'Select Employee',
        getData,
      ),
    },
    {
      key: 'created_at',
      title: () => {
        return (
          <div>
            Creation Date
            {filterCreationDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCreationDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'created_at',
      render: (text) => wtGetDateTimeFormat(text),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('created_at', filterCreationDate, setFilterCreationDate, getData),
    },
    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
          </div>
        )
      },
      render: (record) => record.voucher.status_name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'status',
        VOUCHER_STATUS_DROPDOWN_OPTIONS,
        changeValues,
        'Select Status',
        getData,
      ),
    },
    {
      key: 'narration',
      title: () => {
        return (
          <div>
            Narration
            {FilterNarration && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterNarration}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.narration,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('narration', FilterNarration, setFilterNarration, getData),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Vouchers') && (
              <Link to={`/vouchers#view:${record.voucher_id}`}>

                <CButton
                  className="text-white btn-sm"
                  color="success"
                  shape="rounded-pill"
                >
                  <CIcon icon={cilList} />
                </CButton>
              </Link>
            )}
          </>
        )
      },
    },


  ]

  useEffect(() => {
    Base.dropdownData(
      'branches,bank_accounts,projects,accounts,cash_accounts,parties,employees',
      {},
      [setBranches, setBankAccounts, setProjects, setAccounts, setCashAccounts, setParties, setEmployees],
      1,
    )
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])



  const handleStatus = (status, id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'vouchers/status/' + id,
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
      <VouchersTab tab_id={2} />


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
          handleStatus={handleStatus}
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
          handleStatus={handleStatus}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Voucher Details</CCardTitle>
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
      )}
    </>
  )
}
