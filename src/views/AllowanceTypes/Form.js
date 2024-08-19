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
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import { ApplyOnOptions, ApplyThroughOptions } from 'src/helpers/commons/dropdownOptions'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import WidgetAccountsSelector from 'src/widgets/Selectors/WidgetAccountsSelector'
import BaseListing from 'src/BaseListings'
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [ApplyThrough, setApplyThrough] = useState('')
  const [ApplyOn, setApplyOn] = useState('')
  const [Accounts, setAccounts] = useState([])
  const [ExpenseAccountId, setExpenseAccountId] = useState(null)
  const [ExpenseAccountName, setExpenseAccountName] = useState('')
  const [LiabilityAccountId, setLiabilityAccountId] = useState(null)
  const [LiabilityAccountName, setLiabilityAccountName] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'allowance_types' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        apply_through: ApplyThrough,
        apply_on: ApplyOn,
        expense_account_id: ExpenseAccountId,
        liability_account_id: LiabilityAccountId,
      },
      props.editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        props.onClose()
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

  const changeValues = (key, val) => {
    if (key === 'expense_account_id') {
      setExpenseAccountId(val)
    }
    if (key === 'liability_account_id') {
      setLiabilityAccountId(val)
    }
  }

  const getData = () => {
    if (props.editId !== 0) {
      wtApiCall(
        'allowance_types/' + props.editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
          setApplyThrough(response.data.apply_through)
          setApplyOn(response.data.apply_on)
          setExpenseAccountId(response.data.expense_account_id)
          setExpenseAccountName(response.data.expense_account_name)
          setLiabilityAccountId(response.data.liability_account_id)
          setLiabilityAccountName(response.data.liability_account_name)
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
    Base.dropdownData('accounts', {}, [setAccounts], 1)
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
              {props.editId ? 'Edit' : 'Add New'} Allowance Type
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Name</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={name}
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Apply Through</label>
                    <WidgetSelector
                      options={ApplyThroughOptions}
                      placeHolder={'Please Select'}
                      selectedValue={ApplyThrough}
                      onChange={(values) => setApplyThrough(values.value)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.apply_through && <ErrorMessage messages={errors.apply_through} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Apply On</label>
                    <WidgetSelector
                      options={ApplyOnOptions}
                      placeHolder={'Please Select'}
                      selectedValue={ApplyOn}
                      onChange={(values) => setApplyOn(values.value)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.apply_on && <ErrorMessage messages={errors.apply_on} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Expense Account</label>
                    <WidgetAccountsSelectorVirtualized
                      data={Accounts}
                      value={ExpenseAccountId}
                      onChange={(values) => changeValues('expense_account_id', values)}
                      reloadDropdownData={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
                      viewOnly={props.viewOnly}
                      displayValue={ExpenseAccountName}
                      width={'100%'}
                    />
                    {errors.expense_account_id && (
                      <ErrorMessage messages={errors.expense_account_id} />
                    )}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Liability Account</label>
                    <WidgetAccountsSelectorVirtualized
                      data={Accounts}
                      value={LiabilityAccountId}
                      onChange={(values) => changeValues('liability_account_id', values)}
                      reloadDropdownData={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
                      viewOnly={props.viewOnly}
                      displayValue={LiabilityAccountName}
                      width={'100%'}
                    />
                    {errors.liability_account_id && (
                      <ErrorMessage messages={errors.liability_account_id} />
                    )}
                  </CInputGroup>
                </CCol>
              </CRow>
              <br />
              {!props.viewOnly && (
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
