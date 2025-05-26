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
import { GOODS_RECEIVED_NOTE_STATUS_APPROVED, GOODS_RECEIVED_NOTE_STATUS_CANCELLED, GOODS_RECEIVED_NOTE_STATUS_DROPDOWN_OPTIONS, GOODS_RECEIVED_NOTE_STATUS_JUST_PLACED, GOODS_RECEIVED_NOTE_STATUS_NAME } from 'src/models/goods-received-note'
import WidgetCustomerSelector from 'src/widgets/Selectors/WidgetCustomerSelector'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { useDispatch } from 'react-redux'
import BaseListing from 'src/BaseListings'
import GoodsReceivedDetails from './GoodsReceivedDetails'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import WidgetPurchaseOrderSelector from 'src/widgets/Selectors/WidgetPurchaseOrderSelector'
import { GoodsReceivedNoteModel } from 'src/models/goods-received-note'
import { PurchaseOrderModel } from 'src/models/purchase_order'
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'
import { useLocation } from 'react-router-dom';
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import dayjs from 'dayjs'

export default function Form(props) {
  const dispatch = useDispatch()
  const location = useLocation();
  const { selectedBranchId, selectedBranch, selectedPurchaseOrderId, selectedPurchaseOrder } = location.state || {};
  const Base = new BaseListing('goods_received_notes')
  const { onClose, editId, viewOnly, branches, reloadBranches, customers, reloadCustomers, projects, reloadProjects, handleStatus } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState(GoodsReceivedNoteModel)
  const [errors, setErrors] = useState([])
  const [purchaseOrders, setPurchaseOrders] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [detailLoading, setDetailLoading] = useState(false)

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'goods_received_note' + (editId > 0 ? '/' + editId : ''),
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
        'goods_received_note/' + editId,
        {},
        'get',
        (response) => {
          const { data } = response
          setModel(response.data)
          Base.dropdownData("purchase_orders,warehouses", { branch_id: data.branch_id }, [setPurchaseOrders, setWarehouses], 1)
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
  const getPOData = (val) => {
    setDetailLoading(true)

    wtApiCall(
      'purchase_order/' + val,
      {},
      'GET',
      (response) => {
        const receive = { ...model }
        const { data } = response
        receive.purchase_order = data
        receive.purchase_order_id = data.id
        receive.branch_id = data.branch_id
        receive.project_id = data.project_id
        receive.project = data.project
        receive.party_id = data.party_id
        receive.party = data.party
        receive.goods_received_note_details = data.purchase_order_details

        setModel(receive)
        setDetailLoading(false)
      },
      (error) => {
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
        Base.dropdownData("purchase_orders,warehouses", { branch_id: val.value }, [setPurchaseOrders, setWarehouses], 1)
      }
      else {
        record.purchase_order = PurchaseOrderModel
        record.sale_order_id = 0
        record.goods_received_note_details = []
        record.purchase_order_id = 0
         record.project_id = null
        record.project = { name: '' }
        record.party_id = null
        record.party = { name: '' }
        record.warehouse_id =0
        record.received_date = null
        setDetailLoading(false)
      }
    }
    else if (key === 'purchase_order_id') {

      if (val.value !== 0) {
        getPOData(val.value)
      }
      else {
        record.purchase_order = PurchaseOrderModel
        record.purchase_order_id = 0
        record.project_id = null
        record.project = { name: '' }
        record.party_id = null
        record.party = { name: '' }
        record.goods_received_note_details = []
         record.warehouse_id =0
        record.received_date = null
        setDetailLoading(false)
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
    else if (key === 'warehouse_id') {
      record.warehouse.name = val.label
      record.warehouse_id = val.value
    }
    else {
      record[key] = val
    }
    setModel(record)
  }

  const deleteItem = (index) => {
    let record = { ...model }
    record.goods_received_note_details.splice(index, 1)
    setModel(record)
  }

  const calculateTotalValues = () => {
    let totalItems = 0;
    let totalDiscount = 0
    let totalTax = 0
    let grandTotal = 0
    let record = [...model.goods_received_note_details]

    record.map((list) => {
      totalItems += parseFloat(list.total_price)
      totalDiscount += parseFloat(list.discount_amount)
      totalTax += parseFloat(list.tax_amount)
      grandTotal += parseFloat(list.net_total)
    })

    return (
      <div style={{ textAlign: 'right', fontSize: 14 }}>
        <label htmlFor="">{wtFormatRoundedValue(totalItems, 'PKR', '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(totalDiscount, 'PKR', '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(totalTax, 'PKR', '', 3)}</label>
        <br />
        <label htmlFor="">{wtFormatRoundedValue(grandTotal, 'PKR', '', 3)}</label>
      </div>
    )
  }

  useEffect(() => {
    dispatch({ type: 'set', sidebarUnfoldable: true })
    getData()
    if (selectedPurchaseOrderId) {
      getPOData(selectedPurchaseOrderId);
    }
    if (selectedBranchId && selectedPurchaseOrderId) {
      setModel((prevModel) => ({
        ...prevModel,
        branch_id: selectedBranchId,
        purchase_order_id: selectedPurchaseOrderId,
      }));
    }
    Base.dropdownData("warehouses", { branch_id: selectedBranchId }, [setWarehouses], 1)
  }, [])
  if (isLoading) {
    return Loading
  }

  const { code, branch, branch_id, party, party_id, project, project_id, purchase_order, remarks, status, goods_received_note_details, purchase_order_id, received_date, warehouse_id, warehouse } = model

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} GRN</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            {/* {editId > 0 && status === GOODS_RECEIVED_NOTE_STATUS_APPROVED && Base.hasRights("Cancel Sale Orders") && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                style={{ float: 'right', marginLeft: '1%' }}
                onClick={() => handleStatus(GOODS_RECEIVED_NOTE_STATUS_CANCELLED, editId)}
              >
                Cancel
              </CButton>
            )} */}
            {editId > 0 && status === GOODS_RECEIVED_NOTE_STATUS_JUST_PLACED && status !== GOODS_RECEIVED_NOTE_STATUS_CANCELLED && Base.hasRights("Approve Goods Received Note") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                style={{ float: 'right' }}
                onClick={() => handleStatus(GOODS_RECEIVED_NOTE_STATUS_APPROVED, editId)}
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
                    <label>GRN No. *</label>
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
                      displayValue={selectedBranch ? selectedBranch : branch.name}
                      reloadDropdownData={() => reloadBranches}
                      viewOnly={viewOnly}
                      value={branch_id}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Purchase Order *</label>
                    <WidgetPurchaseOrderSelector
                      purchase_orders={purchaseOrders}
                      onChange={(values) => changeValues("purchase_order_id", values)}
                      displayValue={selectedPurchaseOrder ? selectedPurchaseOrder : purchase_order.code}
                      reloadDropdownData={() => Base.dropdownData("purchase_orders", { branch_id: branch_id }, [setPurchaseOrders], 1)}
                      viewOnly={viewOnly}
                      value={purchase_order_id}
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
                    <label>Vender/Customer</label>
                    <WidgetCustomerSelector
                      onChange={(value) => changeValues("party_id", value)}
                      customers={customers}
                      displayValue={party ? party.name : ''}
                      value={party_id}
                      viewOnly={true}
                      reloadDropdownData={() => reloadCustomers()}
                      placeholder={"Select Customer"}
                    />
                    {errors.party_id && <ErrorMessage messages={errors.party_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Contact Person </label>
                    <CFormInput
                      placeholder="Enter POC"
                      value={purchase_order.contact_person}
                      onChange={(ev) => changeValues('contact_person', ev.target.value)}
                      className={errors.contact_person ? 'is-invalid' : ''}
                      disabled={true}
                    />
                    {errors.contact_person && <ErrorMessage messages={errors.contact_person} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>PO Date </label>
                    <CFormInput
                      placeholder="Enter PO Date"
                      value={purchase_order.po_date}
                      onChange={(ev) => changeValues('po_date', ev.target.value)}
                      type='date'
                      className={errors.po_date ? 'is-invalid' : ''}
                      disabled={true}
                    />
                    {errors.po_date && <ErrorMessage messages={errors.po_date} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Warehouse *</label>
                    <WidgetWarehouseSelector
                      warehouses={warehouses}
                      onChange={(values) => changeValues("warehouse_id", values)}
                      displayValue={warehouse.name}
                      reloadDropdownData={() => Base.dropdownData("warehouses", { branch_id: branch_id }, [setWarehouses], 1)}
                      viewOnly={viewOnly}
                      value={warehouse_id}
                    />
                    {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Receive Date *</label>
                    <WidgetDatePicker
                      placeholder="Enter Receive Date"
                      value={received_date}
                      setDate={(value) => changeValues('received_date', value)}
                      className={errors.received_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                      disabledDates={(current) => current && (current > dayjs() || current < dayjs(purchase_order.po_date, 'YYYY-MM-DD'))}
                    />
                    {/* <CFormInput
                      placeholder="Enter Receive Date"
                      value={received_date}
                      onChange={(ev) => changeValues('received_date', ev.target.value)}
                      type='date'
                      className={errors.received_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                    /> */}
                    {errors.received_date && <ErrorMessage messages={errors.received_date} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Status</label>
                    <WidgetSelector
                      options={GOODS_RECEIVED_NOTE_STATUS_DROPDOWN_OPTIONS}
                      selectedValue={status}
                      displayValue={GOODS_RECEIVED_NOTE_STATUS_NAME[status]}
                      viewOnly={true}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
                  </div>
                </CCol>

              </CRow>
              <br />
              <div>
                <br />
                <br />
                {detailLoading && (
                  Loading
                )}
                {goods_received_note_details.length > 0 && !detailLoading && (
                  <GoodsReceivedDetails
                    goods_received_note_details={goods_received_note_details}
                    setDetails={(values) => changeValues('goods_received_note_details', values)}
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
                    <textarea className='form-control' onChange={(ev) => changeValues("remarks", ev.target.value)}>{remarks}</textarea>
                  </div>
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
                  {editId > 0 ? 'Save' : 'Create'} GRN
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
