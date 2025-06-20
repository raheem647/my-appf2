import { CButton } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings'
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector'
import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector'
import WidgetItemUnitSelector from 'src/widgets/Selectors/WidgetItemUnitSelector'
import WidgetTaxHeadSelector from 'src/widgets/Selectors/WidgetTaxHeadSelector'
import './PaymentDetails.css'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import { Link } from 'react-router-dom'
import { wholeNumberRegex } from 'src/helpers/commons/regular_expressions/specific_format'
import { TAX_HEAD_AMOUNT_CONDITION_NEGATIVE } from 'src/models/tax-head'
export default function PaymentDetails(props) {
  const { purchase_order_payment_details, setDetails, receives, viewOnly, deleteItem } = props
  const [items, setItems] = useState([])
  const [itemBrands, setItemBrands] = useState([])
  const Base = new BaseListing('purchase_order_payment_details')

  const purchaseOrderPayments = [
    ...new Map(
      purchase_order_payment_details.map((item) => [item['goods_received_note_id'], item]),
    ).values(),
  ]

  const calculateTotals = () => {
    const record = [...purchase_order_payment_details]
    for (let index = 0; index < record.length; index++) {
      const purchase_order_detail = record[index].purchase_order_detail;
      const unit_price = record[index].unit_price
      const payment_quantity = record[index].payment_quantity
      const discount_rate = record[index].discount_rate
      const tax_rate = record[index].tax_rate
      const total_price = unit_price * payment_quantity
      const discount_amount = total_price * (discount_rate / 100);
      const payment_total = total_price - discount_amount
      const tax_amount = payment_total * (tax_rate / 100)
      let net_total = tax_amount + payment_total
      
      if (purchase_order_detail !== undefined && purchase_order_detail.tax_head && purchase_order_detail.tax_head.amount_condition === TAX_HEAD_AMOUNT_CONDITION_NEGATIVE) {
        net_total = payment_total - tax_amount
      }

      record[index].total_price = total_price
      record[index].discount_amount = discount_amount
      record[index].payment_total = payment_total
      record[index].tax_amount = tax_amount
      record[index].net_total = net_total
    }

    setDetails(record)
  }

  const changeValues = (key, index, val) => {
    const record = [...purchase_order_payment_details]
    if (key === 'payment_quantity') {
      if (wholeNumberRegex.test(val) && parseFloat(val) <= (record[index]['receiving_quantity'] - record[index]['paid_quantity'])) {
        record[index]['payment_quantity'] = val ? val : 0
      }
    }
    setDetails(record)
    calculateTotals()
  }

  useEffect(() => {
    calculateTotals()
    console.log(purchase_order_payment_details);
  }, [])
  return (
    <div>
      <table className="table table-sm header-fixed">
        <thead>
          <tr>
            <th style={{ width: '5%', fontSize: 14 }}>S#</th>
            <th style={{ width: '15%', fontSize: 14 }}>Items</th>
            <th style={{ width: '5%', fontSize: 14 }}>UOM</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Ordered Quantity</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Received Quantity</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Qty Paid</th>
            <th style={{ width: '10%', fontSize: 14 }}>Paying Now</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Unit Price</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Payment Total</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Discount %</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Discount Amount</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Sub Total</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Tax %</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Tax Amount</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Net Total</th>
          </tr>
        </thead>
        <tbody>
          {purchaseOrderPayments.map((receive, i) => (
            <>
              <tr key={`receive-${i}`}>
                <td>
                  <Link
                    to={`/goods_received_notes#view:${receive.goods_received_note_id}`}
                    target="blank"
                  >
                    <b>{receive.goods_received_note_code}</b>
                  </Link>
                </td>
                <td colSpan={14}>
                  {!viewOnly && (
                    <CButton
                      color="danger"
                      className="text-white btn-sm"
                      onClick={() => deleteItem(receive.goods_received_note_id)}
                    >
                      <CIcon icon={cilTrash} />
                    </CButton>
                  )}
                </td>
              </tr>
              {purchase_order_payment_details.map((details, index) => {
                if (details.goods_received_note_id === receive.goods_received_note_id) {
                  return (
                    <tr key={`details-${index}`} style={{ fontSize: 14 }}>
                      <td>{index + 1}</td>
                      <td>{details.item_name}</td>
                      <td>{details.item_unit.name}</td>
                      <td style={{ textAlign: 'right' }}>
                        {wtRoundValue(+details.ordered_quantity)}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {wtRoundValue(+details.receiving_quantity)}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {wtRoundValue(+details.paid_quantity)}
                      </td>
                      <td>
                        <input
                          type="number"
                          className="form-control form-control-sm"
                          value={wtRoundValue(+details.payment_quantity)}
                          onChange={(ev) =>
                            changeValues('payment_quantity', index, ev.target.value)
                          }
                          disabled={viewOnly}
                        />
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {wtFormatRoundedValue(details.unit_price, '')}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {wtFormatRoundedValue(details.total_price ? details.total_price : 0, '')}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {wtFormatRoundedValue(details.discount_rate, '')}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {wtFormatRoundedValue(details.discount_amount ? details.discount_amount : 0, '')}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {wtFormatRoundedValue(details.payment_total ? details.payment_total : 0, '')}
                      </td>
                      <td style={{ textAlign: 'right' }}>{wtRoundValue(details.tax_rate)}</td>
                      <td style={{ textAlign: 'right' }}>
                        {wtFormatRoundedValue(details.tax_amount ? details.tax_amount : 0, '')}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {wtFormatRoundedValue(details.net_total ? details.net_total : 0, '')}
                      </td>
                    </tr>
                  )
                }
              })}
            </>
          ))}
        </tbody>
      </table>
    </div>
  )
}
