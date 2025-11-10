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
import { ITEM_NATURE_TYPE_DROPDOWN_OPTIONS, ITEM_PROCUREMENT_TYPE_DROPDOWN_OPTIONS, ItemModel } from 'src/models/item'
import WidgetItemClassSelector from 'src/widgets/Selectors/WidgetItemClassSelector'
import WidgetItemCategorySelector from 'src/widgets/Selectors/WidgetItemCategorySelector'
import BaseListing from 'src/BaseListings'
import WidgetItemUnitSelector from 'src/widgets/Selectors/WidgetItemUnitSelector'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import WidgetItemBrandsMultiSelector from 'src/widgets/Multi-Selectors/WidgetItemBrandsMultiSelector'
import { Switch } from 'antd'
import ItemTabs from 'src/widgets/tabs/ItemTabs'

export default function Form(props) {
  const { onClose, editId, viewOnly, itemClasses, reloadItemClasses, itemUnits, reloadItemUnits } = props
  const Base = new BaseListing("items")
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(ItemModel)
  const [errors, setErrors] = useState([])
  const [itemCategories, setItemCategories] = useState([])
  const [itemBrands, setItemBrands] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'items' + (editId > 0 ? '/' + editId : ''),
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
        'items/' + editId,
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
      record.item_class.name = val.label
      if (val.value === 0) {
        record.item_category_id = 0
        record.item_category.name = ''
        setItemCategories([])
      }
      else {
        Base.dropdownData("item_categories", { item_class_id: val.value }, [setItemCategories], 1)
      }
    }
    else if (key === 'status') {
      record.status = val ? 1 : 0
    }
    else if (key === 'is_serial_required') {
      record.is_serial_required = val ? 1 : 0
    }
    else if (key === 'item_category_id') {
      record.item_category_id = val.value
      record.item_category.name = val.label
    }
    else if (key === 'item_unit_id') {
      record.item_unit_id = val.value
      record.item_unit = record.item_unit || {}
      record.item_unit.name = val.label
    }
    else if (key === 'nature') {
      record.nature = val.value
    }
    else if (key === 'item_brand_id') {
      record.item_brands = val
    }
    else {
      record[key] = val
    }
    setModel(record)
  }

  useEffect(() => {
    Base.dropdownData("item_brands", {}, [setItemBrands], 1)
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }

  return (

    <CRow>

      <CCol md={12}>
        {
          viewOnly ? (
            <>
              <ItemTabs tab_id={1} viewId={editId} item={model} />
            </>
          ) : null
        }
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{editId ? 'Edit' : 'Add New'} Item</CCardTitle>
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
                    <label>Code *</label>
                    <CFormInput
                      placeholder="Enter Code"
                      value={model.code}
                      onChange={(ev) => changeValues('code', ev.target.value)}
                      viewOnly={viewOnly}
                      className={errors.code ? 'is-invalid' : ''}
                    />
                    {errors.code && <ErrorMessage messages={errors.code} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Name *</label>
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
                    <label>Item Class *</label>
                    <WidgetItemClassSelector
                      item_classes={itemClasses}
                      displayValue={model.item_class ? model.item_class.name : ''}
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
                    <label>Item Category *</label>
                    <WidgetItemCategorySelector
                      item_categories={itemCategories}
                      displayValue={model.item_category ? model.item_category.name : ''}
                      value={model.item_category_id}
                      onChange={(values) => changeValues('item_category_id', values)}
                      reloadDropdownData={() => Base.dropdownData("item_categories", { item_class_id: model.item_class_id }, [setItemCategories], 1)}
                      viewOnly={viewOnly}
                    />
                    {errors.item_category_id && <ErrorMessage messages={errors.item_category_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Item Unit *</label>
                    <WidgetItemUnitSelector
                      item_units={itemUnits}
                      displayValue={model.item_unit ? model.item_unit.name : ''}
                      value={model.item_unit_id}
                      onChange={(values) => changeValues('item_unit_id', values)}
                      reloadDropdownData={() => reloadItemUnits()}
                      viewOnly={viewOnly}
                    />
                    {errors.item_unit_id && <ErrorMessage messages={errors.item_unit_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Model</label>
                    <CFormInput
                      placeholder="Enter Model"
                      value={model.model}
                      onChange={(ev) => changeValues('model', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.model ? 'is-invalid' : ''}
                    />
                    {errors.model && <ErrorMessage messages={errors.model} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Description</label>
                    <CFormInput
                      placeholder="Enter Description"
                      value={model.description}
                      onChange={(ev) => changeValues('description', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.description ? 'is-invalid' : ''}
                    />
                    {errors.description && <ErrorMessage messages={errors.description} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Nature *</label>
                    <WidgetSelector
                      options={ITEM_NATURE_TYPE_DROPDOWN_OPTIONS}
                      selectedValue={model.nature}
                      onChange={(values) => changeValues("nature", values)}
                      viewOnly={viewOnly}
                      placeHolder={"Select Nature"}
                      showCloudIcon={false}
                    />
                    {errors.nature && <ErrorMessage messages={errors.nature} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Brands *</label>
                    <WidgetItemBrandsMultiSelector
                      itemBrands={itemBrands}
                      isDisabled={viewOnly}
                      onChange={(values) => changeValues("item_brand_id", values)}
                      value={model.item_brands}
                    />
                    {errors.item_brands && <ErrorMessage messages={errors.item_brands} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Procurement Type *</label>
                    <WidgetSelector
                      options={ITEM_PROCUREMENT_TYPE_DROPDOWN_OPTIONS}
                      selectedValue={model.procurement_type}
                      onChange={(values) => changeValues("procurement_type", values.value)}
                      viewOnly={viewOnly}
                      placeHolder={"Select Procurement Type"}
                      showCloudIcon={false}
                    />
                    {errors.procurement_type && <ErrorMessage messages={errors.procurement_type} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Is Serial Required?</label>
                    <br />
                    <Switch
                      checked={model.is_serial_required}
                      onChange={(checked) => changeValues('is_serial_required', checked)}
                      checkedChildren="Yes"
                      unCheckedChildren="No"
                      disabled={viewOnly}
                    />
                    {errors.is_serial_required && <ErrorMessage messages={errors.is_serial_required} />}
                  </div>
                </CCol>
                <CCol md={3}>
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
