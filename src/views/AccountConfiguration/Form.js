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
import { AccountConfigurationModel, SOURCE_TYPE_NAME } from 'src/models/account-configuration'
import WidgetBankAccountSelector from 'src/widgets/Selectors/WidgetBankAccountSelector'
import WidgetAccountsSelector from 'src/widgets/Selectors/WidgetAccountsSelector'
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized'

export default function Form(props) {
  const { onClose, editId, viewOnly, accounts, reloadAccounts } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(AccountConfigurationModel)
  const [errors, setErrors] = useState([])
  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'account_configuration' + (editId > 0 ? '/' + editId : ''),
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
        'account_configuration/' + editId,
        {},
        'get',
        (response) => {
          setModel(response.data)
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

  const changeValues = (key, val) => {
    let record = { ...model }
    if (key == 'account_id') {
      record.account_id = val
      if (val === null) {
        record['account'].name = ''
      }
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
            <CCardTitle className="text-white">
              {editId ? 'Edit' : 'Add New'} Account Configuration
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
                    <label style={{ fontWeight: 'bold' }}>{SOURCE_TYPE_NAME[model.source_type]}</label>
                    {/* <WidgetAccountsSelector
                      data={accounts}
                      value={model.account_id}
                      onChange={(value) => changeValues('account_id', value)}
                      reloadDropdownData={reloadAccounts}
                      viewOnly={viewOnly}
                    /> */}
                    <WidgetAccountsSelectorVirtualized
                      onChange={(value) => changeValues('account_id', value)}
                      data={accounts}
                      value={model.account_id}
                      displayValue={model.account.name}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadAccounts()}
                      showFormInputView={true}
                    // width={299}
                    />
                    {errors.account_id && <ErrorMessage messages={errors.account_id} />}
                  </CInputGroup>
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
