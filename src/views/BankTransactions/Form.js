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
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { BANK_TRANSACTION_STATUS_POSTED, BANK_TRANSACTION_TYPE_BANK_TO_BANK, BANK_TRANSACTION_TYPE_BANK_TO_CASH, BANK_TRANSACTION_TYPE_CASH_TO_BANK, BANK_TRANSACTION_TYPE_CASH_TO_CASH, BANK_TRANSACTION_TYPE_DROPDOWN_OPTIONS, BANK_TRANSACTION_TYPE_NAMES } from 'src/models/bankTransactions'
import { BANK_TRANSACTION_STATUS_APPROVED, BANK_TRANSACTION_STATUS_CANCELLED, BANK_TRANSACTION_STATUS_JUST_PLACED } from 'src/models/bankTransactions'
import { wtFormatMoney, wtFormatMoneyRoundData } from 'src/helpers/commons/utils'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import BaseListing from 'src/BaseListings'
import WidgetChequeSelector from 'src/widgets/Selectors/WidgetChequeSelector'
import WidgetGlAccountComponent from 'src/widgets/Components/WidgetGlAccountComponent'
import TransactionType from './TransactionType'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetPartySelector from 'src/widgets/Selectors/WidgetPartySelector'

const decimalRegex = /^-?\d*\.?\d{0,3}$/;
export default function Form(props) {
  const {
    onClose,
    editId,
    branches,
    viewOnly,
    parties,
    reloadParties,
    reloadBranches,
    projects,
    reloadProjects,
    bank_accounts,
    reloadBankAccounts,
    cash_accounts,
    reloadCashAccounts,
    handleStatus,
    reloadCheques
  } = props

  const Base = new BaseListing('bank_transactions')
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [detailsLoading, setDetailsLoading] = useState(false)
  const [cheques, setCheques] = useState([])
  const [model, setModel] = useState({
    branch_id: null,
    branch_name: '',
    type: 0,
    from_account_id: null,
    from_account_name: '',
    to_account_id: null,
    to_account_name: '',
    project_id: null,
    project_name: '',
    party_id: null,
    party_name: '',
    cheque_book_detail_id: null,
    cheque_no: '',
    cheque_date: '',
    hash_amount: 0,
    status: BANK_TRANSACTION_STATUS_JUST_PLACED
  })

  const [paymentDetails, setPaymentDetails] = useState([])

  const [errors, setErrors] = useState([])

  const getGLBankAccount = (id, is_source) => {
    const { project_id, project_name } = model;
    setDetailsLoading(true)
    wtApiCall(`bank_accounts/${id}`,
      {},
      'GET',
      (response) => {
        const { data } = response;
        if (is_source) {

          let newObject = [{ credit: 0, debit: 0, narration: '', project_id: project_id, project: { name: project_name }, account: { name: '' }, account_id: data.account_id, is_source: is_source }, ...paymentDetails]
          setPaymentDetails(newObject)
        }
        else {
          setPaymentDetails([...paymentDetails, { credit: 0, debit: 0, narration: '', project_id: project_id, project: { name: project_name }, account: { name: '' }, account_id: data.account_id, is_source: is_source }])
        }

        setDetailsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setDetailsLoading(false)
      })
  }

  const getGLCashAccount = (id, is_source) => {
    const { project_id, project_name } = model;
    setDetailsLoading(true)
    wtApiCall(`cash_accounts/${id}`,
      {},
      'GET',
      (response) => {
        const { data } = response;
        if (is_source) {
          let newObject = [{ credit: 0, debit: 0, narration: '', project_id: project_id, project: { name: project_name }, account: { name: '' }, account_id: data.account_id, is_source: is_source }, ...paymentDetails]
          setPaymentDetails(newObject)
        }
        else {
          setPaymentDetails([...paymentDetails, { credit: 0, debit: 0, narration: '', project_id: project_id, project: { name: project_name }, account: { name: '' }, account_id: data.account_id, is_source: is_source }])
        }

        setDetailsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setDetailsLoading(false)
      })
  }

  const changeValues = (key, val) => {
    let record = { ...model }
    if (key === 'branch_id') {
      record.branch_id = val.value
      record.branch_name = val.label
    }
    else if (key === 'cheque_book_detail_id') {
      record.cheque_no = val.label
      record.cheque_book_detail_id = val.value
    }

    else if (key === 'project_id') {
      record.project_id = val
      if (val === null) {
        record.project_name = ''
      }
      let detail = [...paymentDetails]
      if (detail.length) {
        detail.map((item, index) => {
          detail[index].project_id = val
          detail[index]['project'].name = ''
        })
      }
      setPaymentDetails(detail)
    }
    else if (key === 'from_account_id') {
      if (val.value !== 0 && val.value === record.to_account_id && (model.type === BANK_TRANSACTION_TYPE_BANK_TO_BANK || model.type === BANK_TRANSACTION_TYPE_CASH_TO_CASH)) {
        alert("From and To account can not be same. Please select a different account");
        return false
      }
      record.from_account_id = val.value
      record.from_account_name = val.label

      if (val.value !== 0) {
        if (record.type === BANK_TRANSACTION_TYPE_BANK_TO_BANK || record.type === BANK_TRANSACTION_TYPE_BANK_TO_CASH) {
          getGLBankAccount(val.value, 1)
          Base.dropdownData("cheques", { bank_account_id: val.value }, [setCheques], 1) // fethching the available cheques
        }
        else {
          getGLCashAccount(val.value, 1)
        }
      }
      else {
        paymentDetails.map((item, index) => {
          if (item.is_source === 1) {
            paymentDetails.splice(index, 1)
          }
        })
        setCheques([]) // setting the cheques null as the from account is being changed
      }
    }
    else if (key === 'to_account_id') {
      if (val.value !== 0 && val.value === record.from_account_id && (model.type === BANK_TRANSACTION_TYPE_BANK_TO_BANK || model.type === BANK_TRANSACTION_TYPE_CASH_TO_CASH)) {
        alert("From and To account can not be same. Please select a different account");
        return false
      }
      record.to_account_id = val.value
      record.to_account_name = val.label

      if (val.value !== 0) {
        if (record.type === BANK_TRANSACTION_TYPE_BANK_TO_BANK || record.type === BANK_TRANSACTION_TYPE_CASH_TO_BANK) {
          getGLBankAccount(val.value, 0)
        }
        else {
          getGLCashAccount(val.value, 0)
        }
      }
      else {
        paymentDetails.map((item, index) => {
          if (item.is_source === 0) {
            paymentDetails.splice(index, 1)
          }
        })
      }
    }

    else if (key === 'type') {
      record.type = val.value
      if (val.value === 0) {
        record.from_account_id = 0
        record.to_account_id = 0
        record.from_account_name = ""
        record.to_account_name = ""
        setPaymentDetails([])
        setCheques([])
      }
    }

    else {
      record[key] = val
    }
    setModel(record)
  }

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'bank_transactions' + (editId > 0 ? '/' + editId : ''),
      {
        model: (model),
        transaction_details: paymentDetails,
      },
      editId > 0 ? 'put' : 'post',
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
        'bank_transactions/' + editId,
        {},
        'get',
        (response) => {
          const data = response.data;
          const { model, transaction_details } = data;
          if (transaction_details[0].project_id) {
            model.project_id = transaction_details[0].project_id
            model.project_name = transaction_details[0].project.name
          }
          setModel(model)
          setPaymentDetails(transaction_details)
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

        return totalCredit;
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

        return totalDebit;
      })
    }
    return totalDebit
  }
  useEffect(() => {
    getData()
    if (model.from_account_id) {
      Base.dropdownData("cheques", { bank_account_id: model.from_account_id }, [setCheques], 1)
    }
  }, [])
  if (isLoading) {
    return Loading
  }
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {editId ? 'Edit' : 'Add New'} Transaction
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              Back
            </CButton>
            {editId > 0 && model.status !== BANK_TRANSACTION_STATUS_CANCELLED && Base.hasRights("Cancel Bank Transactions") && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                style={{ float: 'right', marginLeft: '1%' }}
                onClick={() => handleStatus(BANK_TRANSACTION_STATUS_CANCELLED, editId)}
              >
                Cancel
              </CButton>
            )}
            {editId > 0 && model.status === BANK_TRANSACTION_STATUS_JUST_PLACED && model.status !== BANK_TRANSACTION_STATUS_CANCELLED && Base.hasRights("Approve Bank Transactions") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                style={{ float: 'right' }}
                onClick={() => handleStatus(BANK_TRANSACTION_STATUS_APPROVED, editId)}
              >
                Approve
              </CButton>
            )}
            {editId > 0 && model.status === BANK_TRANSACTION_STATUS_APPROVED && model.status !== BANK_TRANSACTION_STATUS_CANCELLED && Base.hasRights("Post Bank Transactions") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                style={{ float: 'right' }}
                onClick={() => handleStatus(BANK_TRANSACTION_STATUS_POSTED, editId)}
              >
                Post
              </CButton>
            )}

            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <CInputGroup>
                    <label>Company Branch</label>
                    <WidgetBranchSelector
                      branches={branches}
                      displayValue={model.branch_name}
                      value={model.branch_id}
                      placeholder="Select Company Branch"
                      onChange={(values) => changeValues('branch_id', values)}
                      reloadDropdownData={() => reloadBranches()}
                      viewOnly={viewOnly}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={3}>
                  <label htmlFor="">Type:</label>
                  <WidgetSelector
                    selectedValue={model.type}
                    displayValue={BANK_TRANSACTION_TYPE_NAMES[model.type]}
                    options={BANK_TRANSACTION_TYPE_DROPDOWN_OPTIONS}
                    viewOnly={viewOnly}
                    showCloudIcon={false}
                    onChange={(values) => changeValues("type", values)}
                  />
                </CCol>
                <TransactionType
                  type={model.type}
                  model={model}
                  bank_accounts={bank_accounts}
                  cash_accounts={cash_accounts}
                  reloadBankAccounts={() => reloadBankAccounts()}
                  reloadCashAccounts={() => reloadCashAccounts()}
                  changeValues={(key, value) => changeValues(key, value)}
                  viewOnly={viewOnly}
                />
                {(model.type === BANK_TRANSACTION_TYPE_BANK_TO_BANK || model.type === BANK_TRANSACTION_TYPE_BANK_TO_CASH) && (
                  <>
                    <CCol md={3}>
                      <div className="form-group">
                        <label>Cheque Number</label>
                        <WidgetChequeSelector
                          value={model.cheque_book_detail_id}
                          displayValue={model.cheque_no}
                          onChange={(values) => changeValues("cheque_book_detail_id", values)}
                          reloadDropdownData={() => Base.dropdownData("cheques", { bank_account_id: model.from_account_id }, [setCheques], 1)}
                          viewOnly={viewOnly}
                          cheques={cheques}
                        />
                        {errors.cheque_number && <ErrorMessage messages={errors.cheque_number} />}
                      </div>
                    </CCol>
                    <CCol md={3}>
                      <div className="form-group">
                        <label>Cheque Date</label>
                        <WidgetDatePicker
                          value={model.cheque_date}
                          setDate={(value) => changeValues("cheque_date", value)}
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
                      value={model.voucher_date}
                      setDate={(value) => changeValues("voucher_date", value)}
                      placeholder="Select Voucher Date"
                      className={errors.cheque_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                    />
                    {errors.voucher_date && <ErrorMessage messages={errors.voucher_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Project</label>
                    <WidgetProjectSelector
                      onChange={(value) => changeValues("project_id", value)}
                      data={projects}
                      displayValue={model.project_name}
                      value={model.project_id}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadProjects()}
                    // width={240}
                    />
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Hash Amount</label>
                    <CFormInput
                      placeholder="Enter Cheque Amount"
                      type='text'
                      value={wtFormatMoney(calculateTotalCredit() > calculateTotalDebit() ? calculateTotalCredit() : calculateTotalDebit(), "PKR", "", 3)}
                      onChange={(ev) => changeValues('hash_amount', ev.target)}
                      disabled={true}
                      className={errors.hash_amount ? 'is-invalid' : ''}
                    />
                    {errors.hash_amount && <ErrorMessage messages={errors.hash_amount} />}
                  </div>
                </CCol>

              </CRow>

              <WidgetGlAccountComponent
                data={paymentDetails}
                setData={(record) => setPaymentDetails(record)}
                detailsLoading={detailsLoading}
                viewOnly={viewOnly}
                allowDelete={false}
                allowAdd={false}
                disableAccounts={true}
                model={model}
              />
              <br />
              {!viewOnly && calculateTotalDebit() === calculateTotalCredit() && paymentDetails.length === 2 && (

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
