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

  import BaseListing from 'src/BaseListings'
  import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetBankAccountSelector from 'src/widgets/Selectors/WidgetBankAccountSelector'
  
  export default function Form(props) {
    const { onClose, editId, viewOnly,bank_accounts ,reloadBankAccounts, } = props
  
    const Base = new BaseListing()
    const [isDisabled, setIsDisabled] = useState(false)
    const [isLoading, setIsLoading] = useState(true)

    const [BankBranchName, setBankBranchName] = useState('')
    const [ChequeBookNo, setChequeBookNo] = useState('')
    const [entryTypeId, setentryTypeId] = useState(null)
    const [entryTypeName, setEntryTypeName] = useState(null)
    const [Pages, setPages] = useState('')
    const [FirstPageNo, setFirstPageNo] = useState('')
    const [accountId, setAccountId] = useState(null)
    const [errors, setErrors] = useState([])

    const changeValues = (key, val) => {
      if (key === 'bank_account_id') {
        const id = val.value
        setentryTypeId(val.value)
        setEntryTypeName(val.label)
      }
    }
  
    const save = () => {
      setIsDisabled(true)
      wtApiCall(
        'cheque_books' + (editId > 0 ? '/' + editId : ''),
        {
          bank_account_id: entryTypeId,
          bank_branch_name: BankBranchName,
          cheque_book_number:ChequeBookNo,
          pages: Pages,
          first_page_no:FirstPageNo,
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
    return (
      <CRow>
        <CCol md={12}>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">
                {editId ? 'Edit' : 'Add New'} Check Book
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
                      {errors.bank_account_id && <ErrorMessage messages={errors.bank_account_id} />}
                    </CInputGroup>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group" >
                      <label style={{ }}>
                        Cheque Book No 
                      </label>
                      <CFormInput
                        placeholder="Enter Cheque Book Number"
                        value={ChequeBookNo}
                        
                        onChange={(ev) => setChequeBookNo(ev.target.value)}
                        readOnly={viewOnly}
                        className={errors.cheque_book_number ? 'is-invalid' : ''}
                      />
                      {errors.cheque_book_number && <ErrorMessage messages={errors.cheque_book_number} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group" >
                      <label style={{  }}>
                        First Page Number
                      </label>
                      <CFormInput
                        placeholder="Enter First Page Number"
                        value={FirstPageNo}
                        type='number'
                        onChange={(ev) => setFirstPageNo(ev.target.value)}
                        readOnly={viewOnly}
                        className={errors.first_page_no ? 'is-invalid' : ''}
                      />
                      {errors.first_page_no && <ErrorMessage messages={errors.first_page_no} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group" >
                      <label style={{  }}>
                        Pages  
                      </label>
                      <CFormInput
                        placeholder="Enter Pages"
                        value={Pages}
                        type='number'
                        onChange={(ev) => setPages(ev.target.value)}
                        readOnly={viewOnly}
                        className={errors.pages ? 'is-invalid' : ''}
                      />
                      {errors.pages && <ErrorMessage messages={errors.pages} />}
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
  