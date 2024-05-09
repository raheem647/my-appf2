import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

const CHEQUE_STATUS_ACTIVE = 1;
const CHEQUE_STATUS_USED = 2;
const CHEQUE_STATUS_CANCELLED = 3;

const CHEQUE_STATUS_NAMES = {
  1: 'Active',
  2: 'Used',
  3: 'Cancelled'
};


export default function BankAccounts() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('bank_accounts', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [BankAccounts, setBankAccounts] = useState([])
  const [filterStatusName, setFilterStatusName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [FilterChequeBookId, setFilterChequeBookId] = useState(0)
  const [FilterChequeNo, setFilterChequeNo] = useState(0)
  const [FilterChequeBookNo, setFilterChequeBookNo] = useState(0)
  const [filterBankAccountName, setFilterBankAccountName] = useState("")
  const [filterBankAccountId, setFilterBankAccountId] = useState(0)


  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }
  const changeValues = (key, val) => {
    if (key === 'bank_account_id') {
      setFilterBankAccountId(val.value)
      setFilterBankAccountName(val.label)
    }
    if (key === 'status') {
      setFilterStatusName(val.value)
    }
  }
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
      'cheque_books',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        cheque_book_id: FilterChequeBookId,
        cheque_no: FilterChequeNo,
        cheque_book_number: FilterChequeBookNo,
        bank_account_id: filterBankAccountId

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
  const columns = [
    {
      key: 'cheque_book_id',
      title: () => {
        return (
          <div>
            Batch ID
            {FilterChequeBookId && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterChequeBookId}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.cheque_book_id,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('cheque_book_id', FilterChequeBookId, setFilterChequeBookId, getData),


    },
    {
      key: 'cheque_book_no',
      title: () => {
        return (
          <div>
            Cheque Book No
            {FilterChequeBookNo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterChequeBookNo}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.cheque_books.cheque_book_number,
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('cheque_book_number', FilterChequeBookNo, setFilterChequeBookNo, getData),

    },
    {
      key: 'bank_account',
      title: () => {
        return (
          <div>
            Bank Account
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
      render: (record) => (`${record.bank_account.bank.name} - ${record.bank_account.bank_branch_name} - ${record.bank_account.account_no}`),
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('bank_account_id', BankAccounts, changeValues, "Select Bank Account", getData),

    },
    {
      key: 'cheque_no',
      title: () => {
        return (
          <div>
            Cheque No
            {FilterChequeNo !== 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterChequeNo}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.cheque_no,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('cheque_no', FilterChequeNo, setFilterChequeNo, getData),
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
      render: (record) => (
        <span style={{ color: record.status === CHEQUE_STATUS_ACTIVE ? 'green' : record.status === CHEQUE_STATUS_USED ? 'blue' : 'red' }}>{CHEQUE_STATUS_NAMES[record.status]}</span>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getDropdownSearchProps('cheque_book_id', Banks, changeValues, 'Select Bank Name', getData),

    },
  ]

  useEffect(() => {
    Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && (
        <Form
          onClose={() => onClose()}
          reloadBanks={() => Base.dropdownData('banks', {}, [setBanks], 1)}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          editId={editId}
          viewOnly={viewId}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          reloadBanks={() => Base.dropdownData('banks', {}, [setBanks], 1)}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          editId={editId}
          viewOnly={viewId}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          reloadBanks={() => Base.dropdownData('banks', {}, [setBanks], 1)}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          editId={viewId}
          viewOnly={viewId}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Cheque Books</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Cheque Books') && (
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
