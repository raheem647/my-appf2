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
    CInputGroup,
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
  
  import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
  import { useDispatch } from 'react-redux'
  import BaseListing from 'src/BaseListings'
  import { PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_CHEQUE, PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_DROPDOWN_OPTIONS } from 'src/models/purchase-order-advance-payment'
  import WidgetBankAccountSelector from 'src/widgets/Selectors/WidgetBankAccountSelector'
  import { wtRoundValue } from 'src/helpers/commons/utils'
  import { decimalRegex } from 'src/helpers/commons/regular_expressions/specific_format'
  import { PURCHASE_ORDER_AMOUNT_ROUND_DECIMAL_PLACE } from 'src/models/purchase_order'
  export default function Form(props) {
    const dispatch = useDispatch()
    const Base = new BaseListing('sale_orders')
    const { onClose, editId, viewOnly, bank_accounts, reloadBankAccounts, SaleOrderData, balanceAmount } = props
    const [isDisabled, setIsDisabled] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [showChequeFields, isShowChequeFields] = useState(false)
  
    const [errors, setErrors] = useState([])
    const [model, setModel] = useState(SaleOrderAdvancePayment)
  
    const save = () => {
      const addData = {
        sale_order_id: SaleOrderData.id,
        branch_id: SaleOrderData.branch_id,
        party_id: SaleOrderData.party_id,
        project_id: SaleOrderData.project_id,
        status: 1,
        type: 1,
      }
      const updatedModel = { ...model, ...addData }
      wtApiCall(
        'sale_order_advance_receipt' + (editId > 0 ? '/update/' + editId : ''),
        updatedModel,
        'post',
        (response) => {
          // setIsDisabled(false)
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
          'sale_order_advance_receipt/' + editId,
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
      if (key === 'bank_account_id') {
        record.bank_account_id = val.value
        record.bank.name = val.label
      }
      else if (key === 'paid_through') {
        record.paid_through = val.value
        if (val.value !== PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_CHEQUE) {
          record.cheque_date = ''
          record.cheque_no = ''
        }
      }
      else if (key === 'hash_amount') {
        const { grand_total, full_advance_received } = SaleOrderData
        const roundedValue = wtRoundValue(val, PURCHASE_ORDER_AMOUNT_ROUND_DECIMAL_PLACE)
        const balance = grand_total - full_advance_received
        if (editId > 0) {
          if (decimalRegex.test(roundedValue) && parseFloat(roundedValue) <= (grand_total)) {
            record['hash_amount'] = roundedValue ? roundedValue : 0;
          }
          else {
            record['hash_amount'] = wtRoundValue(grand_total, PURCHASE_ORDER_AMOUNT_ROUND_DECIMAL_PLACE);
          }
        }
        else {
          if (decimalRegex.test(roundedValue) && parseFloat(roundedValue) <= (wtRoundValue(balance))) {
            record['hash_amount'] = val ? val : 0;
          }
          else {
            record['hash_amount'] = wtRoundValue(balance, PURCHASE_ORDER_AMOUNT_ROUND_DECIMAL_PLACE);
          }
        }
      }
      else {
        record[key] = val
      }
      setModel(record)
    }
  
  
  
    useEffect(() => {
      dispatch({ type: 'set', sidebarUnfoldable: true })
      getData()
    }, [])
  
  
    if (isLoading) {
      return Loading
    }
    return (
      <CRow>
        <CCol md={12}>
          <CForm>
            <CRow>
              <CCol md={3}>
                <CInputGroup>
                  <label style={{ fontSize: '13px' }}><b>Bank Account</b></label>
                  <WidgetBankAccountSelector
                    viewOnly={viewOnly}
                    value={model.bank_account_id}
                    displayValue={model.bank.name}
                    bank_accounts={bank_accounts}
                    onChange={(values) => changeValues('bank_account_id', values)}
                    reloadDropdownData={() => reloadBankAccounts()}
                  // size={'sm'}
                  />
                  {errors.entry_type_id && <ErrorMessage messages={errors.entry_type_id} />}
                </CInputGroup>
              </CCol>
              <CCol md={3}>
                <CInputGroup>
                  <label style={{ fontSize: '13px' }}><b>Paid Through</b></label>
  
                  <WidgetSelector
                    options={PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_DROPDOWN_OPTIONS}
                    selectedValue={model.paid_through}
                    onChange={(values) => changeValues('paid_through', values)}
                    viewOnly={viewOnly}
                    placeHolder={'Select Paid Through'}
                    showCloudIcon={false}
                    size={'sm'}
                  />
                  {errors.paid_through && <ErrorMessage messages={errors.paid_through} />}
                </CInputGroup>
              </CCol>
              {model.paid_through === PURCHASE_ORDER_ADVANCE_RECEIPT_PAID_THROUGH_CHEQUE && (
                <>
                  <CCol md={3}>
                    <div className="form-group">
                      <label style={{ fontSize: '13px' }}><b>Cheque Number</b></label>
                      <CFormInput
                        placeholder="Enter Cheque No"
                        value={model.cheque_no}
                        disabled={viewOnly}
                        onChange={(ev) => changeValues('cheque_no', ev.target.value)}
                        type='number'
                        className='form-control-sm'
                      />
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label style={{ fontSize: '13px' }}><b>Cheque Date *</b></label>
                      <CFormInput
                        placeholder="Enter cheque Date"
                        value={model.cheque_date}
                        onChange={(ev) => changeValues('cheque_date', ev.target.value)}
                        type='date'
                        className='form-control-sm'
                        disabled={viewOnly}
                      />
                      {errors.cheque_date && <ErrorMessage messages={errors.cheque_date} />}
                    </div>
                  </CCol>
                </>
              )}
  
  
  
              <CCol md={3}>
                <div className="form-group">
                  <label style={{ fontSize: '13px' }}><b>Voucher Date *</b></label>
  
                  <CFormInput
                    placeholder="Enter Voucher Date"
                    value={model.voucher_date}
                    onChange={(ev) => changeValues('voucher_date', ev.target.value)}
                    type='date'
                    className='form-control-sm'
                    disabled={viewOnly}
                  />
                  {errors.voucher_date && <ErrorMessage messages={errors.voucher_date} />}
                </div>
              </CCol>
              <CCol md={3}>
                <div className="form-group">
                  <label style={{ fontSize: '13px' }}><b>Reference</b></label>
  
  
                  <CFormInput
                    placeholder="Reference"
                    value={model.reference}
                    onChange={(ev) => changeValues('reference', ev.target.value)}
                    disabled={viewOnly}
                    className='form-control-sm'
  
                  />
                  {errors.reference && <ErrorMessage messages={errors.reference} />}
                </div>
              </CCol>
  
              <CCol md={3}>
                <div className="form-group">
                  <label style={{ fontSize: '13px' }}><b>Amount</b></label>
  
                  <CFormInput
                    placeholder="Enter Amount"
                    value={model.hash_amount}
                    onChange={(ev) => changeValues('hash_amount', ev.target.value)}
                    type='number'
                    disabled={viewOnly}
                    className='form-control-sm'
  
                  />
                  {errors.hash_amount && <ErrorMessage messages={errors.hash_amount} />}
                </div>
              </CCol>
            </CRow>
            {!viewOnly && (
  
              <CButton className='ms-3 btn-sm' color="primary" onClick={() => save()} style={{ float: 'right' }}>
                Save Payment
              </CButton>
            )}
            &nbsp;
  
            <CButton className='btn-sm' color="secondary" onClick={() => onClose()} style={{ float: 'right' }}>
              Close
            </CButton>
  
          </CForm>
  
        </CCol>
      </CRow>
    )
  }
  