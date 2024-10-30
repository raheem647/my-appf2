import React, { useEffect, useState } from 'react'
import {
  CCard,
  CCol,
  CForm,
  CFormInput,
  CFormTextarea,
  CNav,
  CNavItem,
  CNavLink,
} from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilFile, cilList, cilPencil, cilMonitor, cilTrash, cilX } from '@coreui/icons';
import { useNavigate } from 'react-router-dom'; // Import useNavigate
import { CButton, CCardBody, CCardHeader, CCardTitle, CRow } from '@coreui/react'
import BaseListing from 'src/BaseListings';
import Form from './Form'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage';
import { wtApiCall } from 'src/helpers/commons/ApiWrapper';
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications';
import { PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_APPROVED, PURCHASE_ORDER_ADVANCE_PAYMENT_CURRENCY_SYMBOL, PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_JUST_PLACED, PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_CANCELLED, PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_NAMES } from 'src/models/purchase-order-advance-payment'

import { generateVoucher } from 'src/models/vouchers'
export default function PurchaseOrderAdvancePayment(props) {
  const Base = new BaseListing('sale_order_advance_payment');
  const [isAdvancePaymentFormShow, setIsAdvancePaymentFormShow] = useState(false)
  const [isLoading, setIsLoading] = useState(true)

  const [BankAccounts, setBankAccounts] = useState([])
  const [cheques, SetCheques] = useState([])
  const [data, setData] = useState([])
  const [EditId, setEditId] = useState(0)
  const [ViewId, setViewId] = useState(0)
  const { modeldata, getParentData } = props;
  const onClose = () => {
    setIsAdvancePaymentFormShow(false)
    setEditId(0)
    setViewId(0)
    reloadForm()
  }
  const EditForm = (id) => {
    setEditId(id)
  }
  const ViewForm = (id) => {
    setViewId(id)
  }
  const getData = () => {
    setIsLoading(true)
    wtApiCall(
      'sale_order_advance_receipt',
      {
        sale_order_id: modeldata.id
      },
      'get',
      (response) => {
        setData(response.data.data)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const handleStatus = (status, id, sale_order_id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'sale_order_advance_receipt/status/' + id,
        {
          _action: 'status',
          status: status,
          sod_id:sale_order_id
        },
        'post',
        (response) => {
          lzNotifySuccessMessage(response.data)
          onClose()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }
  const reloadForm = () => {
    getParentData()
    getData()
  }

  useEffect(() => {
    Base.dropdownData(
      'bank_accounts,cheques',
      {},
      [setBankAccounts, SetCheques],
      1,
    )
    getData()

  }, [])
  if (isLoading) {
    return Loading
  }

  return (
    <>
      {isAdvancePaymentFormShow && (
        <AdvancePaymentForm
          onClose={() => onClose()}
          editId={EditId}
          viewOnly={ViewId}
          SaleOrderData={modeldata}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          cheques={cheques}
          reloadCheques={() => Base.dropdownData('cheques', {}, [SetCheques], 1)}

        />
      )}

      {EditId > 0 && (
        <AdvancePaymentForm
          onClose={() => onClose()}
          editId={EditId}
          viewOnly={ViewId}
          SaleOrderData={modeldata}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          cheques={cheques}
          reloadCheques={() => Base.dropdownData('cheques', {}, [SetCheques], 1)}

        />

      )}
      {ViewId > 0 && (
        <AdvancePaymentForm
          onClose={() => onClose()}
          editId={ViewId}
          viewOnly={ViewId}
          SaleOrderData={modeldata}
          bank_accounts={BankAccounts}
          reloadBankAccounts={() => Base.dropdownData('bank_accounts', {}, [setBankAccounts], 1)}
          cheques={cheques}
          reloadCheques={() => Base.dropdownData('cheques', {}, [SetCheques], 1)}

        />

      )}
      {!isAdvancePaymentFormShow && !EditId && !ViewId && (

        <>
          <CRow>
            <CCol md={12}>
              {Base.hasRights('Add Sale Order Advance Receipt') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  style={{ float: 'right' }}
                  onClick={() => setIsAdvancePaymentFormShow(true)}
                >
                  Add New
                </CButton>
              )}
            </CCol>
          </CRow>
          <br />
          <table className='table table-sm'>
            <thead>
              <tr >
                <th style={{ fontSize: '14px' }}>Sr#</th>
                <th style={{ fontSize: '14px' }}>Bank Account</th>
                <th style={{ fontSize: '14px' }}>Voucher Date</th>
                <th style={{ fontSize: '14px' }}>Cheque Date</th>
                <th style={{ fontSize: '14px' }}>Hash Amount</th>
                <th style={{ fontSize: '14px' }}>Status</th>

                <th style={{ fontSize: '14px' }}>Reference</th>
                <th style={{ fontSize: '14px' }} >Action</th>
              </tr>
            </thead>
            <tbody>
              {data.map((item, index) => (
                <tr key={index} style={{ fontSize: '14px' }}>
                  <td>{++index}</td>
                  <td>{item.bank_account.name}</td>
                  <td>{item.cheque_date}</td>
                  <td>{item.voucher_date}</td>
                  <td>{wtFormatRoundedValue(item.hash_amount, PURCHASE_ORDER_ADVANCE_PAYMENT_CURRENCY_SYMBOL)}</td>
                  <td>{PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_NAMES[item.status]}</td>
                  <td>{item.reference}</td>
                  <td>
                    {Base.hasRights('View Sale Order Advance Receipt') && (

                      <CButton
                        className="text-white btn-sm"
                        color="success"
                        shape="rounded-pill"
                        onClick={() => ViewForm(item.id)}
                      >

                        <CIcon icon={cilList} />
                      </CButton>
                    )}
                    {Base.hasRights('Edit Sale Order Advance Receipt') && (

                      <CButton
                        color="primary"
                        shape="rounded-pill"
                        className="text-white btn-sm"
                        onClick={() => EditForm(item.id)}
                      >
                        <CIcon icon={cilPencil} />
                      </CButton>
                    )}
                    {Base.hasRights('Delete Sale Order Advance Receipt') && (

                      <CButton
                        className="text-white btn-sm"
                        shape="rounded-pill"
                        color="danger"
                        onClick={() => Base.deleteData('sale_order_advance_receipt', item.id, reloadForm)}
                      >
                        <CIcon icon={cilTrash} />
                      </CButton>
                    )}
                    {item.status === PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_JUST_PLACED &&
                      Base.hasRights('Approve Sale Order Advance Receipt') && (
                        <CButton
                          color="success"
                          className="text-white btn-sm"
                          shape="rounded-pill"
                          title="Approve Receipt"
                          onClick={() => handleStatus(PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_APPROVED, item.id, modeldata.id)}
                        >
                          <CIcon icon={cilCheck} />
                        </CButton>
                      )}
                    {item.status === PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_APPROVED && modeldata.status==2 &&
                      Base.hasRights('Cancel Sale Order Advance Receipt') && (
                        <CButton
                          color="danger"
                          className="text-white btn-sm"
                          shape="rounded-pill"
                          title="Cancel Receipt"
                          onClick={() => handleStatus(PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_CANCELLED, item.id, modeldata.id)}
                        >
                          <CIcon icon={cilX} />
                        </CButton>
                      )}
                    {Base.hasRights('Print Vouchers') && item.voucher_id !== null && (
                      <CButton
                        className="text-white btn-sm"
                        shape="rounded-pill"
                        color="info"
                        onClick={() => generateVoucher(item.voucher_id)}
                      >
                        <CIcon icon={cilFile} />
                      </CButton>
                    )}
                    {Base.hasRights('Print Vouchers') && item.cancelled_voucher_id !== null && (
                      <CButton
                        className="text-white btn-sm"
                        shape="rounded-pill"
                        color="danger"
                        onClick={() => generateVoucher(item.cancelled_voucher_id)}
                      >
                        <CIcon icon={cilFile} />
                      </CButton>
                    )}
                    {item.status === PURCHASE_ORDER_ADVANCE_RECEIPT_STATUS_APPROVED && Base.hasRights('View Sale Order Advance Receipt') && (
                    <CButton
                    className="text-white btn-sm"
                    color="warning"
                    shape="rounded-pill"
                    onClick={() => window.open(`/vouchers#view:${item.voucher_id}`, '_blank')}
                  >
                    <CIcon icon={cilMonitor} />
                  </CButton>
                  
                    )}


                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}


    </>
  )
}
