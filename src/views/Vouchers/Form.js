import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CFormTextarea,
  CInputGroup,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableFoot,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Select from 'react-select'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetAccountsSelector from 'src/widgets/Selectors/WidgetAccountsSelector'
import { cilPlus, cilTrash } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import WidgetBankAccountSelector from 'src/widgets/Selectors/WidgetBankAccountSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import {
  PAID_THROUGH_CHEQUE,
  PAID_THROUGH_DROPDOWN_OPTIONS,
  PAID_THROUGH_NAMES,
  STATUS_APPROVED,
  STATUS_CANCELLED,
  STATUS_JUST_PLACED,
  STATUS_POSTED,
  VOUCHER_TYPE_BANK_PAYMENT_VOUCHER,
  VOUCHER_TYPE_BANK_RECEIPT_VOUCHER,
  VOUCHER_TYPE_CASH_PAYMENT_VOUCHER,
  VOUCHER_TYPE_CASH_RECEIPT_VOUCHER,
  VOUCHER_TYPE_DROPDOWN_OPTIONS,
  VOUCHER_TYPE_JOURNAL_VOUCHER,
} from 'src/models/vouchers'
import { wtFormatMoney, wtFormatMoneyRoundData } from 'src/helpers/commons/utils'
import WidgetCashAccountSelector from 'src/widgets/Selectors/WidgetCashAccountSelector'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import BaseListing from 'src/BaseListings'
import WidgetChequeSelector from 'src/widgets/Selectors/WidgetChequeSelector'
import { useDispatch } from 'react-redux'
import WidgetPartySelector from 'src/widgets/Selectors/WidgetPartySelector'
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import moment from 'moment'
import { currentDate } from 'src/helpers/commons/moment'

<<<<<<< HEAD
import WidgetCurrenciesSelector from 'src/widgets/Selectors/WidgetCurrenciesSelector'


const decimalRegex = /^\d{0,11}(\.\d{0,3})?$/;
=======
const decimalRegex = /^\d{0,11}(\.\d{0,3})?$/
>>>>>>> 4908afbfe1dc1c90225854c18d33cc2dbc7024a5
export default function Form(props) {
  const {
    onClose,
    editId,
    branches,
    currencies,
    viewOnly,
    // accounts,
    reloadAccounts,
    reloadBranches,
    reloadCurrencies,
    projects,
    reloadProjects,
    bank_accounts,
    reloadBankAccounts,
    cash_accounts,
    reloadCashAccounts,
    handleStatus,
    reloadCheques,
    parties,
    reloadParties,
    isDuplicate
  } = props

  const dispatch = useDispatch()
  const Base = new BaseListing('vouchers')
  const [cheques, setCheques] = useState([])
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [BranchId, setBranchId] = useState(0)
  const [BranchName, setBranchName] = useState('')
  const [entryTypeId, setentryTypeId] = useState(null)
  const [entryTypeName, setEntryTypeName] = useState(null)
  const [ProjectId, setProjectId] = useState(2)
  const [ProjectName, setProjectName] = useState('Conexion')
  const [PartyId, setPartyId] = useState(null)
  const [PartyName, setPartyName] = useState('')
  const [EmployeeId, setEmployeeId] = useState(null)
  const [EmployeeName, setEmployeeName] = useState('')
  const [voucherTypes, setVoucherTypes] = useState([])
  const [voucherType, setVoucherType] = useState(0)
  const [voucherTypeName, setVoucherTypeName] = useState('')
  const [PaidThrough, setPaidThrough] = useState(1)
  const [ChequeAmount, setChequeAmount] = useState(0)
  const [ChequeBookDetailName, setChequeBookDetailName] = useState('')
  const [ChequeBookDetailId, setChequeBookDetailId] = useState(null)
  const [chequeNo, setChequeNo] = useState('')
  const [Reference, setReference] = useState('')
  const [ChequeDate, setChequeDate] = useState(currentDate())
  const [VoucherDate, setVoucherDate] = useState(currentDate())
  const [voucherNo, setVoucherNo] = useState('Auto Generated')
  const [companyVoucherNo, setCompanyVoucherNo] = useState('Auto Generated')
<<<<<<< HEAD
  const [CurrencyId, setCurrencyId] = useState(1)
  const [CurrencyName, setCurrencyName] = useState('Pakistan Rupee')
  const [CurrencyCode, setCurrencyCode] = useState('PKR')


=======
  const [accounts, setAccounts] = useState([])
  const [employees, setEmployees] = useState([])
>>>>>>> 4908afbfe1dc1c90225854c18d33cc2dbc7024a5
  const [voucher, setVoucher] = useState({
    branch_id: null,
    branch_name: '',
    currency_id: null,
    currency_name: '',
    company_voucher_no: 'Auto Generated',
    voucher_no: 'Auto Generated',
    type: null,
    type_name: '',
    cheque_no: '',
    cheque_date: currentDate(),
    voucher_date: currentDate(),
    pay_to: '',
    hash_amount: '',
    status: null,
  })

  const [paymentDetails, setPaymentDetails] = useState([])

  const HandleInputChange = (e, index) => {
    const { name, value } = e.target
    const list = [...paymentDetails]
    list[index][name] = value
    setPaymentDetails(list)
  }

  const HandleAccountChange = (value, index) => {
    const list = [...paymentDetails]
    list[index]['account_id'] = value
    if (value === null) {
      list[index]['account'].name = ''
    }
    setPaymentDetails(list)
  }

  const HandleProjectChange = (value, index) => {
    const list = [...paymentDetails]
    list[index].project_id = value
    if (value === null) {
      list[index]['project'].name = ''
    }
    setPaymentDetails(list)
  }

  const copyParties = (index) => {
    let record = [...paymentDetails]
    const party_id = record[index].party_id

    for (let i = 0; i < record.length; i++) {
      record[i].party_id = party_id
      record[i].party.name = ''
    }
    setPaymentDetails(record)
  }

  const HandlePartyChange = (value, index) => {
    const list = [...paymentDetails]
    list[index].party_id = value

    if (voucherType !== VOUCHER_TYPE_JOURNAL_VOUCHER) {
      copyParties(index)
    } else {
      list[index].party_id = value
      if (value === null) {
        list[index]['party'].name = ''
      }
    }
    setPaymentDetails(list)
  }

  const HandleRemove = (index) => {
    const list = [...paymentDetails]
    if (list[index].bank_entry) {
      setentryTypeId(0)
      setEntryTypeName('')
    }
    list.splice(index, 1)
    setPaymentDetails(list)
  }

  const HandleAddClick = () => {
    let record = [...paymentDetails]
    let list = null

    if (voucherType !== VOUCHER_TYPE_JOURNAL_VOUCHER && record.length > 0) {
      const partyId = record[0].party_id
      const party = record[0].party
      setPaymentDetails([
        ...paymentDetails,
        {
          credit: 0,
          debit: 0,
          narration: '',
          account_id: null,
          project_id: ProjectId,
          party_id: partyId,
          party: party,
          project: { name: ProjectName },
          account: { name: '' },
          bank_entry: 0,
        },
      ])
    } else {
      setPaymentDetails([
        ...paymentDetails,
        {
          credit: 0,
          debit: 0,
          narration: '',
          account_id: null,
          project_id: ProjectId,
          party_id: PartyId,
          party: { name: PartyName },
          project: { name: ProjectName },
          account: { name: '' },
          bank_entry: 0,
        },
      ])
    }
  }

  const [errors, setErrors] = useState([])

  const getGLBankAccount = (id) => {
    setDetailsLoading(true)
    wtApiCall(
      `bank_accounts/${id}`,
      {},
      'GET',
      (response) => {
        const { data } = response
        if (paymentDetails.length > 0) {
          let newObject = [
            {
              credit: 0,
              debit: 0,
              narration: '',
              project_id: ProjectId,
              party_id: PartyId,
              party: { name: PartyName },
              project: { name: ProjectName },
              account: { name: '' },
              account_id: data.account_id,
              bank_entry: 1,
            },
            ...paymentDetails,
          ]
          setPaymentDetails(newObject)
        } else {
          setPaymentDetails([
            ...paymentDetails,
            {
              credit: 0,
              debit: 0,
              narration: '',
              project_id: ProjectId,
              party_id: PartyId,
              party: { name: PartyName },
              project: { name: ProjectName },
              account: { name: '' },
              account_id: data.account_id,
              bank_entry: 1,
            },
          ])
        }

        Base.dropdownData('cheques', { bank_account_id: id }, [setCheques], 1)
        setDetailsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setDetailsLoading(false)
      },
    )
  }

  const getGLCashAccount = (id) => {
    setDetailsLoading(true)
    wtApiCall(
      `cash_accounts/${id}`,
      {},
      'GET',
      (response) => {
        const { data } = response
        if (paymentDetails.length > 0) {
          let newObject = [
            {
              credit: 0,
              debit: 0,
              narration: '',
              project_id: ProjectId,
              party_id: PartyId,
              party: { name: PartyName },
              project: { name: ProjectName },
              account: { name: '' },
              account_id: data.account_id,
              bank_entry: 1,
            },
            ...paymentDetails,
          ]
          setPaymentDetails(newObject)
        } else {
          setPaymentDetails([
            ...paymentDetails,
            {
              credit: 0,
              debit: 0,
              narration: '',
              project_id: ProjectId,
              project: { name: ProjectName },
              party_id: PartyId,
              party: { name: PartyName },
              account: { name: '' },
              account_id: data.account_id,
              bank_entry: 1,
            },
          ])
        }

        setDetailsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setDetailsLoading(false)
      },
    )
  }

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)

      setEmployeeId(null)
      setEmployeeName('')

      setEmployees([])
      if (val.value !== 0) {
        Base.dropdownData(
          'accounts',
          { branch_id: val.value },
          [setAccounts],
          1,
        )
        Base.dropdownData('employees', { branch_id: val.value }, [setEmployees], 1)
      } else {
        setAccounts([])
        if (!Base.hasRights('Change Voucher Branch')) {
          setPaymentDetails([])
        }
      }
    }
    if (key === 'employee_id') {
      setEmployeeId(val.value)
      setEmployeeName(val.label)
      let record = [...paymentDetails]
      if (record.length) {
        record.map((item, index) => {
          record[index].employee_id = val.value
        })
      }
      setPaymentDetails(record)
    }
    if (key === 'currency_id') {
      setCurrencyId(val.value)
      setCurrencyName(val.label)
      setCurrencyCode(val.code)
    }

    if (key === 'project_id') {
      setProjectId(val)
      if (val === null) {
        setProjectName('')
      }
      let record = [...paymentDetails]
      if (record.length) {
        record.map((item, index) => {
          record[index].project_id = val
          record[index]['project'].name = ''
        })
      }
      setPaymentDetails(record)
    }
    if (key === 'party_id') {
      setPartyId(val)
      if (val === null) {
        setPartyName('')
      }
      let record = [...paymentDetails]
      if (record.length) {
        record.map((item, index) => {
          record[index].party_id = val
          record[index]['party'].name = ''
        })
      }
      setPaymentDetails(record)
    }
    if (key === 'cheque_book_detail_id') {
      setChequeBookDetailName(val.label)
      setChequeBookDetailId(val.value)
    }
    if (key === 'paid_through') {
      setPaidThrough(val.value)
      if (val.value === 0) {
        setChequeBookDetailId(0)
        setChequeBookDetailName("")
        setChequeNo("")
        setChequeDate(currentDate())
      }
    }
    if (key === 'bank_account_id') {
      const id = val.value
      setentryTypeId(val.value)
      setEntryTypeName(val.label)
      if (val.value !== 0) {
        getGLBankAccount(id)
      } else {
        let record = [...paymentDetails]
        record.splice(0, 1)
        console.log(record)
        setPaymentDetails(record)
      }
    }
    if (key === 'cash_account_id') {
      const id = val.value
      setentryTypeId(val.value)
      setEntryTypeName(val.label)
      if (val.value !== 0) {
        getGLCashAccount(id)
      } else {
        let record = [...paymentDetails]
        record.splice(0, 1)
        setPaymentDetails(record)
      }
    }

    if (key === 'type') {
      setVoucherType(val.value)
      setVoucherTypeName(val.label)
      setChequeBookDetailId(0)
      setChequeBookDetailName('')
      setReference('')
      setCheques([])
      setChequeDate(currentDate())
      changeValues('bank_account_id', { value: 0, label: '' })
      changeValues('cash_account_id', { value: 0, label: '' })
      let record = [...paymentDetails]
      if (record.length && val.value == 0) {
        record.map((item, index) => {
          record[index].party_id = null
          record[index]['party'].name = ''
          if (item.bank_entry) {
            record.splice(index, 1)
          }
        })
      }
      setPaymentDetails(record)
    }
  }

  const handleCredit = (value, index) => {
    let record = [...paymentDetails]
    if (
      record[index].bank_entry &&
      (voucherType === VOUCHER_TYPE_BANK_RECEIPT_VOUCHER ||
        voucherType === VOUCHER_TYPE_CASH_RECEIPT_VOUCHER)
    ) {
      record[index].credit = 0
    }
    // else if ((voucherType === VOUCHER_TYPE_BANK_PAYMENT_VOUCHER || voucherType === VOUCHER_TYPE_CASH_PAYMENT_VOUCHER) && !record[index].bank_entry) {
    //   record[index].debit = 0
    // }
    else {
      if (decimalRegex.test(value) || value === '') {
        record[index].debit = 0
        record[index].credit = value
      }
    }

    setPaymentDetails(record)
  }

  const handleDebit = (value, index) => {
    let record = [...paymentDetails]
    if (
      record[index].bank_entry &&
      (voucherType === VOUCHER_TYPE_BANK_PAYMENT_VOUCHER ||
        voucherType === VOUCHER_TYPE_CASH_PAYMENT_VOUCHER)
    ) {
      record[index].debit = 0
    }
    // else if ((voucherType === VOUCHER_TYPE_BANK_RECEIPT_VOUCHER || voucherType === VOUCHER_TYPE_CASH_RECEIPT_VOUCHER) && !record[index].bank_entry) {
    //   record[index].debit = 0
    // }
    else {
      if (decimalRegex.test(value) || value === '') {
        record[index].credit = 0
        record[index].debit = value
      }
    }

    setPaymentDetails(record)
  }

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'vouchers' + (editId > 0 && isDuplicate === 0 ? '/' + editId : ''),
      {
        branch_id: BranchId,
        currency_id: CurrencyId,
        type: voucherType,
        entry_type_id: entryTypeId,
        cheque_book_detail_id: ChequeBookDetailId,
        cheque_date: ChequeDate,
        voucher_date: VoucherDate,
        reference: Reference,
        hash_amount: calculateTotalCredit(),
        cheque_no: chequeNo,
        project_id: ProjectId,
        party_id: PartyId,
        employee_id: EmployeeId,
        paid_through: PaidThrough,
        voucher_details: paymentDetails,
      },
      editId > 0 && isDuplicate === 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'vouchers/' + editId,
        {},
        'get',
        (response) => {
          const voucher = response.data.voucher
          setVoucher(voucher)
<<<<<<< HEAD
          const { voucher_date, cheque_date, cheque, cheque_no, cheque_book_detail_id, reference, type, type_name, voucher_no, entry_type_id, entry_types, branch, currency, company_voucher_no } = voucher
=======
          const {
            voucher_date,
            cheque_date,
            cheque,
            cheque_no,
            cheque_book_detail_id,
            reference,
            type,
            paid_through,
            type_name,
            voucher_no,
            entry_type_id,
            entry_types,
            branch,
            company_voucher_no,
          } = voucher
>>>>>>> 4908afbfe1dc1c90225854c18d33cc2dbc7024a5
          setVoucherDate(voucher_date)
          setBranchId(branch.id)
          setBranchName(branch.name)
          setCurrencyId(currency.id)
          setCurrencyName(currency.name)
          setCurrencyCode(currency.code)
          setChequeDate(cheque_date)
          setVoucherType(type)
          setVoucherTypeName(type_name)
          setReference(reference)
          setVoucherNo(voucher_no)
          setCompanyVoucherNo(company_voucher_no)
          setPaidThrough(paid_through)
          if (entry_type_id && entry_types) {
            setentryTypeId(entry_type_id)
            setEntryTypeName(entry_types.name)
          }

          if (cheque_book_detail_id) {
            setChequeBookDetailId(cheque_book_detail_id)
            setChequeBookDetailName(cheque.cheque_no)
          }
          const voucherDetail = response.data.voucher_detail
          setPaymentDetails(voucherDetail)
          setProjectId(voucherDetail[0].project_id)
          setProjectName(voucherDetail[0].project.name)
          if (voucherDetail[0].party_id) {
            setPartyId(voucherDetail[0].party_id)
            setPartyName(voucherDetail[0].party.name)
          }
          if (voucherDetail[0].employee_id) {
            setEmployeeId(voucherDetail[0].employee_id)
            setEmployeeName(voucherDetail[0].employee.name)
          }
          if (+branch.id > 0) {
            Base.dropdownData("employees_for_voucher", { branch_id: branch.id }, [setEmployees], 1)
            Base.dropdownData("accounts_with_branch_permissions", { branch_id: branch.id }, [setAccounts], 1)
          }
          setChequeNo(cheque_no)
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  const calculateTotalCredit = () => {
    let totalCredit = 0
    let record = [...paymentDetails]
    if (record.length > 0) {
      record.map((item) => {
        if (item.credit != '') {
          totalCredit += parseFloat(item.credit)
        }

        return totalCredit
      })
    }
    return totalCredit
  }

  const calculateTotalDebit = () => {
    let totalDebit = 0
    let record = [...paymentDetails]
    if (record.length > 0) {
      record.map((item) => {
        if (item.debit != '') {
          totalDebit += parseFloat(item.debit)
        }

        return totalDebit
      })
    }
    return totalDebit
  }

  const copyNarration = (index) => {
    let record = [...paymentDetails];
    const narration = record[index].narration;

    for (let i = 0; i < record.length; i++) {
      record[i].narration = narration;
    }

    setPaymentDetails(record)
  }



  useEffect(() => {
    dispatch({ type: 'set', sidebarUnfoldable: true })
    Base.dropdownData('voucher_types', {}, [setVoucherTypes], 1)
    getData()

  }, [])

<<<<<<< HEAD
=======

>>>>>>> 4908afbfe1dc1c90225854c18d33cc2dbc7024a5
  if (isLoading) {
    return Loading
  }
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{editId ? 'Edit' : 'Add New'} Voucher</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              Back
            </CButton>
            {editId > 0 &&
              voucher.status !== STATUS_CANCELLED &&
              Base.hasRights('Cancel Vouchers') && (
                <CButton
                  color="danger"
                  className="text-white btn-sm"
                  style={{ float: 'right', marginLeft: '1%' }}
                  onClick={() => handleStatus(STATUS_CANCELLED, editId)}
                >
                  Cancel Voucher
                </CButton>
              )}
            {editId > 0 &&
              voucher.status === STATUS_JUST_PLACED &&
              voucher.status !== STATUS_CANCELLED &&
              Base.hasRights('Approve Vouchers') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  style={{ float: 'right' }}
                  onClick={() => handleStatus(STATUS_APPROVED, editId)}
                >
                  Approve
                </CButton>
              )}
            {editId > 0 &&
              voucher.status === STATUS_APPROVED &&
              voucher.status !== STATUS_CANCELLED &&
              Base.hasRights('Post Vouchers') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  style={{ float: 'right' }}
                  onClick={() => handleStatus(STATUS_POSTED, editId)}
                >
                  Post Voucher
                </CButton>
              )}

            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Company Voucher Number</label>
                    <CFormInput
                      placeholder="Enter Company Voucher Number"
                      value={companyVoucherNo}
                      disabled={true}
                    />
                    {errors.company_voucher_no && (
                      <ErrorMessage messages={errors.company_voucher_no} />
                    )}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Voucher Number</label>
                    <CFormInput
                      placeholder="Enter Voucher Number"
                      value={voucherNo}
                      disabled={true}
                    />
                    {errors.cheque_number && <ErrorMessage messages={errors.cheque_number} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <CInputGroup>
                    <label>Company Branch</label>
                    <WidgetBranchSelector
                      branches={branches}
                      displayValue={BranchName}
                      value={BranchId}
                      placeholder="Select Company Branch"
                      onChange={(values) => changeValues('branch_id', values)}
                      reloadDropdownData={() => reloadBranches()}
                      viewOnly={viewOnly}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={3}>
                  <CInputGroup>
                    <label>Type</label>
                    <WidgetSelector
                      selectedValue={voucherType}
                      displayValue={voucherTypeName}
                      options={VOUCHER_TYPE_DROPDOWN_OPTIONS}
                      viewOnly={viewOnly}
                      showCloudIcon={false}
                      onChange={(values) => changeValues('type', values)}
                    />
                    {errors.type && <ErrorMessage messages={errors.type} />}
                  </CInputGroup>
                </CCol>
                {(voucherType === VOUCHER_TYPE_BANK_PAYMENT_VOUCHER ||
                  voucherType === VOUCHER_TYPE_BANK_RECEIPT_VOUCHER) && (
                    <CCol md={3}>
                      <CInputGroup>
                        <label>Bank Account</label>
                        <WidgetBankAccountSelector
                          viewOnly={viewOnly}
                          value={entryTypeId}
                          displayValue={entryTypeName}
                          bank_accounts={bank_accounts}
                          onChange={(values) => changeValues('bank_account_id', values)}
                          reloadDropdownData={() => reloadBankAccounts()}
                        />
                        {errors.entry_type_id && <ErrorMessage messages={errors.entry_type_id} />}
                      </CInputGroup>
                    </CCol>
                  )}
                {(voucherType === VOUCHER_TYPE_BANK_PAYMENT_VOUCHER ||
                  voucherType === VOUCHER_TYPE_BANK_RECEIPT_VOUCHER) && (
                    <CCol md={3}>
                      <CInputGroup>
                        <label>Paid Through</label>
                        <WidgetSelector
                          selectedValue={PaidThrough}
                          displayValue={PAID_THROUGH_NAMES[PaidThrough]}
                          options={PAID_THROUGH_DROPDOWN_OPTIONS}
                          viewOnly={viewOnly}
                          showCloudIcon={false}
                          onChange={(values) => changeValues('paid_through', values)}
                        />
                        {errors.paid_through && <ErrorMessage messages={errors.paid_through} />}
                      </CInputGroup>
                    </CCol>
                  )}
                {(voucherType === VOUCHER_TYPE_CASH_PAYMENT_VOUCHER ||
                  voucherType === VOUCHER_TYPE_CASH_RECEIPT_VOUCHER) && (
                    <CCol md={3}>
                      <CInputGroup>
                        <label>Cash Account</label>
                        <WidgetCashAccountSelector
                          viewOnly={viewOnly}
                          value={entryTypeId}
                          displayValue={entryTypeName}
                          cash_accounts={cash_accounts}
                          onChange={(values) => changeValues('cash_account_id', values)}
                          reloadDropdownData={() => reloadCashAccounts()}
                        />

                        {errors.bank_account_id && <ErrorMessage messages={errors.bank_account_id} />}
                      </CInputGroup>
                    </CCol>
                  )}

                {(voucherType === VOUCHER_TYPE_BANK_PAYMENT_VOUCHER ||
                  voucherType === VOUCHER_TYPE_BANK_RECEIPT_VOUCHER) &&
                  PaidThrough === PAID_THROUGH_CHEQUE && (
                    <>
                      <CCol md={3}>
                        <div className="form-group">
                          <label>Cheque Number</label>
                          {voucherType === VOUCHER_TYPE_BANK_PAYMENT_VOUCHER && (
                            <WidgetChequeSelector
                              value={ChequeBookDetailId}
                              displayValue={ChequeBookDetailName}
                              onChange={(values) => changeValues('cheque_book_detail_id', values)}
                              reloadDropdownData={() =>
                                Base.dropdownData(
                                  'cheques',
                                  { bank_account_id: entryTypeId },
                                  [setCheques],
                                  1,
                                )
                              }
                              viewOnly={viewOnly}
                              cheques={cheques}
                            />
                          )}
                          {voucherType === VOUCHER_TYPE_BANK_RECEIPT_VOUCHER && (
                            <CFormInput
                              placeholder={'Enter Cheque No'}
                              value={chequeNo}
                              onChange={(ev) => setChequeNo(ev.target.value)}
                              disabled={viewOnly}
                              className={errors.reference ? 'is-invalid' : ''}
                            />
                          )}
                          {errors.cheque_number && <ErrorMessage messages={errors.cheque_number} />}
                        </div>
                      </CCol>
                      <CCol md={3}>
                        <div className="form-group">
                          <label>Cheque Date</label>
                          <WidgetDatePicker
                            value={ChequeDate}
                            setDate={setChequeDate}
                            placeholder="Select Cheque Date"
                            className={errors.cheque_date ? 'is-invalid' : ''}
                            disabled={viewOnly}
                          />
                          {errors.cheque_date && <ErrorMessage messages={errors.cheque_date} />}
                        </div>
                      </CCol>
                    </>
                  )}
                <CCol md={3}>
                  <div className="form-group">
                    <label>Voucher Date</label>
                    <WidgetDatePicker
                      value={VoucherDate}
                      setDate={setVoucherDate}
                      placeholder="Select Voucher Date"
                      className={errors.cheque_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                    />
                    {errors.voucher_date && <ErrorMessage messages={errors.voucher_date} />}
                  </div>
                </CCol>
                {voucherType !== VOUCHER_TYPE_JOURNAL_VOUCHER && (
                  <CCol md={3}>
                    <div className="form-group">
                      <label>
                        {voucherType === VOUCHER_TYPE_BANK_RECEIPT_VOUCHER ||
                          voucherType === VOUCHER_TYPE_CASH_RECEIPT_VOUCHER
                          ? 'Received From'
                          : 'Pay To'}
                      </label>
                      <CFormInput
                        placeholder={
                          voucherType === VOUCHER_TYPE_BANK_RECEIPT_VOUCHER ||
                            voucherType === VOUCHER_TYPE_CASH_RECEIPT_VOUCHER
                            ? 'Enter Received From'
                            : 'Enter Pay To'
                        }
                        value={Reference}
                        onChange={(ev) => setReference(ev.target.value)}
                        disabled={viewOnly}
                        className={errors.reference ? 'is-invalid' : ''}
                      />
                      {errors.reference && <ErrorMessage messages={errors.reference} />}
                    </div>
                  </CCol>
                )}
                <CCol md={3}>
                  <div className="form-group">
                    <label>Project</label>
                    <WidgetProjectSelector
                      onChange={(value) => changeValues('project_id', value)}
                      data={projects}
                      displayValue={ProjectName}
                      value={ProjectId}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadProjects()}
                    // width={240}
                    />
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Party</label>
                    <WidgetPartySelector
                      onChange={(value) => changeValues('party_id', value)}
                      parties={parties}
                      displayValue={PartyName}
                      value={PartyId}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadParties()}
                    // width={240}
                    />
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Employee</label>
                    <WidgetEmployeeSelector
                      onChange={(value) => changeValues('employee_id', value)}
                      employees={employees}
                      displayValue={EmployeeName}
                      value={EmployeeId}
                      viewOnly={viewOnly}
                      showCloudIcon={false}
                    />
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Total Debit</label>
                    <CFormInput
                      value={calculateTotalDebit()}
                      disabled={true}
                      className={errors.hash_amount ? 'is-invalid' : ''}
                    />
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Total Credit</label>
                    <CFormInput
                      value={calculateTotalCredit()}
                      disabled={true}
                    />
                  </div>
                </CCol>
                <CCol md={3}>
                  <CInputGroup>
                    <label>Currency Type</label>
                    <WidgetCurrenciesSelector
                      currencies={currencies}
                      displayValue={CurrencyName}
                      value={CurrencyId}
                      onChange={(values) => changeValues('currency_id', values)}
                      reloadDropdownData={() => reloadCurrencies()}
                      viewOnly={viewOnly}
                    />
                    {errors.currency_id && <ErrorMessage messages={errors.currency_id} />}
                  </CInputGroup>
                </CCol>

              </CRow>
              <hr />
              <CRow>
                <CCol>
                  <CButton
                    color="success"
                    className="text-white btn-sm"
                    style={{ float: 'right' }}
                    onClick={HandleAddClick}
                  >
                    {' '}
                    <CIcon icon={cilPlus} />
                    Add More
                  </CButton>
                </CCol>
                <br />
                <br />
              </CRow>

              {detailsLoading ? (
                Loading
              ) : (
                <>
                  {paymentDetails.length > 0 && (
                    <CTable>
                      <CTableHead>
                        <CTableRow>
                          <CTableHeaderCell style={{ width: '3%' }}>S#</CTableHeaderCell>
                          <CTableHeaderCell style={{ width: '50%' }}>Account</CTableHeaderCell>
                          {/* <CTableHeaderCell style={{ width: '25%' }}>Project</CTableHeaderCell>
                          <CTableHeaderCell style={{ width: '20%' }}>Party</CTableHeaderCell> */}
                          <CTableHeaderCell style={{ width: '10%' }}>Debit</CTableHeaderCell>
                          <CTableHeaderCell style={{ width: '10%' }}>Credit</CTableHeaderCell>
                          <CTableHeaderCell style={{ width: '30%' }}>Narration
                            {!viewOnly && (
                              <span style={{ color: 'blue', cursor: 'pointer' }} onClick={() => copyNarration(0)}>&nbsp;&nbsp;(Copy to all)</span>
                            )}
                          </CTableHeaderCell>
                          <CTableHeaderCell style={{ width: '2%' }}></CTableHeaderCell>
                        </CTableRow>
                      </CTableHead>

                      <CTableBody>
                        {paymentDetails.map((val, i) => {
                          return (
                            <>
                              <CTableRow key={i}>
                                <CTableDataCell>{i + 1}</CTableDataCell>
                                <CTableDataCell>
                                  <WidgetAccountsSelectorVirtualized
                                    onChange={(value) => HandleAccountChange(value, i)}
                                    data={accounts}
                                    value={val.account_id}
                                    displayValue={val.account.name}
                                    viewOnly={viewOnly || val.bank_entry}
                                    reloadDropdownData={() =>
                                      Base.dropdownData(
                                        'accounts_with_branch_permissions',
                                        { branch_id: BranchId },
                                        [setAccounts],
                                        1,
                                      )
                                    }
                                    showFormInputView={true}
                                  // width={299}
                                  />
                                </CTableDataCell>
                                {/* <CTableDataCell>
                                  <WidgetProjectSelector
                                    onChange={(value) => HandleProjectChange(value, i)}
                                    data={projects}
                                    displayValue={val.project.name}
                                    value={val.project_id}
                                    viewOnly={viewOnly}
                                    reloadDropdownData={() => reloadProjects()}
                                  // width={240}
                                  />
                                  {i === 0 && !viewOnly && (
                                    <small style={{ color: 'blue', cursor: 'pointer' }} onClick={() => copyProjects(i)}>Copy to all</small>
                                  )}
                                </CTableDataCell>
                                <CTableDataCell>
                                  <WidgetPartySelector
                                    onChange={(value) => HandlePartyChange(value, i)}
                                    parties={parties}
                                    displayValue={val.party ? val.party.name : ''}
                                    value={val.party_id}
                                    viewOnly={viewOnly}
                                    reloadDropdownData={() => reloadParties()}
                                  // width={240}
                                  />
                                  {i === 0 && !viewOnly && (
                                    <small style={{ color: 'blue', cursor: 'pointer' }} onClick={() => copyParties(i)}>Copy to all</small>
                                  )}
                                </CTableDataCell> */}
                                <CTableDataCell>
                                  <CFormInput
                                    placeholder="Enter Debit"
                                    name="debit"
                                    value={val.debit ? val.debit : ''}
                                    onChange={(e) => handleDebit(e.target.value, i)}
                                    disabled={viewOnly}
                                    className={errors.debit ? 'is-invalid' : ''}
                                    step={0.001}
                                  />
                                  {errors.debit && <ErrorMessage messages={errors.debit} />}
                                </CTableDataCell>
                                <CTableDataCell>
                                  <CFormInput
                                    placeholder="Enter Credit"
                                    name="credit"
                                    value={val.credit ? val.credit : ''}
                                    onChange={(e) => handleCredit(e.target.value, i)}
                                    disabled={viewOnly}
                                    className={errors.credit ? 'is-invalid' : ''}
                                    step={0.001}
                                  />
                                  {errors.credit && <ErrorMessage messages={errors.credit} />}
                                </CTableDataCell>
                                <CTableDataCell>
                                  <CFormTextarea
                                    placeholder="Enter narration"
                                    name="narration"
                                    value={val.narration}
                                    onChange={(e) => HandleInputChange(e, i)}
                                    disabled={viewOnly}
                                    className={errors.narration ? 'is-invalid' : ''}
                                  />

                                  {errors.narration && <ErrorMessage messages={errors.narration} />}
                                </CTableDataCell>
                                <CTableDataCell>
                                  {paymentDetails.length !== 1 && !val.bank_entry && (
                                    <CButton
                                      className="text-white btn-sm"
                                      shape="rounded-pill"
                                      color="danger"
                                      onClick={() => HandleRemove(i)}
                                    >
                                      <CIcon icon={cilTrash} />
                                    </CButton>
                                  )}
                                </CTableDataCell>
                              </CTableRow>
                            </>
                          )
                        })}
                      </CTableBody>

                      <CTableFoot>
                        <CTableRow>
                          <th style={{ color: '#046ecc', textAlign: 'center' }} colSpan={2}>
                            Total
                          </th>
<<<<<<< HEAD
                          <th style={{ textAlign: 'center' }}>{wtFormatMoneyRoundData(calculateTotalDebit(), CurrencyCode, "")}</th>
                          <th style={{ textAlign: 'center' }}>{wtFormatMoneyRoundData(calculateTotalCredit(), CurrencyCode, "")}</th>
=======
                          <th style={{ textAlign: 'center' }}>{wtFormatMoneyRoundData(calculateTotalDebit(), "PKR", "")}</th>
                          <th style={{ textAlign: 'center' }}>{wtFormatMoneyRoundData(calculateTotalCredit(), "PKR", "")}</th>
                          {/* <th style={{ textAlign: 'center' }}>{calculateTotalDebit()}</th>
                          <th style={{ textAlign: 'center' }}>{calculateTotalCredit()}</th> */}
                          <th></th>
                          <th></th>
                        </CTableRow>

                        <CTableRow>
                          <th style={{ color: '#046ecc', textAlign: 'center' }} colSpan={2}>
                            Difference
                          </th>
                          <th style={{ textAlign: 'center' }}>{wtFormatMoneyRoundData(calculateTotalDebit() - calculateTotalCredit(), "PKR", "")}</th>
                          <th></th>
>>>>>>> 4908afbfe1dc1c90225854c18d33cc2dbc7024a5
                          <th></th>
                          <th></th>
                        </CTableRow>
                      </CTableFoot>
                    </CTable>
                  )}
                </>
              )}
              <br />
              {!viewOnly && wtFormatMoneyRoundData(calculateTotalDebit(), "", "") === wtFormatMoneyRoundData(calculateTotalCredit(), "", "") && (

                <CButton color="primary" onClick={() => save()} disabled={isDisabled} style={{ float: 'right' }}>
                  Submit
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
