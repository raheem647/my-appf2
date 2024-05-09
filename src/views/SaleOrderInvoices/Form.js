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
import { SaleOrderModel } from 'src/models/sale-orders'
import WidgetCustomerSelector from 'src/widgets/Selectors/WidgetCustomerSelector'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { useDispatch } from 'react-redux'
import BaseListing from 'src/BaseListings'
import InvoiceDetails from './InvoiceDetails'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import { SALE_ORDER_INVOICES_CURRENCY_SYMBOL, SALE_ORDER_INVOICES_STATUS_APPROVED, SALE_ORDER_INVOICES_STATUS_CANCELLED, SALE_ORDER_INVOICES_STATUS_DROPDOWN_OPTIONS, SALE_ORDER_INVOICES_STATUS_JUST_PLACED, SALE_ORDER_INVOICES_STATUS_NAME, SALE_ORDER_INVOICES_TYPE_DROPDOWN_OPTIONS, SALE_ORDER_INVOICES_TYPE_NAME, SaleOrderInvoiceModel } from 'src/models/sale-order-invoice'
import { SaleOrderInvoiceDetailParseArray } from 'src/models/sale-order-invoice-detail'
import WidgetSaleOrderSelector from 'src/widgets/Selectors/WidgetSaleOrderSelector'
import WidgetSaleOrderDeliverySelector from 'src/widgets/Selectors/WidgetSaleOrderDeliverySelector'

export default function Form(props) {
  const dispatch = useDispatch()
  const Base = new BaseListing('sale_order_invoices')
  const { onClose, editId, viewOnly, branches, reloadBranches, customers, reloadCustomers, projects, reloadProjects, handleStatus } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [SodPlaceholder, setSodPlaceholder] = useState('Select SOD')
  const [model, setModel] = useState(SaleOrderInvoiceModel)
  const [errors, setErrors] = useState([])
  const [saleOrders, setSaleOrders] = useState([])
  const [saleOrderDeliveries, setSaleOrderDeliveries] = useState([])
  const [deliveryId, setDeliveryId] = useState(0)
  const [deliveryName, setDeliveryName] = useState('')
  const [deliveries, setDeliveries] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'sale_order_invoices' + (editId > 0 ? '/' + editId : ''),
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
        'sale_order_invoices/' + editId,
        {},
        'get',
        (response) => {
          setModel(response.data)
          Base.dropdownData("sale_order_deliveries", { sale_order_id: response.data.sale_order_id }, [setSaleOrderDeliveries], 1)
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

  const getSaleOrderDetails = (value) => {
    setSodPlaceholder('Fetching SOD details...')
    wtApiCall(
      'sale_orders/' + value,
      {},
      'GET',
      (response) => {
        const delivery = { ...model }
        const { data } = response
        delivery.sale_order = data
        delivery.sale_order_id = data.id
        delivery.project_id = data.project_id
        delivery.project = data.project
        delivery.party_id = data.party_id
        delivery.party = data.party

        // delivery.sale_order_delivery_details = data.sale_order_details
        setModel(delivery)
        setSodPlaceholder('Select SOD')
      },
      (error) => {
        setSodPlaceholder('Select SOD')
        lzNotifyErrorMessageFromResult(error)
      }
    )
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
        Base.dropdownData("sale_orders", { branch_id: val.value }, [setSaleOrders], 1)
      }
      else {
        record.sale_order = { ...SaleOrderModel }
        record.sale_order_id = 0
        record.project_id = null
        record.project = { name: '' }
        record.party_id = null
        record.party = { name: '' }
        record.sale_order_invoice_details = []
      }
    }
    else if (key === 'sale_order_id') {
      if (val.value !== 0) {
        getSaleOrderDetails(val.value)
        Base.dropdownData("sale_order_deliveries", { sale_order_id: val.value }, [setSaleOrderDeliveries], 1)
      }
      else {
        record.sale_order = { ...SaleOrderModel }
        record.sale_order_id = 0
        record.project_id = null
        record.project = { name: '' }
        record.party_id = null
        record.party = { name: '' }
        record.sale_order_invoice_details = []
      }
    }
    else if (key == 'sale_order_delivery_id') {
      setDeliveryId(val.value)
      setDeliveryName(val.label)
    }
    else if (key === 'type') {
      record.type = val.value
    }
    else {
      record[key] = val
    }
    setModel(record)
  }


  const deleteItem = (delivery_id) => {
    let record = { ...model }
    let sale_order_invoice_details = [...record.sale_order_invoice_details]
    for (var i = 0; i < sale_order_invoice_details.length; i++) {
      if (sale_order_invoice_details[i].sale_order_delivery_id === delivery_id) {
        sale_order_invoice_details.splice(i, 1)
        i--;// Decrement i to adjust for the removed item
      }
    }

    record.sale_order_invoice_details = sale_order_invoice_details
    setModel(record)
  }

  const calculateTotalValues = () => {
    let totalItems = 0;
    let totalDiscount = 0
    let totalTax = 0
    let grandTotal = 0
    let record = [...model.sale_order_invoice_details]

    record.map((list) => {
      totalItems += parseFloat(list.total_price)
      totalDiscount += parseFloat(list.discount_amount)
      totalTax += parseFloat(list.tax_amount)
      grandTotal += parseFloat(list.net_total)
    })

    return (
      <div style={{ textAlign: 'right', fontSize: 14 }}>
        <label htmlFor="">{wtFormatRoundedValue(totalItems, SALE_ORDER_INVOICES_CURRENCY_SYMBOL, '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(totalDiscount, SALE_ORDER_INVOICES_CURRENCY_SYMBOL, '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(totalTax, SALE_ORDER_INVOICES_CURRENCY_SYMBOL, '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(grandTotal, SALE_ORDER_INVOICES_CURRENCY_SYMBOL, '', 3)}</label>
      </div>
    )
    return null
  }

  const addDelivery = () => {
    if (deliveryId > 0) {
      setIsAdding(true)
      wtApiCall(
        `sale_order_invoices/delivery/${deliveryId}`,
        {},
        'GET',
        (response) => {
          const record = { ...model }
          const { data } = response;
          const saleOrderDelivery = data.delivery
          // const saleOrderDeliveryDetails = data.details

          const saleOrderDeliveryDetails = SaleOrderInvoiceDetailParseArray(data.details)
          if (record.sale_order_invoice_details.length > 0) {
            //If Delivery already added
            for (var i = 0; i < record.sale_order_invoice_details.length; i++) {
              if (record.sale_order_invoice_details[i].sale_order_delivery_id === saleOrderDelivery.id) {
                lzNotifyErrorMessageFromResult("Delivery " + saleOrderDelivery.code + " already added!");
                return
              }
            }
          }
          setDeliveries(oldDeliveries => [...oldDeliveries, saleOrderDelivery])
          for (let i = 0; i < saleOrderDeliveryDetails.length; i++) {
            let maxQuantity = ((+saleOrderDeliveryDetails[i].delivering_quantity - +saleOrderDeliveryDetails[i].invoiced_quantity));
            if (maxQuantity > 0) {
              //Get Maximum quantity to be invoiced
              const deliveryDetails = [...record.sale_order_invoice_details];

              deliveryDetails.push({
                sale_order_id: saleOrderDeliveryDetails[i].sale_order_id,
                sale_order_detail_id: saleOrderDeliveryDetails[i].sale_order_detail_id,
                sale_order_delivery_detail_id: saleOrderDeliveryDetails[i].sale_order_delivery_detail_id,
                sale_order_id: saleOrderDeliveryDetails[i].sale_order_id,
                item_id: saleOrderDeliveryDetails[i].item_id,
                item_unit_id: saleOrderDeliveryDetails[i].item_unit_id,
                item_brand_id: saleOrderDeliveryDetails[i].item_brand_id,
                sale_order_delivery_id: saleOrderDeliveryDetails[i].sale_order_delivery_id,
                sale_order_delivery_code: saleOrderDeliveryDetails[i].sale_order_delivery.code,
                item_unit: { ...saleOrderDeliveryDetails[i].item_unit },
                item_brand: { ...saleOrderDeliveryDetails[i].item_brand },
                item_name: saleOrderDeliveryDetails[i].item_name,
                ordered_quantity: +saleOrderDeliveryDetails[i].sale_order_detail.quantity,
                unit_price: +saleOrderDeliveryDetails[i].sale_order_detail.unit_price,
                delivering_quantity: +saleOrderDeliveryDetails[i].delivering_quantity,
                invoiced_quantity: +saleOrderDeliveryDetails[i].invoiced_quantity,
                invoice_quantity: +saleOrderDeliveryDetails[i].invoice_quantity,
                total_price: saleOrderDeliveryDetails[i].total_price,
                discount_amount: +saleOrderDeliveryDetails[i].discount_amount,
                discount_rate: +saleOrderDeliveryDetails[i].discount_rate,
                tax_rate: +saleOrderDeliveryDetails[i].sale_order_detail.rate,
                tax_amount: +saleOrderDeliveryDetails[i].tax_amount,
                net_total: +saleOrderDeliveryDetails[i].net_total,
              });

              record.sale_order_invoice_details = deliveryDetails
            }
          }
          setModel(record)
          setDeliveryId(0)
          setDeliveryName('')
          setIsAdding(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        }
      )
    }
    else {
      alert("Please select a delivery first.")
    }
  }

  useEffect(() => {
    dispatch({ type: 'set', sidebarUnfoldable: true })
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }

  const { code, branch, branch_id, party, party_id, project, project_id, invoice_date, due_date, type, remarks, status, sale_order_invoice_details, sale_order, sale_order_id } = model
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Invoice</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            {/* {editId > 0 && status === SALE_ORDER_INVOICES_STATUS_APPROVED && Base.hasRights("Cancel Sale Order Invoices") && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                style={{ float: 'right', marginLeft: '1%' }}
                onClick={() => handleStatus(SALE_ORDER_INVOICES_STATUS_CANCELLED, editId)}
              >
                Cancel
              </CButton>
            )} */}
            {editId > 0 && status === SALE_ORDER_INVOICES_STATUS_JUST_PLACED && status !== SALE_ORDER_INVOICES_STATUS_CANCELLED && Base.hasRights("Approve Sale Order Invoices") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                style={{ float: 'right' }}
                onClick={() => handleStatus(SALE_ORDER_INVOICES_STATUS_APPROVED, editId)}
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
                    <label>Invoice No. *</label>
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
                    <label>Type *</label>
                    <WidgetSelector
                      options={SALE_ORDER_INVOICES_TYPE_DROPDOWN_OPTIONS}
                      selectedValue={type}
                      displayValue={SALE_ORDER_INVOICES_TYPE_NAME[type]}
                      onChange={(values) => changeValues("type", values)}
                      viewOnly={true}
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
                    <label>Sales Order *</label>
                    <WidgetSaleOrderSelector
                      sale_orders={saleOrders}
                      onChange={(values) => changeValues("sale_order_id", values)}
                      displayValue={sale_order ? sale_order.code : ''}
                      reloadDropdownData={() => Base.dropdownData("sale_orders", { branch_id: branch_id }, [setSaleOrders], 1)}
                      viewOnly={viewOnly}
                      value={sale_order_id}
                      placeHolder={SodPlaceholder}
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
                      viewOnly={true}
                      reloadDropdownData={() => reloadProjects()}
                    />
                    {errors.project_id && <ErrorMessage messages={errors.project_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Customer</label>
                    <WidgetCustomerSelector
                      onChange={(value) => changeValues("party_id", value)}
                      customers={customers}
                      displayValue={party ? party.name : ''}
                      value={party_id}
                      viewOnly={true}
                      reloadDropdownData={() => reloadCustomers()}
                    />
                    {errors.party_id && <ErrorMessage messages={errors.party_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>SOD Date *</label>
                    <CFormInput
                      placeholder="Enter SOD Date"
                      value={sale_order.sod_date}
                      onChange={(ev) => changeValues('sod_date', ev.target.value)}
                      type='date'
                      className={errors.sod_date ? 'is-invalid' : ''}
                      disabled={true}
                    />
                    {errors.sod_date && <ErrorMessage messages={errors.sod_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Invoice Date *</label>
                    <CFormInput
                      placeholder="Enter Invoice Date"
                      value={invoice_date}
                      onChange={(ev) => changeValues('invoice_date', ev.target.value)}
                      type='date'
                      className={errors.invoice_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                    />
                    {errors.invoice_date && <ErrorMessage messages={errors.invoice_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Due Date *</label>
                    <CFormInput
                      placeholder="Enter Due Date"
                      value={due_date}
                      onChange={(ev) => changeValues('due_date', ev.target.value)}
                      type='date'
                      className={errors.due_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                    />
                    {errors.due_date && <ErrorMessage messages={errors.due_date} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Status</label>
                    <WidgetSelector
                      options={SALE_ORDER_INVOICES_STATUS_DROPDOWN_OPTIONS}
                      selectedValue={status}
                      displayValue={SALE_ORDER_INVOICES_STATUS_NAME[status]}
                      viewOnly={true}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Sales Order Delivery *</label>
                    <WidgetSaleOrderDeliverySelector
                      sale_order_deliveries={saleOrderDeliveries}
                      onChange={(values) => changeValues("sale_order_delivery_id", values)}
                      displayValue={deliveryName}
                      reloadDropdownData={() => Base.dropdownData("sale_order_deliveries", { sale_order_id: sale_order_id }, [setSaleOrders], 1)}
                      viewOnly={viewOnly}
                      value={deliveryId}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>
                <CCol md={1}>
                  <CButton color='primary' style={{ marginTop: '30%' }} onClick={addDelivery}>Add</CButton>
                </CCol>
              </CRow>
              <br />
              <div>

                <br />
                {isAdding && (
                  Loading
                )}
                {sale_order_invoice_details.length > 0 && !isAdding && (
                  <InvoiceDetails
                    sale_order_invoice_details={sale_order_invoice_details}
                    setDetails={(values) => changeValues('sale_order_invoice_details', values)}
                    deliveries={deliveries}
                    viewOnly={viewOnly}
                    deleteItem={deleteItem}
                  />
                )}
              </div>
              <br />
              <CRow>
                <CCol md={8}>
                  <div className="form-group">
                    <label htmlFor="">Remarks</label>
                    <textarea className='form-control' onChange={(ev) => changeValues("remarks", ev.target.value)} value={remarks} disabled={viewOnly}></textarea>
                  </div>
                </CCol>
                <CCol md={2}>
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
                <CCol md={2}>
                  {calculateTotalValues()}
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
