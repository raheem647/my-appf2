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
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import { ItemCategoryModel } from 'src/models/item-category'
import WidgetItemClassSelector from 'src/widgets/Selectors/WidgetItemClassSelector'
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized'

export default function Form(props) {
  const { onClose, editId, viewOnly, item_classes, reloadItemClasses,accounts, reloadAccounts } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(ItemCategoryModel)
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'item_categories' + (editId > 0 ? '/' + editId : ''),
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
        'item_categories/' + editId,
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
    if (key === 'item_class_id') {
      record.item_class_id = val.value
      record.item_class_name = val.label
    } else {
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
              {editId ? 'Edit' : 'Add New'} Item Category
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
                  <div className="form-group">
                    <label>Item Class</label>
                    <WidgetItemClassSelector
                      item_classes={item_classes}
                      displayValue={model.item_class_name}
                      value={model.item_class_id}
                      placeholder="Select Item Class"
                      onChange={(values) => changeValues('item_class_id', values)}
                      reloadDropdownData={reloadItemClasses}
                      viewOnly={viewOnly}
                    />
                    {errors.item_class_id && <ErrorMessage messages={errors.item_class_id} />}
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
                <CCol md={4}>
                  <label style={{ fontWeight: 'bold' }}>Revenue Account</label>

                  <WidgetAccountsSelectorVirtualized
                    onChange={(value) => changeValues('account_id', value)}
                    data={accounts}
                    value={model.account_id}
                    displayValue={model.account ? model.account.name : ''}
                    viewOnly={viewOnly}
                    reloadDropdownData={() => reloadAccounts()}
                    showFormInputView={true}
                    width={'100%'}
                  />
                  {errors.account_id && <ErrorMessage messages={errors.account_id} />}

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
