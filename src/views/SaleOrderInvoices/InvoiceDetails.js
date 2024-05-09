import { CButton } from '@coreui/react';
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings';
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector';
import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector';
import WidgetItemUnitSelector from 'src/widgets/Selectors/WidgetItemUnitSelector';
import WidgetTaxHeadSelector from 'src/widgets/Selectors/WidgetTaxHeadSelector';
import "./InvoiceDetails.css";
import CIcon from '@coreui/icons-react';
import { cilTrash } from '@coreui/icons';
import { wtApiCall } from 'src/helpers/commons/ApiWrapper';
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils';
import { Link } from 'react-router-dom';
export default function InvoiceDetails(props) {

  const { sale_order_invoice_details, setDetails, deliveries, viewOnly, deleteItem } = props;
  const [items, setItems] = useState([])
  const [itemBrands, setItemBrands] = useState([])
  const Base = new BaseListing("sale_order_invoice_details");

  const salesOrderDeliveries = [...new Map(sale_order_invoice_details.map(item =>
    [item['sale_order_delivery_id'], item])).values()];

  const calculateTotals = () => {
    const record = [...sale_order_invoice_details]
    for (let index = 0; index < record.length; index++) {
      const unit_price = record[index].unit_price;
      const invoice_quantity = record[index].invoice_quantity;
      const discount_rate = record[index].discount_rate;
      const tax_rate = record[index].tax_rate;
      const total_price = unit_price * invoice_quantity;
      const discount_amount = total_price * (discount_rate / 100);
      const invoice_total = discount_amount + total_price
      const tax_amount = invoice_total * (tax_rate / 100)
      const net_total = tax_amount + invoice_total

      record[index].total_price = total_price
      record[index].discount_amount = discount_amount
      record[index].invoice_total = invoice_total
      record[index].tax_amount = tax_amount
      record[index].net_total = net_total
    }

    setDetails(record)
  }

  const changeValues = (key, index, val) => {
    const record = [...sale_order_invoice_details];
    if (key === 'invoice_quantity') {
      record[index].invoice_quantity = val;
    }
    setDetails(record)
    calculateTotals()
  }

  useEffect(() => {
    calculateTotals()
  }, [])
  return (
    <div>
      <table className='table table-sm header-fixed'>
        <thead>
          <tr>
            <th style={{ width: '5%', fontSize: 14 }}>S#</th>
            <th style={{ width: '15%', fontSize: 14 }}>Items</th>
            <th style={{ width: '5%', fontSize: 14 }}>UOM</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Ordered Quantity</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Delivered  Quantity</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Invoiced Qty</th>
            <th style={{ width: '10%', fontSize: 14 }}>Invoicing Now</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Unit Price</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Invoice Total</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Discount %</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Discount Amount</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Sub Total</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Tax %</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Tax Amount</th>
            <th style={{ width: '5%', textAlign: 'right', fontSize: 14 }}>Net Total</th>
          </tr>
        </thead>
        <tbody>
          {salesOrderDeliveries.map((delivery, i) => (
            <>
              <tr key={`delivery-${i}`}>
                <td>
                  <Link to={`/sale_order_deliveries#view:${delivery.sale_order_delivery_id}`} target='blank'><b>{delivery.sale_order_delivery_code}</b></Link>
                </td>
                <td colSpan={14}>
                  <CButton
                    color='danger'
                    className='text-white btn-sm'
                    onClick={() => deleteItem(delivery.sale_order_delivery_id)}
                  >
                    <CIcon icon={cilTrash} />
                  </CButton>
                </td>
              </tr>
              {sale_order_invoice_details.map((details, index) => {
                if (details.sale_order_delivery_id === delivery.sale_order_delivery_id) {
                  return (
                    <tr key={`details-${index}`} style={{ fontSize: 14 }}>
                      <td>{index + 1}</td>
                      <td>{details.item_name}</td>
                      <td>{details.item_unit.name}</td>
                      <td style={{ textAlign: 'right' }}>{wtRoundValue(+details.ordered_quantity)}</td>
                      <td style={{ textAlign: 'right' }}>{wtRoundValue(+details.delivering_quantity)}</td>
                      <td style={{ textAlign: 'right' }}>{wtRoundValue(+details.invoiced_quantity)}</td>
                      <td>
                        <input type="number" className='form-control form-control-sm' value={wtRoundValue(+details.invoice_quantity)} onChange={(ev) => changeValues('invoice_quantity', index, ev.target.value)} disabled={viewOnly} />
                      </td>
                      <td style={{ textAlign: 'right' }}>{wtFormatRoundedValue(details.unit_price, '')}</td>
                      <td style={{ textAlign: 'right' }}>{wtFormatRoundedValue(details.total_price, '')}</td>
                      <td style={{ textAlign: 'right' }}>{wtRoundValue(details.discount_rate, '')}</td>
                      <td style={{ textAlign: 'right' }}>{wtFormatRoundedValue(details.discount_amount, '')}</td>
                      <td style={{ textAlign: 'right' }}>{wtFormatRoundedValue(details.invoice_total, '')}</td>
                      <td style={{ textAlign: 'right' }}>{wtRoundValue(details.tax_rate)}</td>
                      <td style={{ textAlign: 'right' }}>{wtFormatRoundedValue(details.tax_amount, '')}</td>
                      <td style={{ textAlign: 'right' }}>{wtFormatRoundedValue(details.net_total, '')}</td>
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
