import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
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
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetAccountsSelector from 'src/widgets/Selectors/WidgetAccountsSelector'

export default function Form(props) {
  const { onClose, editId, viewOnly, accounts, reloadAccounts } = props

  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [accountId, setAccountId] = useState(null)
  const [accountName, setAccountName] = useState("")
  const [Name, setName] = useState('')

  const [errors, setErrors] = useState([])

  const changeValues = (key, val) => {
    if (key === 'account_id') {
      setAccountId(val)
      setAccountName("")
    }
  }

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'cash_accounts' + (editId > 0 ? '/' + editId : ''),
      {
        name: Name,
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
        'cash_accounts/' + editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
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
              {editId ? 'Edit' : 'Add New'} Cash Account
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
                <CCol md={4}>
                  <CInputGroup style={{ marginBottom: '20px' }}>
                    <label style={{ fontWeight: 'bold', marginBottom: '3px' }}>GL Account: *</label>
                    <WidgetAccountsSelector
                      data={accounts}
                      value={accountId}
                      onChange={(value) => changeValues('account_id', value)}
                      reloadDropdownData={() => reloadAccounts()}
                      viewOnly={viewOnly}
                      showFormInputView={true}
                      displayValue={accountName}
                    />
                    {errors.account_id && <ErrorMessage messages={errors.account_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label style={{ fontWeight: 'bold', marginBottom: '3px' }}>Name: *</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={Name}
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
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
