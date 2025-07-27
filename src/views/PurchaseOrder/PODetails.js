import { CButton } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings'
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector'
import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector'
import WidgetItemUnitSelector from 'src/widgets/Selectors/WidgetItemUnitSelector'
import WidgetTaxHeadSelector from 'src/widgets/Selectors/WidgetTaxHeadSelector'
import './PODetails.css'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import {
  quantityRegex,
  wholeNumberRegex,
} from 'src/helpers/commons/regular_expressions/specific_format'
import { PURCHASE_ORDER_AMOUNT_ROUND_DECIMAL_PLACE, PURCHASE_ORDER_CURRENCY_SYMBOL } from 'src/models/purchase_order'
export default function PODetails(props) {
  const {
    purchase_order_details,
    setDetails,
    taxHeads,
    reloadTaxHeads,
    viewOnly,
    deleteItem,
    ir_id,
  } = props
  const [items, setItems] = useState([])
  const [itemBrands, setItemBrands] = useState([])
  const Base = new BaseListing('purchase_order_details')

  const calculateTotals = (index) => {
    const record = [...purchase_order_details]
    const quantity = parseFloat(record[index]['quantity'])
    const unit_price = parseFloat(record[index]['unit_price'])
    const discount_amount = parseFloat(record[index]['discount_amount'])
      ? parseFloat(record[index]['discount_amount'])
      : 0
    const rate = parseFloat(record[index]['rate'])
    const total_price = quantity * unit_price
    const sub_total = total_price - discount_amount
    const tax_amount = (rate / 100) * sub_total
    const net_total = sub_total + tax_amount
    record[index]['total_price'] = total_price
    record[index]['sub_total'] = sub_total
    record[index]['tax_amount'] = tax_amount
    record[index]['net_total'] = net_total

    setDetails(record)
  }

  const changeValues = (key, index, val) => {
    const record = [...purchase_order_details]
    if (key === 'item_id') {
      record[index]['item_id'] = val.value
      record[index]['item_unit_id'] = val.item_unit_id
      record[index]['item_name'] = val.label
      let item = { ...record[index]['item'] }
      item.name = val.label
      item.is_serial_required = val.is_serial_required
      record[index].item = item

      let item_unit = { ...record[index]['item_unit'] }
      item_unit.name = val.item_unit
      record[index].item_unit = item_unit
      if (val.value != 0) {
        fetchSelectedItemBrands(val.value, index)
      } else {
        record[index]['brands'] = []
        record[index]['item_brand_id'] = 0
        record[index]['item_brand']['name'] = ''
      }
    } else if (key === 'item_brand_id') {
      if (!val || val.value == 0 || val.value == null) {
        console.log(record)
        fetchSelectedItemBrands(record[index]['item_id'], index)
        record[index]['item_brand_id'] = null
        record[index]['item_brand'] = { name: '' }
      } else {
        record[index]['item_brand_id'] = val.value
        record[index]['item_brand'] = { ...record[index]['item_brand'], name: val.label }
      }
    } else if (key === 'quantity') {
      if (record[index].item.is_serial_required === 0) {
        if (quantityRegex.test(val)) {
          record[index]['quantity'] = val ? val : 0
        }
      } else {
        if (quantityRegex.test(val)) {
          record[index]['quantity'] = val ? val : 0
        }
      }
      if (ir_id > 0) {
        if (quantityRegex.test(val) && parseFloat(val) <= 100) {
          record[index]['quantity'] = val ? val : 0
        }
      }
    } else if (key === 'unit_price') {
      if (quantityRegex.test(val)) {
        record[index]['unit_price'] = val ? val : 0
      }
    } else if (key === 'discount_amount') {
      if (quantityRegex.test(val)) {
        const roundedValue = wtRoundValue(val, 3)
        const total_price = record[index]['total_price']
        if (roundedValue <= total_price) {
          record[index]['discount_amount'] = roundedValue
        } else {
          record[index]['discount_amount'] = total_price
        }
      }
    } else if (key === 'tax_head_id') {
      let tax_head = { ...record[index]['tax_head'] }
      tax_head.name = val.label
      record[index]['tax_head'] = tax_head
      record[index]['tax_head_id'] = val.value
      if (val.value !== 0) {
        record[index]['rate'] = val.rate
      } else {
        reloadTaxHeads()
        record[index]['rate'] = 0
      }
    } else {
      record[index][key] = val
    }
    setDetails(record)
    calculateTotals(index)
  }

  const fetchSelectedItemBrands = (item_id, index) => {
    if (item_id !== 0) {
      wtApiCall(
        'dropdown',
        {
          dropdown_names: 'item_has_brands',
          item_id: item_id,
        },
        'get',
        (result) => {
          if (result != null) {
            if (result.data.length > 0) {
              let dropdowns = 'item_has_brands'
              let dropdown = result.data[0]['item_has_brands']
              const record = [...purchase_order_details]
              record[index]['brands'] = dropdown
              setDetails(record)
            }
          }
        },
        (result) => {
          lzNotifyErrorMessageFromResult(result)
        },
      )
    }
  }

  const getTableFooter = () => {
    const record = [...purchase_order_details]
    let totalQuantity = 0
    let totalUnitPrice = 0
    let totalPrice = 0
    let totalDiscount = 0
    let totalSubTotal = 0
    let totalTaxAmount = 0
    let grandTotal = 0
    for (let index = 0; index < record.length; index++) {
      const quantity = parseFloat(record[index]['quantity'])
      const unit_price = parseFloat(record[index]['unit_price'])
      const discount_amount = parseFloat(record[index]['discount_amount'])
      const rate = parseFloat(record[index]['rate'])
      const total_price = quantity * unit_price
      const sub_total = total_price - discount_amount
      const tax_amount = (rate / 100) * sub_total
      const net_total = sub_total + tax_amount

      totalQuantity += quantity
      totalUnitPrice += unit_price
      totalPrice += total_price ? total_price : 0
      totalDiscount += discount_amount ? discount_amount : 0
      totalSubTotal += sub_total ? sub_total : 0
      totalTaxAmount += tax_amount ? tax_amount : 0
      grandTotal += net_total ? net_total : 0
    }

    return (
      <tr>
        <th></th>
        <th></th>
        <th colSpan={2} style={{ textAlign: 'right' }}>
          Total
        </th>
        <th></th>
        <th></th>

        <th style={{ textAlign: 'right' }}>
          {wtFormatRoundedValue(totalPrice, PURCHASE_ORDER_CURRENCY_SYMBOL)}
        </th>
        <th style={{ textAlign: 'right' }}>
          {wtFormatRoundedValue(totalDiscount, PURCHASE_ORDER_CURRENCY_SYMBOL)}
        </th>
        <th style={{ textAlign: 'right' }}>
          {wtFormatRoundedValue(totalSubTotal, PURCHASE_ORDER_CURRENCY_SYMBOL)}
        </th>
        <th style={{ textAlign: 'right' }}></th>
        <th style={{ textAlign: 'right' }}>
          {wtFormatRoundedValue(totalTaxAmount, PURCHASE_ORDER_CURRENCY_SYMBOL)}
        </th>
        <th style={{ textAlign: 'right' }}>
          {wtFormatRoundedValue(grandTotal, PURCHASE_ORDER_CURRENCY_SYMBOL)}
        </th>
        <th></th>
      </tr>
    )
  }

  useEffect(() => {
    Base.dropdownData('items', {}, [setItems], 1)
  }, [])
  return (
    <div className="items-div">
      <table className="details-table-sales-order table table-sm header-fixed">
        <thead>
          <tr>
            <th style={{ width: '2%' }}>S#</th>
            <th style={{ width: '12%' }}>Items</th>
            <th style={{ width: '10%' }}>Brands</th>
            <th style={{ width: '2%' }}>UOM</th>
            <th style={{ width: '5%' }}>Quantity</th>
            <th style={{ width: '5%', textAlign: 'right' }}>Unit Price</th>
            <th style={{ width: '5%', textAlign: 'right' }}>Total Price</th>
            <th style={{ width: '5%', textAlign: 'right' }}>Discount Amount</th>
            <th style={{ width: '5%', textAlign: 'right' }}>Sub Total</th>
            <th style={{ width: '8%' }}>Tax Head</th>
            <th style={{ width: '5%', textAlign: 'right' }}>Tax Amount</th>
            <th style={{ width: '5%', textAlign: 'right' }}>Net Total</th>
            <th style={{ width: '2%' }}></th>
          </tr>
        </thead>
        <tbody>
          {purchase_order_details.map((val, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>
                <WidgetItemSelector
                  items={items}
                  onChange={(values) => changeValues('item_id', i, values)}
                  displayValue={val.item.name ? val.item.name : val.item_name}
                  viewOnly={viewOnly}
                  reloadDropdownData={() => Base.dropdownData('items', {}, [setItems], 1)}
                  placeHolder={'Select Item'}
                  value={val.item_id}
                  // size={'sm'}
                />
              </td>
              <td>
                {/* {val.brands &&  */}

                <WidgetItemBrandSelector
                  item_brands={val.brands || []}
                  onChange={(values) => changeValues('item_brand_id', i, values)}
                  displayValue={val.item_brand?.name || val.item_brand}
                  viewOnly={viewOnly}
                  reloadDropdownData={() => fetchSelectedItemBrands(val.item_id, i)}
                  placeHolder={'Select Item Brand'}
                  value={val.item_brand_id}
                />
                {/* } */}
              </td>

              <td>
                <span style={{ color: 'blue' }}>{val.item_unit ? val.item_unit.name : ''}</span>
              </td>
              <td>
                <input
                  className="form-control form-control-sm"
                  value={val.quantity ? wtRoundValue(val.quantity, 3) : 0}
                  type="number"
                  step="0.01"
                  style={{ textAlign: 'right' }}
                  maxLength={8}
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => changeValues('quantity', i, ev.target.value)}
                />
              </td>

              <td>
                <input
                  className="form-control form-control-sm"
                  value={wtRoundValue(val.unit_price)}
                  style={{ textAlign: 'right' }}
                  type="number"
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => changeValues('unit_price', i, ev.target.value)}
                />
              </td>
              <td>
                <input
                  type="number"
                  disabled
                  style={{ textAlign: 'right' }}
                  value={wtRoundValue(val.total_price)}
                  className="form-control form-control-sm"
                />
              </td>
              <td>
                <input
                  className="form-control form-control-sm"
                  value={val.discount_amount ? wtRoundValue(val.discount_amount, 3) : 0}
                  style={{ textAlign: 'right' }}
                  type="number"
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => changeValues('discount_amount', i, ev.target.value)}
                />
              </td>
              <td>
                <input
                  type="number"
                  disabled
                  style={{ textAlign: 'right' }}
                  value={wtRoundValue(val.sub_total)}
                  className="form-control form-control-sm"
                />
              </td>
              <td>
                <WidgetTaxHeadSelector
                  tax_heads={taxHeads}
                  style={{ textAlign: 'right' }}
                  onChange={(values) => changeValues('tax_head_id', i, values)}
                  displayValue={val.tax_head ? val.tax_head.name : ''}
                  viewOnly={viewOnly}
                  reloadDropdownData={() => reloadTaxHeads()}
                  placeHolder={'Select Tax'}
                  value={val.tax_head_id}
                  // size={'sm'}
                />
              </td>
              <td>
                <input
                  type="number"
                  disabled
                  style={{ textAlign: 'right' }}
                  value={wtRoundValue(val.tax_amount)}
                  className="form-control form-control-sm"
                />
              </td>
              <td>
                <input
                  type="number"
                  disabled
                  style={{ textAlign: 'right' }}
                  value={wtRoundValue(val.net_total)}
                  className="form-control form-control-sm"
                />
              </td>
              <td>
                {purchase_order_details.length > 1 && (
                  <CButton
                    className="text-white btn-sm"
                    color="danger"
                    onClick={() => deleteItem(i)}
                  >
                    <CIcon icon={cilTrash} />
                  </CButton>
                )}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>{getTableFooter()}</tfoot>
      </table>
    </div>
  )
}
