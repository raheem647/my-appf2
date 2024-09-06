import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CFormInput, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilFile, cilList, cilPencil, cilTrash, cilX, cilArrowRight, cilXCircle, cilCopy, cilPrint, cilCash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtFormatMoney, wtFormatRoundedValue } from 'src/helpers/commons/utils'
import { SOURCE_TYPE_DEFAULT, SOURCE_TYPE_BANK_TRANSACTIONS, SOURCE_TYPE_SALE_ORDER_ADVANCE_RECEIPT, SOURCE_TYPE_SALARY_EXPENSE, STATUS_APPROVED, STATUS_CANCELLED, STATUS_JUST_PLACED, STATUS_NAME, STATUS_POSTED, VOUCHER_STATUS_DROPDOWN_OPTIONS, VOUCHER_TYPE_DROPDOWN_OPTIONS, generateVoucher, SOURCE_TYPE_NAMES, VOUCHER_SOURCE_TYPE_DROPDOWN_OPTIONS, VOUCHER_TYPE_BANK_PAYMENT_VOUCHER } from 'src/models/vouchers'
import { wtGetDateOnly } from 'src/helpers/commons/moment'
import VoucherPDF from 'src/PDF/VoucherPDF'
import VouchersTab from 'src/widgets/tabs/VouchersTab'
import { useLocation } from 'react-router-dom'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'
import { wtGetDateTimeFormat } from '../../helpers/commons/moment'
import ChequePrintPDF from 'src/PDF/ChequePrintPDF'

export default function Vouchers() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0, configId: 0 })
  const Base = new BaseListing('vouchers', params)
  const branches = wtGetFromLocalStorage("branches");
  const { state } = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const [initialLoad, setInitialLoad] = useState(false)
  const [data, setData] = useState([])
  const [BankAccounts, setBankAccounts] = useState([])
  const [CashAccounts, setCashAccounts] = useState([])
  const [accounts, setAccounts] = useState([])
  const [Projects, setProjects] = useState([])
  const [cheques, SetCheques] = useState([])
  const [parties, setParties] = useState([])

  const [filterVoucherTrackingNo, setFilterVoucherTrackingNo] = useState('')
  const [filterVoucherNo, setFilterVoucherNo] = useState('')
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterTypeId, setFilterTypeId] = useState(0)
  const [filterTypeName, setFilterTypeName] = useState('')
  const [filterSourceTypeId, setFilterSourceTypeId] = useState(0)
  const [filterSourceTypeName, setFilterSourceTypeName] = useState('')
  const [filterHashAmount, setFilterHashAmount] = useState('')
  const [filterChequeNumber, setFilterChequeNumber] = useState('')
  const [filterReference, setFilterReference] = useState('')
  const [filterVoucherDate, setFilterVoucherDate] = useState('')
  const [filterCreationDate, setFilterCreationDate] = useState('')

  const [filterStatusId, setFilterStatusId] = useState(state ? state.status : 0)
  const [filterStatusName, setFilterStatusName] = useState(state ? STATUS_NAME[state.status] : '')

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
    } else if (key === 'source_type') {
      setFilterSourceTypeId(val.value)
      setFilterSourceTypeName(val.label)
    }
    else if (key === 'status') {
      setFilterStatusId(val.value)
      setFilterStatusName(val.label)
    }
    else if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    else if ('voucher_tracking_no') {
      setFilterVoucherTrackingNo(val)
    }
  }

  //handling pagination and sorting
  const onTableChange = (pagination, data, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = { order: 'descend', columnKey: 'created_at' }) => {

    if (Object.keys(sorter).length === 0 || sorter === null) {
      sorter = { order: 'descend', columnKey: 'created_at' };
    }

    setIsLoading(true)
    setInitialLoad(true)
    wtApiCall(
      'vouchers',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        voucher_no: filterVoucherNo,
        type: filterTypeId,
        source_type: filterSourceTypeId,
        hash_amount: filterHashAmount,
        reference: filterReference,
        cheque_no: filterChequeNumber,
        voucher_date: filterVoucherDate,
        status: filterStatusId,
        branch_id: filterBranchId,
        tracking_no: filterVoucherTrackingNo,
        created_at: filterCreationDate,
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
      dataIndex: 'voucher_no',
      render: (text, record) => (
        <span style={{ color: 'green' }}>
          {`${record.type_short_name}-${record.company_voucher_no}-${record.voucher_no}`}
        </span>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('voucher_no', filterVoucherNo, setFilterVoucherNo, getData),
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
      render: (text, record) => record.type_name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'type',
        VOUCHER_TYPE_DROPDOWN_OPTIONS,
        changeValues,
        'Select Type',
        getData,
      ),
    },
    {
      key: 'source_type',
      title: () => {
        return (
          <div>
            Source Type
            {filterSourceTypeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterSourceTypeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      // dataIndex: 'source_type',
      render: (text, record) => (SOURCE_TYPE_NAMES[record.source_type]),

      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'source_type',
        VOUCHER_SOURCE_TYPE_DROPDOWN_OPTIONS,
        changeValues,
        'Select Type',
        getData,
      ),
    },
    {
      key: 'hash_amount',
      title: () => {
        return (
          <div>
            Total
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
      render: (text) => <span style={{ color: 'blue' }}>{wtFormatRoundedValue(text, '')}</span>,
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
      render: (text, record) => (record.cheque_no ? record.cheque_no : '-'),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('cheque_no', filterChequeNumber, setFilterChequeNumber, getData),
    },

    {
      key: 'reference',
      title: () => {
        return (
          <div>
            Reference
            {filterReference && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterReference}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'reference',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('reference', filterReference, setFilterReference, getData),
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
            {filterStatusName && (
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
      render: (text, record) => record.status_name,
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
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Vouchers') && (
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
            {Base.hasRights('Edit Vouchers') && (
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
            {Base.hasRights('Delete Vouchers') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('vouchers', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {record.status !== STATUS_CANCELLED && Base.hasRights("Cancel Vouchers") && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => handleStatus(STATUS_CANCELLED, record.id)}
                title='Cancel Voucher'
              >
                <CIcon icon={cilX} />
              </CButton>
            )}
            {record.status === STATUS_JUST_PLACED && record.status !== STATUS_CANCELLED && Base.hasRights("Approve Vouchers") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                shape="rounded-pill"
                title='Approve Voucher'
                onClick={() => handleStatus(STATUS_APPROVED, record.id)}
              >
                <CIcon icon={cilCheck} />
              </CButton>
            )}
            {record.status === STATUS_APPROVED && record.status !== STATUS_CANCELLED && Base.hasRights("Post Vouchers") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                shape="rounded-pill"
                title='Post Voucher'
                onClick={() => handleStatus(STATUS_POSTED, record.id)}
              >
                <CIcon icon={cilArrowRight} />
              </CButton>
            )}

            {/* {(record.status === STATUS_APPROVED || record.status === STATUS_POSTED) && record.status !== STATUS_CANCELLED && Base.hasRights("Unapprove Vouchers") && (
              <CButton
                color="warning"
                className="text-white btn-sm"
                shape="rounded-pill"
                title="Unapprove Voucher"
                onClick={() => unapproveVoucher(record.id)}
              >
                <CIcon icon={cilXCircle} />
              </CButton>
            )} */}

            {Base.hasRights('Print Vouchers') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="info"
                onClick={() => generateVoucher(record.id)}
              >
                <CIcon icon={cilFile} />
              </CButton>
            )}

            {Base.hasRights('Duplicate Vouchers') && record.cancelled_voucher_id === null && (
              <CButton
                className="text-white btn-sm"
                color="secondary"
                shape="rounded-pill"
                title='Duplicate Voucher'
                onClick={() =>
                  Base.setHashAction({ config: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilCopy} />
              </CButton>
            )}

            {Base.hasRights("View Cheque Printing") && record.type === VOUCHER_TYPE_BANK_PAYMENT_VOUCHER && (  // Show delete button only if status is not 2
              <CButton
                color="primary"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => generateVoucher(record.id, true)}
                title='Remove'
              >
                <CIcon icon={cilCash} />
              </CButton>

            )}
          </>
        )
      },
    },
  ]

  useEffect(() => {

    if (!initialLoad) { // call the following api only on component render
      Base.dropdownData(
        'bank_accounts,projects,accounts,cash_accounts,cheques,parties',
        {},
        [setBankAccounts, setProjects, setAccounts, setCashAccounts, SetCheques, setParties],
        1,
      )
      Base.loadActionFromHash((value) => setParams(value))
    }

    // apply timeout function to let user type
    const timeoutId = setTimeout(() => {
      getData()
    }, 1000);
    return () => clearTimeout(timeoutId)

  }, [filterVoucherTrackingNo])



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

  const unapproveVoucher = (id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'vouchers/unapprove/' + id,
        {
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

  const { isAdding, editId, viewId, configId } = params

  return (
    <>
      <VouchersTab tab_id={1} />


      {isAdding && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => console.log('branch-reloaded')}
          accounts={accounts}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          cash_accounts={CashAccounts}
          reloadCashAccounts={() => Base.dropdownData('cash_accounts', {}, [setCashAccounts], 1)}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          projects={Projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          editId={editId}
          isDuplicate={configId}
          viewOnly={viewId}
          cheques={cheques}
          reloadCheques={() => Base.dropdownData('cheques', {}, [SetCheques], 1)}
          parties={parties}
          reloadParties={() => Base.dropdownData('parties', {}, [setParties], 1)}
          reloadCurrencies={() => Base.dropdownData('currencies', {}, [setCurrencies], 1)}

        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => console.log('branch-reloaded')}
          accounts={accounts}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          cash_accounts={CashAccounts}
          reloadCashAccounts={() => Base.dropdownData('cash_accounts', {}, [setCashAccounts], 1)}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          projects={Projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          editId={editId}
          isDuplicate={configId}
          viewOnly={viewId}
          cheques={cheques}
          handleStatus={handleStatus}
          reloadCheques={() => Base.dropdownData('cheques', {}, [SetCheques], 1)}
          parties={parties}
          reloadParties={() => Base.dropdownData('parties', {}, [setParties], 1)}
          reloadCurrencies={() => Base.dropdownData('currencies', {}, [setCurrencies], 1)}
        />
      )}

      {configId > 0 && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => console.log('branch-reloaded')}
          accounts={accounts}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          cash_accounts={CashAccounts}
          reloadCashAccounts={() => Base.dropdownData('cash_accounts', {}, [setCashAccounts], 1)}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
          projects={Projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          editId={configId}
          isDuplicate={configId}
          viewOnly={viewId}
          cheques={cheques}
          handleStatus={handleStatus}
          reloadCheques={() => Base.dropdownData('cheques', {}, [SetCheques], 1)}
          parties={parties}
          reloadParties={() => Base.dropdownData('parties', {}, [setParties], 1)}
        />
      )}

      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          branches={branches}
          reloadBranches={() => console.log('branch-reloaded')}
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
          isDuplicate={configId}
          handleStatus={handleStatus}
          parties={parties}
          reloadParties={() => Base.dropdownData('parties', {}, [setParties], 1)}
          reloadCurrencies={() => Base.dropdownData('currencies', {}, [setCurrencies], 1)}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && configId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Vouchers</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={3}>
                    <CFormInput
                      type='text'
                      value={filterVoucherTrackingNo}
                      onChange={(ev) => changeValues('voucher_tracking_no', ev.target.value)}
                      placeholder='Search Voucher'
                    />
                  </CCol>
                  <CCol md={9}>
                    {Base.hasRights('Add Vouchers') && (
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
