import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { TaxAmountConditionOption } from 'src/helpers/commons/dropdownOptions'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import { TaxHeadModel } from 'src/models/tax-head'
import WidgetAccountsSelector from 'src/widgets/Selectors/WidgetAccountsSelector'
import { Switch } from 'antd'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'

export default function Form(props) {
  const { onClose, editId, viewOnly, accounts, reloadAccounts, branches, reloadBranches } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(TaxHeadModel)
  const [errors, setErrors] = useState([])
  const [selectedAmountCondition, setSelectedAmountCondition] = useState(null)

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'tax_heads' + (editId > 0 ? '/' + editId : ''),
      model,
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
        'tax_heads/' + editId,
        {},
        'get',
        (response) => {
          setModel(response.data)
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error.message)
        },
      );
    } else {
      setIsLoading(false);
    }
  };
  

  const changeValues = (key, val) => {
    let record = { ...model }
    if (key === 'account_id') {
      record.account_id = val
    }
    else if (key === 'status') {
      record.status = val ? 1 : 0
    }
    else if (key === 'branch_id') {
      record.branch_id = val.value;
      record.branch.name = val.label
    }
    else if (key === 'amount_condition') {
      record.amount_condition = val.value 
      setSelectedAmountCondition(val) 
    }
    else {
      record[key] = val
    }
    setModel(record)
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
            <CCardTitle className="text-white">{editId ? 'Edit' : 'Add New'} Tax Head</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Code</label>
                    <CFormInput
                      placeholder="Enter Code"
                      value={model.code}
                      onChange={(ev) => changeValues('code', ev.target.value)}
                      disabled
                      className={errors.code ? 'is-invalid' : ''}
                    />
                    {errors.code && <ErrorMessage messages={errors.code} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Branch *</label>
                    <WidgetBranchSelector
                      branches={branches}
                      onChange={(values) => changeValues("branch_id", values)}
                      displayValue={model.branch.name}
                      reloadDropdownData={() => reloadBranches}
                      viewOnly={viewOnly}
                      value={model.branch_id}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Name</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={model.name}
                      onChange={(ev) => changeValues('name', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Rate</label>
                    <CFormInput
                      placeholder="Enter Rate"
                      type="number"
                      value={model.rate}
                      onChange={(ev) => changeValues('rate', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.rate ? 'is-invalid' : ''}
                    />
                    {errors.rate && <ErrorMessage messages={errors.rate} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Amount Condition</label>
                    <WidgetSelector
                      options={TaxAmountConditionOption}
                      placeHolder={'Please Select'}
                      selectedValue={model.amount_condition} 
                      onChange={(option) => changeValues('amount_condition', option)}
                      viewOnly={viewOnly}

                    />
                    {errors.amount_condition && <ErrorMessage messages={errors.amount_condition} />}
                  </div>
                </CCol>

                <CCol md={4}>
                  <div className="form-group">
                    <label>Account</label>
                    <WidgetAccountsSelector
                      data={accounts}
                      displayValue={model.account_name}
                      value={model.account_id}
                      placeholder="Select Account"
                      onChange={(values) => changeValues('account_id', values)}
                      reloadDropdownData={reloadAccounts}
                      viewOnly={viewOnly}
                    />
                    {errors.account_id && <ErrorMessage messages={errors.account_id} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Status</label>
                    <br />
                    <Switch
                      checked={model.status}
                      onChange={(checked) => changeValues('status', checked)}
                      checkedChildren="Active"
                      unCheckedChildren="Inactive"
                      disabled={viewOnly}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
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