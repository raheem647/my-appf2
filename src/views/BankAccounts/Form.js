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
import WidgetBranchSelector from './../../widgets/Selectors/WidgetBranchSelector'
import Loading from '../../helpers/commons/loader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetBankSelector from 'src/widgets/Selectors/WidgetBankSelector'
import WidgetAccountsSelector from 'src/widgets/Selectors/WidgetAccountsSelector'

export default function Form(props) {
  const { onClose, editId, banks, viewOnly, accounts, reloadAccounts } = props

  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [BankId, setBankId] = useState(0)
  const [BankName, setBankName] = useState('')
  const [BankBranchName, setBankBranchName] = useState('')
  const [Poc, setPoc] = useState('')
  const [AccountNo, setAccountNo] = useState('')
  const [Description, setDescription] = useState('')
  const [Address, setAddress] = useState('')
  const [Contact, setContact] = useState('')
  const [accountId, setAccountId] = useState(null)
  const [accountName, setAccountName] = useState('')

  const [errors, setErrors] = useState([])

  const changeValues = (key, val) => {
    if (key === 'bank_id') {
      setBankId(val.value)
      setBankName(val.label)
    }
    if (key === 'account_id') {
      setAccountId(val)
      setAccountName("")
    }
  }

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'bank_accounts' + (editId > 0 ? '/' + editId : ''),
      {
        bank_id: BankId,
        bank_branch_name: BankBranchName,
        poc: Poc,
        account_no: AccountNo,
        description: Description,
        address: Address,
        contact: Contact,
        account_id: accountId,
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
        'bank_accounts/' + editId,
        {},
        'get',
        (response) => {

          setBankId(response.data.bank_id)
          setBankName(response.data.BankName)
          setBankBranchName(response.data.bank_branch_name)
          setPoc(response.data.poc)
          setAccountNo(response.data.account_no)
          setDescription(response.data.description)
          setAddress(response.data.address)
          setContact(response.data.contact)
          setAccountId(response.data.account_id)
          setAccountName(response.data.account_name)
          setIsLoading(false)
        },
        (error) => {
          // console.log(error.message);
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
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {editId ? 'Edit' : 'Add New'} Bank Account
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton color="warning" onClick={() => onClose()}>
              Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <CInputGroup >
                    <label style={{ fontWeight: 'bold', }}>GL Account: *</label>
                    <WidgetAccountsSelector
                      data={accounts}
                      value={accountId}
                      onChange={(value) => changeValues('account_id', value)}
                      reloadDropdownData={() => reloadAccounts()}
                      viewOnly={viewOnly}
                      displayValue={accountName}
                      showFormInputView={true}
                    />
                    {errors.account_id && <ErrorMessage messages={errors.account_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={3}>
                  <CInputGroup >
                    <label style={{ fontWeight: 'bold', }}>Bank Name: *</label>
                    <WidgetBankSelector
                      banks={banks}
                      displayValue={BankName}
                      value={BankId}
                      placeholder="Select Bank"
                      onChange={(values) => changeValues('bank_id', values)}
                      reloadDropdownData={() => props.reloadBanks()}
                      viewOnly={viewOnly}
                    />
                    {errors.bank_id && <ErrorMessage messages={errors.bank_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={3}>
                  <div className="form-group" >
                    <label style={{ fontWeight: 'bold', }}>
                      Branch Name: *
                    </label>
                    <CFormInput
                      placeholder="Enter Branch Name"
                      value={BankBranchName}
                      onChange={(ev) => setBankBranchName(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.bank_branch_name ? 'is-invalid' : ''}
                    />
                    {errors.bank_branch_name && <ErrorMessage messages={errors.bank_branch_name} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group" >
                    <label style={{ fontWeight: 'bold', }}>POC(Bank): *</label>
                    <CFormInput
                      placeholder="Enter POC(Bank)"
                      value={Poc}
                      onChange={(ev) => setPoc(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.poc ? 'is-invalid' : ''}
                    />
                    {errors.poc && <ErrorMessage messages={errors.poc} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group" >
                    <label style={{ fontWeight: 'bold', }}>
                      Bank Account Description: *
                    </label>
                    <CFormInput
                      placeholder="Enter Bank Account Description"
                      value={Description}
                      onChange={(ev) => setDescription(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.description ? 'is-invalid' : ''}
                    />
                    {errors.description && <ErrorMessage messages={errors.description} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group" >
                    <label style={{ fontWeight: 'bold', }}>
                      Bank Account No: *
                    </label>
                    <CFormInput
                      placeholder="Enter Bank Account No"
                      value={AccountNo}
                      onChange={(ev) => setAccountNo(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.account_no ? 'is-invalid' : ''}
                    />
                    {errors.account_no && <ErrorMessage messages={errors.account_no} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group" >
                    <label style={{ fontWeight: 'bold', }}>
                      Contact Number: *
                    </label>
                    <CFormInput
                      placeholder="Enter Contact Number"
                      value={Contact}
                      onChange={(ev) => setContact(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.contact ? 'is-invalid' : ''}
                    />
                    {errors.contact && <ErrorMessage messages={errors.contact} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group" >
                    <label style={{ fontWeight: 'bold', }}>
                      Branch Address: *
                    </label>
                    <CFormInput
                      placeholder="Enter Branch Address"
                      value={Address}
                      onChange={(ev) => setAddress(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.address ? 'is-invalid' : ''}
                    />
                    {errors.address && <ErrorMessage messages={errors.address} />}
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
  )
}
