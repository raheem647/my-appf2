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
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import { SALE_ORDER_CURRENCY_SYMBOL } from 'src/models/sale-orders'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { useDispatch } from 'react-redux'
import BaseListing from 'src/BaseListings'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import { RAW_ENTRY_STATUS_APPROVED, RAW_ENTRY_STATUS_CANCELLED, RAW_ENTRY_STATUS_DROPDOWN_OPTIONS, RAW_ENTRY_STATUS_JUST_PLACED, RAW_ENTRY_STATUS_NAME, RAW_ENTRY_TYPE_DROPDOWN_OPTIONS, RAW_ENTRY_TYPE_NAME, RawEntryModel } from 'src/models/raw-entry'
import WidgetVendorSelector from 'src/widgets/Selectors/WidgetVendorSelector'
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector'
import RawEntryDetails from './RawEntryDetails'
import { RawEntryDetailModel } from 'src/models/raw-entry-detail'

export default function Form(props) {
  const dispatch = useDispatch()
  const Base = new BaseListing('raw_entries')
  const { onClose, editId, viewOnly, branches, reloadBranches, Vendors, reloadVendors, projects, reloadProjects, handleStatus } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(RawEntryModel)
  const [errors, setErrors] = useState([])
  const [Warehouses, setWarehouses] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'raw_entries' + (editId > 0 ? '/' + editId : ''),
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
        'raw_entries/' + editId,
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
    if (key === 'status') {
      record.status = val ? 1 : 0
    }
    else if (key === 'branch_id') {
      record.branch_id = val.value;
      record.branch.name = val.label
      if (val.value !== 0) {
        Base.dropdownData("warehouses", { branch_id: val.value }, [setWarehouses], 1)
      }
      else {
        setWarehouses([])
      }
    }
    else if (key === 'party_id') {
      record.party_id = val
    }
    else if (key === 'warehouse_id') {
      record.warehouse_id = val.value
      record.warehouse.name = val.label
    }
    else if (key === "type") {
      record.type = val.value
    }
    else {
      record[key] = val
    }
    setModel(record)
  }


  const addItem = () => {
    let record = { ...model }
    let raw_entry_detail = [...record.raw_entry_details]
    const detail = { ...RawEntryDetailModel } // generating the sale order model
    raw_entry_detail.push(detail)
    record.raw_entry_details = raw_entry_detail
    setModel(record)
  }

  const deleteItem = (index) => {
    let record = { ...model }
    record.raw_entry_details.splice(index, 1)
    setModel(record)
  }

  const calculateTotalValues = () => {
    let totalItems = 0;
    let totalDiscount = 0
    let totalTax = 0
    let grandTotal = 0
    let record = [...model.raw_entry_details]

    record.map((list) => {
      totalItems += parseFloat(list.total_price)
      totalDiscount += parseFloat(list.discount_amount)
      totalTax += parseFloat(list.tax_amount)
      grandTotal += parseFloat(list.net_total)
    })

    return (
      <div style={{ textAlign: 'right', fontSize: 14 }}>
        <label htmlFor="">{wtFormatRoundedValue(totalItems, SALE_ORDER_CURRENCY_SYMBOL, '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(totalDiscount, SALE_ORDER_CURRENCY_SYMBOL, '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(totalTax, SALE_ORDER_CURRENCY_SYMBOL, '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(grandTotal, SALE_ORDER_CURRENCY_SYMBOL, '', 3)}</label>
      </div>
    )
  }

  useEffect(() => {
    dispatch({ type: 'set', sidebarUnfoldable: true })
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }

  const { raw_entry_no, branch, branch_id, party, party_id, project, project_id, warehouse, warehouse_id, transaction_date, narration, raw_entry_details, status, type } = model
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{editId ? 'Edit' : 'Add New'} Raw Entry</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            {/* {editId > 0 && status === SALE_ORDER_STATUS_APPROVED && Base.hasRights("Cancel Raw Entries") && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                style={{ float: 'right', marginLeft: '1%' }}
                onClick={() => handleStatus(SALE_ORDER_STATUS_CANCELLED, editId)}
              >
                Cancel
              </CButton>
            )} */}
            {editId > 0 && status === RAW_ENTRY_STATUS_JUST_PLACED && status !== RAW_ENTRY_STATUS_CANCELLED && Base.hasRights("Approve Raw Entries") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                style={{ float: 'right' }}
                onClick={() => handleStatus(RAW_ENTRY_STATUS_APPROVED, editId)}
              >
                Approve
              </CButton>
            )}
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Entry No. *</label>
                    <CFormInput
                      placeholder="Enter Raw Entry No"
                      value={raw_entry_no}
                      onChange={(ev) => changeValues('raw_entry_no', ev.target.value)}
                      disabled
                      className={errors.raw_entry_no ? 'is-invalid' : ''}
                    />
                    {errors.raw_entry_no && <ErrorMessage messages={errors.raw_entry_no} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Branch *</label>
                    <WidgetBranchSelector
                      branches={branches}
                      onChange={(values) => changeValues("branch_id", values)}
                      displayValue={branch.name}
                      reloadDropdownData={() => reloadBranches}
                      viewOnly={viewOnly}
                      value={branch_id}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Warehouse *</label>
                    <WidgetWarehouseSelector
                      warehouses={Warehouses}
                      onChange={(values) => changeValues("warehouse_id", values)}
                      displayValue={warehouse.name}
                      reloadDropdownData={() => Base.dropdownData("warehouses", { branch_id: branch_id }, [setWarehouses], 1)}
                      viewOnly={viewOnly}
                      value={warehouse_id}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Project</label>
                    <WidgetProjectSelector
                      onChange={(value) => changeValues("project_id", value)}
                      data={projects}
                      displayValue={project.name}
                      value={project_id}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadProjects()}
                    />
                    {errors.project_id && <ErrorMessage messages={errors.project_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Vendor</label>
                    <WidgetVendorSelector
                      onChange={(value) => changeValues("party_id", value)}
                      vendors={Vendors}
                      displayValue={party ? party.name : ''}
                      value={party_id}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadVendors()}
                    />
                    {errors.party_id && <ErrorMessage messages={errors.party_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Type</label>
                    <WidgetSelector
                      options={RAW_ENTRY_TYPE_DROPDOWN_OPTIONS}
                      selectedValue={type}
                      displayValue={RAW_ENTRY_TYPE_NAME[type]}
                      viewOnly={viewOnly}
                      onChange={(values) => changeValues("type", values)}
                    />
                    {errors.type && <ErrorMessage messages={errors.type} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Transaction Date</label>
                    <CFormInput
                      placeholder="Enter Transaction Date"
                      value={transaction_date}
                      onChange={(ev) => changeValues('transaction_date', ev.target.value)}
                      type='date'
                      className={errors.transaction_date ? 'is-invalid' : ''}
                    />
                    {errors.transaction_date && <ErrorMessage messages={errors.transaction_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Status</label>
                    <WidgetSelector
                      options={RAW_ENTRY_STATUS_DROPDOWN_OPTIONS}
                      selectedValue={status}
                      displayValue={RAW_ENTRY_STATUS_NAME[status]}
                      viewOnly={true}
                      onChange={(values) => changeValues("type", values)}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
                  </div>
                </CCol>
              </CRow>
              <br />
              <div>
                {!viewOnly && (
                  <CButton
                    color="success"
                    className="text-white btn-sm"
                    style={{ float: 'right' }}
                    onClick={() => addItem()}
                  >Add Item</CButton>
                )}
                <br />
                <br />
                {raw_entry_details.length > 0 && (
                  <RawEntryDetails
                    raw_entry_details={raw_entry_details}
                    setDetails={(values) => changeValues('raw_entry_details', values)}

                    viewOnly={viewOnly}
                    deleteItem={deleteItem}
                  />
                )}
              </div>
              <br />
              <CRow>
                <CCol md={8}>
                  <div className="form-group">
                    <label htmlFor="">Narration</label>
                    <textarea className='form-control' onChange={(ev) => changeValues("narration", ev.target.value)} value={narration}></textarea>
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
