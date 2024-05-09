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
import WidgetBankAccountSelector from 'src/widgets/Selectors/WidgetBankAccountSelector'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetMediaUploader from 'src/widgets/Uploaders/WidgetMediaUploader'

export default function Form(props) {
  const {
    onClose,
    editId,
    branches,
    reloadBranches,
    projects,
    reloadProjects,
    from_bank_accounts,
    reloadFromBankAccounts,
    to_bank_accounts,
    reloadToBankAccounts,
    viewOnly,
  } = props

  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [BranchId, setBranchId] = useState(0)
  const [BranchName, setBranchName] = useState('')
  const [FromBankAccountId, setFromBankAccountId] = useState(null)
  const [FrombankAccountName, setFromBankAccountName] = useState(null)
  const [ToBankAccountId, setToBankAccountId] = useState(null)
  const [TobankAccountName, setToBankAccountName] = useState(null)
  const [ProjectId, setProjectId] = useState(0)
  const [ProjectName, setProjectName] = useState('')
  const [ChequeAmount, setChequeAmount] = useState('')
  const [ChequeNumber, setChequeNumber] = useState('')
  const [DateOnCheque, setDateOnCheque] = useState('')
  const [ChequeIssuanceDate, setChequeIssuanceDate] = useState('')
  const [attachments, setAttachments] = useState([])
  const [Remarks, setRemarks] = useState('')
  const [errors, setErrors] = useState([])

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
    }
    if (key === 'from_bank_account_id') {
      setFromBankAccountId(val.value)
      setFromBankAccountName(val.label)
    }
    if (key === 'to_bank_account_id') {
      setToBankAccountId(val.value)
      setToBankAccountName(val.label)
    }
    if (key === 'project_id') {
      setProjectId(val.value)
      setProjectName(val.label)
    }
  }

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('branch_id', BranchId)
    formdata.append('from_bank_account_id', FromBankAccountId)
    formdata.append('to_bank_account_id', ToBankAccountId)
    formdata.append('project_id', ProjectId)
    formdata.append('cheque_amount', ChequeAmount)
    formdata.append('cheque_no', ChequeNumber)
    formdata.append('date_on_cheque', DateOnCheque)
    formdata.append('cheque_issuance_date', ChequeIssuanceDate)
    formdata.append('remarks', Remarks)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'bank_transfers' + (editId > 0 ? '-update/' + editId : ''),
      formdata,
      'put',
      (response) => {
        // console.log(response);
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

  const onChange = (e) => {
    setAttachments(e)
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'bank_transfers/' + editId,
        {},
        'get',
        (response) => {
          setBranchId(response.data.branch_id)
          setBranchName(response.data.BranchName)
          setFromBankAccountId(response.data.from_bank_account_id)
          setFromBankAccountName(response.data.bank_account_name)
          setToBankAccountId(response.data.to_bank_account_id)
          setToBankAccountName(response.data.bank_account_name)
          setProjectId(response.data.project_id)
          setProjectName(response.data.ProjectName)
          setChequeAmount(response.data.cheque_amount)
          setChequeNumber(response.data.cheque_no)
          setDateOnCheque(response.data.date_on_cheque)
          setChequeIssuanceDate(response.data.cheque_issuance_date)
          setAttachments(response.data.attachments)
          setRemarks(response.data.remarks)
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
  useEffect(() => {
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }
  return (
    <>
      <CRow>
        <CCol md={12}>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">
                {editId ? 'Edit' : 'Add New'} Company Details
              </CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
                <i className="fa fa-arrow-left"></i> Back
              </CButton>
              <br />
              <br />
              <CForm>
                <CRow>
                  <CCol md={4}>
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
                  <CCol md={4}>
                    <CInputGroup>
                      <label>From Bank</label>
                      <WidgetBankAccountSelector
                        viewOnly={viewOnly}
                        value={FromBankAccountId}
                        displayValue={FrombankAccountName}
                        bank_accounts={from_bank_accounts}
                        onChange={(values) => changeValues('from_bank_account_id', values)}
                        reloadDropdownData={() => reloadFromBankAccounts()}
                      />
                      {errors.from_bank_account_id && <ErrorMessage messages={errors.from_bank_account_id} />}
                    </CInputGroup>
                  </CCol>
                  <CCol md={4}>
                    <CInputGroup>
                      <label>To Bank</label>
                      <WidgetBankAccountSelector
                        viewOnly={viewOnly}
                        value={ToBankAccountId}
                        displayValue={TobankAccountName}
                        bank_accounts={to_bank_accounts}
                        onChange={(values) => changeValues('to_bank_account_id', values)}
                        reloadDropdownData={() => reloadToBankAccounts()}
                      />
                      {errors.to_bank_account_id && <ErrorMessage messages={errors.to_bank_account_id} />}
                    </CInputGroup>
                  </CCol>
                </CRow>
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
      <br />
      <CRow>
        <CCol md={12}>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">
                {editId ? 'Edit' : 'Add New'} Payment Details
              </CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CForm>
                <CRow>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Cheque Amount</label>
                      <CFormInput
                        placeholder="Enter Cheque Amount"
                        value={ChequeAmount}
                        onChange={(ev) => changeValues('cheque_amount', ev.target)}
                        readOnly={viewOnly}
                        className={errors.cheque_amount ? 'is-invalid' : ''}
                      />
                      {errors.cheque_amount && <ErrorMessage messages={errors.cheque_amount} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Cheque Number</label>
                      <CFormInput
                        placeholder="Enter Cheque Number"
                        value={ChequeNumber}
                        onChange={(ev) => setChequeNumber(ev.target.value)}
                        readOnly={viewOnly}
                        className={errors.cheque_number ? 'is-invalid' : ''}
                      />
                      {errors.cheque_number && <ErrorMessage messages={errors.cheque_number} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Date on Cheque</label>
                      <WidgetDatePicker
                        value={DateOnCheque}
                        setDate={setDateOnCheque}
                        placeholder="Select Date on Cheque"
                        className={errors.date_on_cheque ? 'is-invalid' : ''}
                      />
                      {errors.date_on_cheque && <ErrorMessage messages={errors.date_on_cheque} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Cheque Issuance Date</label>
                      <WidgetDatePicker
                        value={ChequeIssuanceDate}
                        setDate={setChequeIssuanceDate}
                        placeholder="Select Cheque Issuance Date"
                        className={errors.cheque_issuance_date ? 'is-invalid' : ''}
                      />
                      {errors.cheque_issuance_date && (
                        <ErrorMessage messages={errors.cheque_issuance_date} />
                      )}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <CInputGroup>
                      <label>Project</label>
                      <WidgetProjectSelector
                        projects={projects}
                        displayValue={ProjectName}
                        value={ProjectId}
                        placeholder="Select Project"
                        onChange={(values) => changeValues('project_id', values)}
                        reloadDropdownData={() => reloadProjects()}
                        viewOnly={viewOnly}
                      />
                      {errors.project_id && <ErrorMessage messages={errors.project_id} />}
                    </CInputGroup>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Remarks</label>
                      <CFormTextarea
                        placeholder="Enter Remarks"
                        value={Remarks}
                        onChange={(ev) => setRemarks(ev.target.value)}
                        readOnly={viewOnly}
                        className={errors.remarks ? 'is-invalid' : ''}
                      />
                      {errors.remarks && <ErrorMessage messages={errors.remarks} />}
                    </div>
                  </CCol>
                </CRow>
                <CRow>
                  <CCol md={12}>
                    <div className="form-group">
                      <label>Attachment</label>
                      <WidgetMediaUploader
                        onChange={(e) => onChange(e)}
                        attachments={attachments}
                        readOnly={viewOnly}
                      />
                      {errors.attachments && <ErrorMessage messages={errors.attachments} />}
                    </div>
                  </CCol>
                </CRow>
                <br />
                {!viewOnly && (
                  <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                    Submit
                  </CButton>
                )}
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
