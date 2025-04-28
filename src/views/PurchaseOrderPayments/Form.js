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
import { PurchaseOrderModel } from 'src/models/purchase_order'
import WidgetCustomerSelector from 'src/widgets/Selectors/WidgetCustomerSelector'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { useDispatch } from 'react-redux'
import BaseListing from 'src/BaseListings'
import PaymentDetails from './PaymentDetails'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import {
  PURCHASE_ORDER_PAYMENTS_CURRENCY_SYMBOL,
  PURCHASE_ORDER_PAYMENTS_METHOD_BANK,
  PURCHASE_ORDER_PAYMENTS_METHOD_CHEQUE,
  PURCHASE_ORDER_PAYMENTS_METHOD_DROPDOWN_OPTIONS,
  PURCHASE_ORDER_PAYMENTS_METHOD_NAME,
  PURCHASE_ORDER_PAYMENTS_STATUS_APPROVED,
  PURCHASE_ORDER_PAYMENTS_STATUS_CANCELLED,
  PURCHASE_ORDER_PAYMENTS_STATUS_DROPDOWN_OPTIONS,
  PURCHASE_ORDER_PAYMENTS_STATUS_JUST_PLACED,
  PURCHASE_ORDER_PAYMENTS_STATUS_NAME,
  PURCHASE_ORDER_PAYMENTS_TYPE_DROPDOWN_OPTIONS,
  PURCHASE_ORDER_PAYMENTS_TYPE_NAME,
  PurchaseOrderPaymentModel,
} from 'src/models/purchase-order-payment'
import { PurchaseOrderPaymentDetailParseArray } from 'src/models/purchase-order-payment-detail'
import WidgetPurchaseOrderSelector from 'src/widgets/Selectors/WidgetPurchaseOrderSelector'
import WidgetGoodsReceivedNoteSelector from 'src/widgets/Selectors/WidgetGoodsReceivedNoteSelector'
import { useLocation } from 'react-router-dom'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import dayjs from 'dayjs'
import { PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CHEQUE } from 'src/models/petty-cash-additional-payments'
import WidgetBankAccountSelector from 'src/widgets/Selectors/WidgetBankAccountSelector'
import WidgetChequeSelector from 'src/widgets/Selectors/WidgetChequeSelector'
import WidgetCashAccountSelector from 'src/widgets/Selectors/WidgetCashAccountSelector'
export default function Form(props) {
  const dispatch = useDispatch()
  const location = useLocation()
  const {
    selectedBranchId,
    selectedBranch,
    selectedGRNId,
    selectedGRN,
    selectedPurchaseOrderId,
    selectedPurchaseOrder,
  } = location.state || {}
  const Base = new BaseListing('purchase_order_payments')
  const {
    onClose,
    editId,
    viewOnly,
    branches,
    reloadBranches,
    customers,
    reloadCustomers,
    projects,
    reloadProjects,
    handleStatus,
  } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isAdding, setIsAdding] = useState(false)
  const [SodPlaceholder, setSodPlaceholder] = useState('Select PO')
  const [model, setModel] = useState(PurchaseOrderPaymentModel)
  const [errors, setErrors] = useState([])
  const [purchaseOrders, setPurchaseOrders] = useState([])
  const [goodsReceivedNotes, setGoodsReceivedNotes] = useState([])
  const [receiveId, setReceiveId] = useState(0)
  const [receiveName, setReceiveName] = useState('')
  const [receives, setReceives] = useState([])
  const [bank_accounts, setBankAccounts] = useState([]);
  const [cashAccounts, setCashAccounts] = useState([]);
  const [cheques, setCheques] = useState([]);

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'purchase_order_payments' + (editId > 0 ? '/' + editId : ''),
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
        'purchase_order_payments/' + editId,
        {},
        'get',
        (response) => {
          setModel(response.data)
          Base.dropdownData(
            'goods_received_notes',
            { purchase_order_id: response.data.purchase_order_id },
            [setGoodsReceivedNotes],
            1,
          )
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

  const getPurchaseOrderDetails = (value) => {
    setSodPlaceholder('Fetching PO details...')
    wtApiCall(
      'purchase_order/' + value,
      {},
      'GET',
      (response) => {
        const receive = { ...model }
        const { data } = response
        receive.purchase_order = data
        receive.branch_id = data.branch_id
        receive.branch = data.branch
        receive.purchase_order_id = data.id
        receive.project_id = data.project_id
        receive.project = data.project
        receive.party_id = data.party_id
        receive.party = data.party
        receive.payment_date = ''

        // receive.goods_received_note_details = data.purchase_order_details
        setModel(receive)
        setSodPlaceholder('Select PO')
      },
      (error) => {
        setSodPlaceholder('Select PO')
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const getPOData = (val) => {
    Base.dropdownData(
      'goods_received_notes',
      { purchase_order_id: val },
      [setGoodsReceivedNotes],
      1,
    )
  }

  const changeValues = (key, val) => {
    let record = { ...model }
    if (key === 'status') {
      record.status = val ? 1 : 0
    } else if (key === 'branch_id') {
      record.branch_id = val.value
      record.branch.name = val.label
      if (val.value !== 0) {
        Base.dropdownData('purchase_orders', { branch_id: val.value }, [setPurchaseOrders], 1)
      } else {
        record.purchase_order = { ...PurchaseOrderModel }
        record.purchase_order_id = 0
        record.project_id = null
        record.project = { name: '' }
        record.party_id = null
        record.party = { name: '' }
        record.purchase_order_payment_details = []
      }
    } else if (key === 'purchase_order_id') {
      if (val.value !== 0) {
        record.payment_date = ''
        getPurchaseOrderDetails(val.value)
        getPOData(val.value)
      } else {
        record.purchase_order = { ...PurchaseOrderModel }
        record.purchase_order_id = 0
        record.project_id = null
        record.project = { name: '' }
        record.party_id = null
        record.party = { name: '' }
        record.purchase_order_payment_details = []
      }
    } else if (key == 'goods_received_note_id') {
      setReceiveId(val.value)
      setReceiveName(val.label)
    } else if (key === 'type') {
      record.type = val.value
    } else if (key === 'payment_date') {
      record.payment_date = val
      record.due_date = ''
    }
    else if (key === "payment_method") {
      record.payment_method = val.value
    }
    else if (key === "bank_account_id") {
      record.bank_account_id = val.value
      record.bank_account = { name: val.label }
      if (val.value !== 0) Base.dropdownData("cheques", { bank_account_id: val.value }, [setCheques], 1)
      else setCheques([])
    }
    else if (key === "cheque_book_detail_id") {
      record.cheque_book_detail_id = val.value
      record.cheque_book_detail = { cheque_no: val.label }
    }
    else if (key === 'cash_account_id') {
      record.cash_account = { name: val.label }
      record.cash_account_id = val.value
    }
    else {
      record[key] = val
    }
    setModel(record)
  }

  const deleteItem = (receive_id) => {
    let record = { ...model }
    let purchase_order_payment_details = [...record.purchase_order_payment_details]
    for (var i = 0; i < purchase_order_payment_details.length; i++) {
      if (purchase_order_payment_details[i].goods_received_note_id === receive_id) {
        purchase_order_payment_details.splice(i, 1)
        i-- // Decrement i to adjust for the removed item
      }
    }

    record.purchase_order_payment_details = purchase_order_payment_details
    setModel(record)
  }

  const calculateTotalValues = () => {
    let totalItems = 0
    let totalDiscount = 0
    let totalTax = 0
    let grandTotal = 0
    let record = [...model.purchase_order_payment_details]

    record.map((list) => {
      totalItems += parseFloat(list.total_price ? list.total_price : 0)
      totalDiscount += parseFloat(list.discount_amount ? list.discount_amount : 0)
      totalTax += parseFloat(list.tax_amount ? list.tax_amount : 0)
      grandTotal += parseFloat(list.net_total ? list.net_total : 0)
    })

    return (
      <div style={{ textAlign: 'right', fontSize: 14 }}>
        <label htmlFor="">
          {wtFormatRoundedValue(totalItems, PURCHASE_ORDER_PAYMENTS_CURRENCY_SYMBOL, '', 3)}
        </label>
        <br />
        <label htmlFor="">
          {wtFormatRoundedValue(totalDiscount, PURCHASE_ORDER_PAYMENTS_CURRENCY_SYMBOL, '', 3)}
        </label>
        <br />
        <label htmlFor="">
          {wtFormatRoundedValue(totalTax, PURCHASE_ORDER_PAYMENTS_CURRENCY_SYMBOL, '', 3)}
        </label>
        <br />
        <label htmlFor="">
          {wtFormatRoundedValue(grandTotal, PURCHASE_ORDER_PAYMENTS_CURRENCY_SYMBOL, '', 3)}
        </label>
      </div>
    )
    return null
  }

  const addReceive = (iiii) => {
    const id = receiveId > 0 ? receiveId : iiii
    if (id > 0) {
      setIsAdding(true)
      wtApiCall(
        `purchase_order_payments/receive/${id}`,
        {},
        'GET',
        (response) => {
          const record = { ...model }
          const { data } = response
          const goodsReceivedNote = data.receive
          // const goodsReceivedNoteDetails = data.details

          const goodsReceivedNoteDetails = PurchaseOrderPaymentDetailParseArray(data.details)
          if (record.purchase_order_payment_details.length > 0) {
            //If Receive already added
            for (var i = 0; i < record.purchase_order_payment_details.length; i++) {
              if (
                record.purchase_order_payment_details[i].goods_received_note_id ===
                goodsReceivedNote.id
              ) {
                lzNotifyErrorMessageFromResult(
                  'Receive ' + goodsReceivedNote.code + ' already added!',
                  setIsAdding(false),
                )
                return
              }
            }
          }
          setReceives((oldReceives) => [...oldReceives, goodsReceivedNote])
          for (let i = 0; i < goodsReceivedNoteDetails.length; i++) {
            let maxQuantity =
              +goodsReceivedNoteDetails[i].receiving_quantity -
              +goodsReceivedNoteDetails[i].paid_quantity
            if (maxQuantity > 0) {
              //Get Maximum quantity to be payment
              const receiveDetails = [...record.purchase_order_payment_details]
              receiveDetails.push({
                purchase_order_id: goodsReceivedNoteDetails[i].purchase_order_id,
                purchase_order_detail_id: goodsReceivedNoteDetails[i].purchase_order_detail_id,
                goods_received_note_detail_id:
                  goodsReceivedNoteDetails[i].goods_received_note_detail_id,
                purchase_order_id: goodsReceivedNoteDetails[i].purchase_order_id,
                item_id: goodsReceivedNoteDetails[i].item_id,
                item_unit_id: goodsReceivedNoteDetails[i].item_unit_id,
                item_brand_id: goodsReceivedNoteDetails[i].item_brand_id,
                goods_received_note_id: goodsReceivedNoteDetails[i].goods_received_note_id,
                goods_received_note_code: goodsReceivedNoteDetails[i].goods_received_note.code,
                item_unit: { ...goodsReceivedNoteDetails[i].item_unit },
                item_brand: { ...goodsReceivedNoteDetails[i].item_brand },
                item_name: goodsReceivedNoteDetails[i].item_name,
                ordered_quantity: +goodsReceivedNoteDetails[i].purchase_order_detail.quantity,
                unit_price: +goodsReceivedNoteDetails[i].purchase_order_detail.unit_price,
                receiving_quantity: +goodsReceivedNoteDetails[i].receiving_quantity,
                paid_quantity: +goodsReceivedNoteDetails[i].paid_quantity,
                payment_quantity: +goodsReceivedNoteDetails[i].payment_quantity,
                total_price: goodsReceivedNoteDetails[i].total_price,
                discount_amount: +goodsReceivedNoteDetails[i].discount_amount,
                discount_rate: +goodsReceivedNoteDetails[i].discount_rate,
                tax_rate: +goodsReceivedNoteDetails[i].purchase_order_detail.rate,
                tax_amount: +goodsReceivedNoteDetails[i].tax_amount,
                net_total: +goodsReceivedNoteDetails[i].net_total,
                purchase_order_detail: goodsReceivedNoteDetails[i].purchase_order_detail,
              })

              record.purchase_order_payment_details = receiveDetails
            }
          }
          setModel((prevModel) => ({
            ...prevModel,
            purchase_order_payment_details: record.purchase_order_payment_details,
          }))
          // setModel(record)
          setReceiveId(0)
          setReceiveName('')
          setIsAdding(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    } else {
      alert('Please select a receive first.')
    }
  }

  useEffect(() => {
    dispatch({ type: 'set', sidebarUnfoldable: true })
    if (selectedPurchaseOrderId) {
      getPurchaseOrderDetails(selectedPurchaseOrderId)
      getPOData(selectedPurchaseOrderId)
    }
    if (selectedPurchaseOrderId && selectedGRNId) {
      setReceiveId(selectedGRNId)
      addReceive(selectedGRNId) // Ensure this is called as a function
    }

    if (selectedBranchId && selectedPurchaseOrderId) {
      setModel((prevModel) => ({
        ...prevModel,
        branch_id: selectedBranchId,
        purchase_order_id: selectedPurchaseOrderId,
      }))
    }
    Base.dropdownData("bank_accounts,cash_accounts", {}, [setBankAccounts, setCashAccounts], 1)
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }

  const {
    code,
    branch,
    branch_id,
    party,
    party_id,
    project,
    project_id,
    payment_date,
    due_date,
    type,
    remarks,
    status,
    purchase_order_payment_details,
    purchase_order,
    purchase_order_id,
    payment_method, cash_account, cash_account_id, bank_account, bank_account_id, cheque_book_detail, cheque_book_detail_id, cheque_date, cheque_no
  } = model
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Payment
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            {/* {editId > 0 && status === PURCHASE_ORDER_PAYMENTS_STATUS_APPROVED && Base.hasRights("Cancel Purchase Order Payments") && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                style={{ float: 'right', marginLeft: '1%' }}
                onClick={() => handleStatus(PURCHASE_ORDER_PAYMENTS_STATUS_CANCELLED, editId)}
              >
                Cancel
              </CButton>
            )} */}
            {editId > 0 &&
              status === PURCHASE_ORDER_PAYMENTS_STATUS_JUST_PLACED &&
              status !== PURCHASE_ORDER_PAYMENTS_STATUS_CANCELLED &&
              Base.hasRights('Approve Purchase Order Payments') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  style={{ float: 'right' }}
                  onClick={() => handleStatus(PURCHASE_ORDER_PAYMENTS_STATUS_APPROVED, editId)}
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
                    <label>Payment No. *</label>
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
                      options={PURCHASE_ORDER_PAYMENTS_TYPE_DROPDOWN_OPTIONS}
                      selectedValue={type}
                      displayValue={PURCHASE_ORDER_PAYMENTS_TYPE_NAME[type]}
                      onChange={(values) => changeValues('type', values)}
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
                      onChange={(values) => changeValues('branch_id', values)}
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
                    <label>Purchases Order *</label>
                    <WidgetPurchaseOrderSelector
                      purchase_orders={purchaseOrders}
                      onChange={(values) => changeValues('purchase_order_id', values)}
                      displayValue={
                        selectedPurchaseOrder ? selectedPurchaseOrder : purchase_order.code
                      }
                      reloadDropdownData={() =>
                        Base.dropdownData(
                          'purchase_orders',
                          { branch_id: branch_id },
                          [setPurchaseOrders],
                          1,
                        )
                      }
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
                      onChange={(value) => changeValues('project_id', value)}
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
                      onChange={(value) => changeValues('party_id', value)}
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

                  <label>Pay Through</label>
                  <WidgetSelector
                    selectedValue={payment_method}
                    displayValue={PURCHASE_ORDER_PAYMENTS_METHOD_NAME[payment_method]}
                    options={PURCHASE_ORDER_PAYMENTS_METHOD_DROPDOWN_OPTIONS}
                    showCloudIcon={false}
                    onChange={(values) => changeValues('payment_method', values)}
                    viewOnly={viewOnly}

                    className={errors.payment_method ? 'is-invalid' : ''}
                  />
                  {errors.payment_method && <ErrorMessage messages={errors.payment_method} />}

                </CCol>
                {(payment_method === PURCHASE_ORDER_PAYMENTS_METHOD_CHEQUE || payment_method === PURCHASE_ORDER_PAYMENTS_METHOD_BANK) && (
                  <>
                    <CCol md={3}>
                      <div className="form-group">
                        <label>Bank Account</label>
                        <WidgetBankAccountSelector
                          bank_accounts={bank_accounts}
                          onChange={(values) => changeValues("bank_account_id", values)}
                          reloadDropdownData={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
                          value={bank_account_id}
                          displayValue={bank_account?.name}

                          viewOnly={viewOnly}

                          className={errors.bank_id ? 'is-invalid' : ''}
                        />
                        {errors.bank_id && <ErrorMessage messages={errors.bank_id} />}
                      </div>
                    </CCol>
                  </>
                )}

                {payment_method === PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_CHEQUE && (
                  <>

                    <CCol md={3}>
                      <div className="form-group">
                        <label style={{ fontWeight: 'bold' }}>Cheque Number</label>
                        <WidgetChequeSelector
                          value={cheque_book_detail_id}
                          displayValue={cheque_book_detail?.cheque_no}
                          onChange={(values) => changeValues('cheque_book_detail_id', values)}
                          reloadDropdownData={() =>
                            Base.dropdownData(
                              'cheques',
                              { bank_account_id: bank_account_id },
                              [setCheques],
                              1,
                            )
                          }
                          viewOnly={viewOnly}
                          cheques={cheques}
                          className={errors.cheque_book_detail_id ? 'is-invalid' : ''}
                        />
                        {errors.cheque_book_detail_id && <ErrorMessage messages={errors.cheque_book_detail_id} />}
                      </div>
                    </CCol>

                    <CCol md={3}>
                      <div className="form-group">
                        <label style={{ fontWeight: 'bold' }}>Cheque Date</label>
                        <WidgetDatePicker
                          value={cheque_date}
                          setDate={(values) => changeValues("cheque_date", values)}

                          viewOnly={viewOnly}

                          className={errors.cheque_date ? 'is-invalid' : ''}
                        />
                        {errors.cheque_date && <ErrorMessage messages={errors.cheque_date} />}
                      </div>
                    </CCol>


                  </>
                )}


                {payment_method === 3 && (
                  <>
                    <CCol md={3}>
                      <div className="form-group">
                        <label>Cash Account</label>
                        <WidgetCashAccountSelector
                          cash_accounts={cashAccounts}
                          onChange={(values) => changeValues("cash_account_id", values)}
                          reloadDropdownData={() => Base.dropdownData('cash_accounts', {}, [setCashAccounts], 1)}
                          value={cash_account_id}
                          displayValue={cash_account?.name}
                          viewOnly={viewOnly}
                          className={errors.bank_id ? 'is-invalid' : ''}
                        />
                        {errors.bank_id && <ErrorMessage messages={errors.bank_id} />}
                      </div>
                    </CCol>
                  </>
                )}

                <CCol md={3}>
                  <div className="form-group">
                    <label>PO Date *</label>
                    <CFormInput
                      placeholder="Enter PO Date"
                      value={purchase_order.po_date}
                      onChange={(ev) => changeValues('po_date', ev.target.value)}
                      type="date"
                      className={errors.po_date ? 'is-invalid' : ''}
                      disabled={true}
                    />
                    {errors.po_date && <ErrorMessage messages={errors.po_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Payment Date *</label>
                    <WidgetDatePicker
                      placeholder="Enter Payment Date"
                      value={payment_date}
                      setDate={(value) => changeValues('payment_date', value)}
                      className={errors.payment_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                      disabledDates={(current) =>
                        current && current < dayjs(purchase_order.po_date, 'YYYY-MM-DD')
                      }
                    />
                    {errors.payment_date && <ErrorMessage messages={errors.payment_date} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Due Date *</label>
                    <WidgetDatePicker
                      placeholder="Enter Due Date"
                      value={due_date}
                      setDate={(value) => changeValues('due_date', value)}
                      className={errors.due_date ? 'is-invalid' : ''}
                      disabled={viewOnly}
                      disabledDates={(current) =>
                        current && current < dayjs(payment_date, 'YYYY-MM-DD')
                      }
                    />
                    {errors.due_date && <ErrorMessage messages={errors.due_date} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Status</label>
                    <WidgetSelector
                      options={PURCHASE_ORDER_PAYMENTS_STATUS_DROPDOWN_OPTIONS}
                      selectedValue={status}
                      displayValue={PURCHASE_ORDER_PAYMENTS_STATUS_NAME[status]}
                      viewOnly={true}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Goods Received Note *</label>
                    <WidgetGoodsReceivedNoteSelector
                      goods_received_notes={goodsReceivedNotes}
                      onChange={(values) => changeValues('goods_received_note_id', values)}
                      displayValue={selectedGRN ? selectedGRN : receiveName}
                      reloadDropdownData={() =>
                        Base.dropdownData(
                          'goods_received_notes',
                          { purchase_order_id: purchase_order_id },
                          [setPurchaseOrders],
                          1,
                        )
                      }
                      viewOnly={viewOnly}
                      value={receiveId}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>
                <CCol md={1}>
                  <CButton color="primary" style={{ marginTop: '30%' }} onClick={addReceive}>
                    Add
                  </CButton>
                </CCol>
              </CRow>
              <br />
              <div>
                <br />
                {isAdding && Loading}
                {purchase_order_payment_details.length > 0 && !isAdding && (
                  <PaymentDetails
                    purchase_order_payment_details={purchase_order_payment_details}
                    setDetails={(values) => changeValues('purchase_order_payment_details', values)}
                    receives={receives}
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
                    <textarea
                      className="form-control"
                      onChange={(ev) => changeValues('remarks', ev.target.value)}
                      value={remarks}
                      disabled={viewOnly}
                    ></textarea>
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
                <CCol md={2}>{calculateTotalValues()}</CCol>
              </CRow>
              <br />
              <br />
              {!viewOnly && (
                <CButton
                  color="primary"
                  style={{ float: 'right' }}
                  onClick={() => save()}
                  disabled={isDisabled}
                >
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
