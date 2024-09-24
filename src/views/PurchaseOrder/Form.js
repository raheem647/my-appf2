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
  CNav,
  CNavItem,
  CNavLink,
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
import { Switch } from 'antd'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import { PURCHASE_ORDER_CURRENCY_SYMBOL, PURCHASE_ORDER_STATUS_APPROVED, PURCHASE_ORDER_STATUS_CANCELLED, PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS, PURCHASE_ORDER_STATUS_JUST_PLACED, PURCHASE_ORDER_STATUS_NAME, PurchaseOrderModel } from 'src/models/purchase_order'
import WidgetCustomerSelector from 'src/widgets/Selectors/WidgetCustomerSelector'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import BaseListing from 'src/BaseListings'
import PODetails from './PODetails.js'
import { PurchaseOrderDetailModel } from 'src/models/purchase_order_detail'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'
import WidgetMediaUploader from 'src/widgets/Uploaders/WidgetMediaUploader'
import WidgetInternalRequisitionSelector from 'src/widgets/Selectors/WidgetInternalRequisitionSelector'

const CURRENT_TAB_DETAILS = 1
const CURRENT_TAB_ATTACHMENTS = 2
export default function Form(props) {
  const Base = new BaseListing('sale_orders')
  const { onClose, editId, viewOnly, branches, reloadBranches,InternalRequisition,reloadInternalRequisition, customers, reloadCustomers, projects, reloadProjects, handleStatus } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(PurchaseOrderModel)
  const [errors, setErrors] = useState([])
  const [taxHeads, setTaxHeads] = useState([])
  const [currentTab, setCurrentTab] = useState(CURRENT_TAB_DETAILS)

  const save = () => {
    const formData = new FormData()
    formData.append("model", JSON.stringify(model))
    const attachement = [...model.attachements];
    attachement.map((item) => formData.append("attachments[]", item))

    setIsDisabled(true)
    wtApiCall(
      'purchase_order' + (editId > 0 ? '/update/' + editId : ''),
      formData,
      'post',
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
        'purchase_order/' + editId,
        {},
        'get',
        (response) => {
          setModel(response.data)
          Base.dropdownData("tax_heads", { branch_id: response.data.branch_id }, [setTaxHeads], 1)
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
        Base.dropdownData("tax_heads", { branch_id: val.value }, [setTaxHeads], 1)
      }
      else {
        setTaxHeads([])
      }
    }
    else if (key === 'party_id') {
      record.party_id = val
      if (val !== null || val !== 0) {
        customers.map((item) => {
          if (item.value === val) {
            record.contact_person = item.contact_person
          }
        })
      }
      else {
        record.contact_person = ''
      }
    }
    else if (key === 'internal_requisition') {
      record.ir_id = val.value
      if (val.value !== 0) {
        wtApiCall(
          'internal_requisition/' + val.value,
          {},
          'get',
          (response) => {
            setModel(response.data)
            console.log(response)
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
    
    else if (key === 'attachements') {
      let attachement = [...record.attachements]
      attachement = val
      record['attachements'] = attachement;
    }
    else {
      record[key] = val
    }
    setModel(record)
  }


  const addItem = () => {
    let record = { ...model }
    const detail = { ...PurchaseOrderDetailModel } // generating the sale order model
    const purchase_order_detail=[...record.purchase_order_details]
    purchase_order_detail.push(detail)
    record.purchase_order_details=purchase_order_detail
    setModel(record)
  }

  const deleteItem = (index) => {
    let record = { ...model }
    record.purchase_order_details.splice(index, 1)
    setModel(record)
  }

  const calculateTotalValues = () => {
    let totalItems = 0;
    let totalDiscount = 0
    let totalTax = 0
    let grandTotal = 0
    let record = [...model.purchase_order_details]

    record.map((list) => {
      totalItems += parseFloat(list.total_price)
      totalDiscount += parseFloat(list.discount_amount)
      totalTax += parseFloat(list.tax_amount)
      grandTotal += parseFloat(list.net_total)
    })

    return (
      <div style={{ textAlign: 'right', fontSize: 14 }}>
        <label htmlFor="">{wtFormatRoundedValue(totalItems, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(totalDiscount, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(totalTax, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(grandTotal, PURCHASE_ORDER_CURRENCY_SYMBOL, '', 3)}</label>
      </div>
    )
  }

  useEffect(() => {
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }

  const { code, branch,ir_id, branch_id, party, party_id, project, project_id, customer_po_date, customer_po_no, po_date, expected_delivery_date, other_erp_po_no, terms_and_condition, status, contact_person, purchase_order_details, attachements } = model
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Purchase Order</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
      
            {editId > 0 && status === PURCHASE_ORDER_STATUS_JUST_PLACED && status !== PURCHASE_ORDER_STATUS_CANCELLED && Base.hasRights("Approve Purchase Order") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                style={{ float: 'right' }}
                onClick={() => handleStatus(PURCHASE_ORDER_STATUS_APPROVED, editId)}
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
                    <label>PO No. *</label>
                    <CFormInput
                      placeholder="Enter Code"
                      value={code}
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
                    <label>IR *</label>
                    <WidgetInternalRequisitionSelector
                      InternalRequisition={InternalRequisition}
                      onChange={(values) => changeValues("internal_requisition", values)}
                      displayValue={ir_id}
                      reloadDropdownData={() => reloadInternalRequisition}
                      viewOnly={viewOnly}
                      value={ir_id}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Project *</label>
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
                    <label>Customer *</label>
                    <WidgetCustomerSelector
                      onChange={(value) => changeValues("party_id", value)}
                      customers={customers}
                      displayValue={party ? party.name : ''}
                      value={party_id}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadCustomers()}
                    />
                    {errors.party_id && <ErrorMessage messages={errors.party_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Contact Person *</label>
                    <CFormInput
                      placeholder="Enter POC"
                      value={contact_person}
                      onChange={(ev) => changeValues('contact_person', ev.target.value)}
                      className={errors.contact_person ? 'is-invalid' : ''}
                    />
                    {errors.contact_person && <ErrorMessage messages={errors.contact_person} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Customer PO Date</label>
                    <CFormInput
                      placeholder="Enter PO Date"
                      value={customer_po_date}
                      onChange={(ev) => changeValues('customer_po_date', ev.target.value)}
                      type='date'
                      className={errors.customer_po_date ? 'is-invalid' : ''}
                    />
                    {errors.customer_po_date && <ErrorMessage messages={errors.customer_po_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>PO Date *</label>
                    <CFormInput
                      placeholder="Enter PO Date"
                      value={po_date}
                      onChange={(ev) => changeValues('po_date', ev.target.value)}
                      type='date'
                      className={errors.po_date ? 'is-invalid' : ''}
                    />
                    {errors.po_date && <ErrorMessage messages={errors.po_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Expected Delivery Date *</label>
                    <CFormInput
                      placeholder="Enter Delivery Date"
                      value={expected_delivery_date}
                      onChange={(ev) => changeValues('expected_delivery_date', ev.target.value)}
                      type='date'
                      className={errors.expected_delivery_date ? 'is-invalid' : ''}
                    />
                    {errors.expected_delivery_date && <ErrorMessage messages={errors.expected_delivery_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Customer PO No.</label>
                    <CFormInput
                      placeholder="Enter PO No."
                      value={customer_po_no}
                      onChange={(ev) => changeValues('customer_po_no', ev.target.value)}
                      className={errors.customer_po_no ? 'is-invalid' : ''}
                    />
                    {errors.customer_po_no && <ErrorMessage messages={errors.customer_po_no} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Other ERP PO No.</label>
                    <CFormInput
                      placeholder="Enter Other PO No."
                      value={other_erp_po_no}
                      onChange={(ev) => changeValues('other_erp_po_no', ev.target.value)}
                      className={errors.other_erp_po_no ? 'is-invalid' : ''}
                    />
                    {errors.other_erp_po_no && <ErrorMessage messages={errors.other_erp_po_no} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Status</label>
                    <WidgetSelector
                      options={PURCHASE_ORDER_STATUS_DROPDOWN_OPTIONS}
                      selectedValue={status}
                      displayValue={PURCHASE_ORDER_STATUS_NAME[status]}
                      viewOnly={true}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
                  </div>
                </CCol>
              </CRow>
              <br />

              <CNav variant="tabs">
                <CNavItem>
                  <CNavLink href="#" onClick={() => setCurrentTab(CURRENT_TAB_DETAILS)} active={currentTab === CURRENT_TAB_DETAILS}>
                    Details
                  </CNavLink>
                </CNavItem>
                <CNavItem>
                  <CNavLink href="#" onClick={() => setCurrentTab(CURRENT_TAB_ATTACHMENTS)} active={currentTab === CURRENT_TAB_ATTACHMENTS}>Attachements</CNavLink>
                </CNavItem>
              </CNav>
              <br />
              <div>
                {currentTab === CURRENT_TAB_DETAILS && (
                  <>
                    {!viewOnly && !ir_id && (
                      <CButton
                        color="success"
                        className="text-white btn-sm"
                        style={{ float: 'right' }}
                        onClick={() => addItem()}
                      >Add Item</CButton>
                    )}
                    <br />
                    <br />

                    <PODetails
                      purchase_order_details={purchase_order_details}
                      setDetails={(values) => changeValues('purchase_order_details', values)}
                      taxHeads={taxHeads}
                      reloadTaxHeads={() => Base.dropdownData('tax_heads', { branch_id: branch_id }, [setTaxHeads], 1)}
                      viewOnly={viewOnly}
                      deleteItem={deleteItem}
                    />
                  </>
                )}
                {currentTab === CURRENT_TAB_ATTACHMENTS && (
                  <>
                    <br />
                    <WidgetMediaUploader
                      onChange={(e) => changeValues('attachements', e)}
                      attachments={attachements}
                      isDisabled={viewOnly}
                    />
                  </>
                )}
              </div>
              <br />
              <CRow>
                <CCol md={8}>
                  <div className="form-group">
                    <label htmlFor="">Terms And Condition</label>
                    <textarea className='form-control' onChange={(ev) => changeValues("terms_and_condition", ev.target.value)}>{terms_and_condition}</textarea>
                  </div>
                </CCol>
                <CCol md={2} style={{ marginTop: '1%' }}>
                  <div style={{ textAlign: 'left', fontSize: 14 }}>

                    <label htmlFor="">Items Total</label>
                    <br />
                    <label htmlFor="">Total Discount</label>
                    <br />
                    <label htmlFor="">Total Tax</label>
                    <br />
                    <label htmlFor="">Grand Total</label>
                  </div>
                </CCol>
                <CCol md={2} style={{ marginTop: '1%' }}>
                  {calculateTotalValues()}
                </CCol>
              </CRow>
              <br />
              <div>
                {editId > 0 && (
                  <div>
                    <small style={{ fontSize: 12, fontFamily: 'Helvetica' }}>Created By: {model.created_by.name}</small>
                    &nbsp;
                    &nbsp;
                    &nbsp;
                    <small style={{ fontSize: 12, fontFamily: 'Helvetica' }}>Created At: {wtGetDateTimeFormat(model.created_at)}</small>
                    &nbsp;
                    &nbsp;
                    &nbsp;
                    {model.approved_at && (
                      <>
                        <small style={{ fontSize: 12, fontFamily: 'Helvetica' }}>Approved By: {model.approved_by.name}</small>
                        &nbsp;
                        &nbsp;
                        &nbsp;
                        <small style={{ fontSize: 12, fontFamily: 'Helvetica' }}>Approved At: {wtGetDateTimeFormat(model.approved_at)}</small>

                      </>

                    )}
                  </div>
                )}
                <hr style={{ marginTop: 0 }} />
              </div>
              <CButton color="secondary" className='text-white' onClick={() => onClose()} disabled={isDisabled} style={{ float: 'right', marginLeft: '1%' }}>
                Close
              </CButton>

              {!viewOnly && (
                <CButton color="primary" onClick={() => save()} disabled={isDisabled} style={{ float: 'right' }}>
                  {editId > 0 ? 'Save' : 'Create'} Purchase Order
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
