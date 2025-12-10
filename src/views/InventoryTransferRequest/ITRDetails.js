import { CButton, CFormTextarea } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings'
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector'
import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector'
import './style.css'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { wtRoundValue } from 'src/helpers/commons/utils'
import { quantityRegex } from 'src/helpers/commons/regular_expressions/specific_format'

export default function ITRDetails(props) {
  const { inventory_transfer_request_details, setDetails, viewOnly, deleteItem, ir_id } = props
  const [items, setItems] = useState([])
  const Base = new BaseListing('inventory_transfer_request_details')

  const calculateTotals = (index) => {
    const record = [...inventory_transfer_request_details]
    const required_qty = parseFloat(record[index].required_qty || 0)
    const unit_price = parseFloat(record[index].unit_price || 0)
    const discount_amount = parseFloat(record[index].discount_amount || 0)
    const rate = parseFloat(record[index].rate || 0)
    const total_price = required_qty * unit_price
    const sub_total = total_price - discount_amount
    const tax_amount = (rate / 100) * sub_total
    const net_total = sub_total + tax_amount

    record[index] = { ...record[index], total_price, sub_total, tax_amount, net_total }
    setDetails(record)
  }

  const changeValues = (key, index, val) => {
    const record = [...inventory_transfer_request_details]

    if (key === 'item_id') {
      record[index].item_id = val.value
      record[index].item_unit_id = val.item_unit_id
      record[index].item_name = val.label
      record[index].item = { name: val.label, is_serial_required: val.is_serial_required }
      record[index].item_unit = { name: val.item_unit }

      if (val.value !== 0) fetchSelectedItemBrands(val.value, index)
      else {
        record[index].brands = []
        record[index].item_brand_id = 0
        record[index].item_brand = { name: '' }
      }
    } else if (key === 'item_brand_id') {
      if (!val || val.value === 0) {
        fetchSelectedItemBrands(record[index].item_id, index)
        record[index].item_brand_id = null
        record[index].item_brand = { name: '' }
      } else {
        record[index].item_brand_id = val.value
        record[index].item_brand = { name: val.label }
      }
    } else if (key === 'required_qty') {
      if (quantityRegex.test(val)) record[index].required_qty = val ? val : 0
      if (ir_id > 0 && parseFloat(val) > 100) record[index].required_qty = 100
    } else if (['unit_price', 'discount_amount', 'tax_head_id', 'remarks'].includes(key)) {
      record[index][key] = val
    } else {
      record[index][key] = val
    }

    setDetails(record)
    calculateTotals(index)
  }

  const fetchSelectedItemBrands = (item_id, index) => {
    if (!item_id) return
    wtApiCall(
      'dropdown',
      { dropdown_names: 'item_has_brands', item_id },
      'get',
      (result) => {
        if (result?.data?.length) {
          const record = [...inventory_transfer_request_details]
          record[index].brands = result.data[0].item_has_brands
          setDetails(record)
        }
      },
      (result) => console.error(result)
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
            <th style={{ width: '7%' }}>UOM</th>
            <th style={{ width: '10%' }}>Brands</th>
            <th style={{ width: '10%' }}>Required QTY</th>
            <th style={{ width: '15%' }}>Remarks</th>
            <th style={{ width: '2%' }}></th>
          </tr>
        </thead>
        <tbody>
          {inventory_transfer_request_details.map((val, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>
                <WidgetItemSelector
                  items={items}
                  onChange={(values) => changeValues('item_id', i, values)}
                  displayValue={val.item?.name || val.item_name}
                  viewOnly={viewOnly}
                  reloadDropdownData={() => Base.dropdownData('items', {}, [setItems], 1)}
                  placeHolder="Select Item"
                  value={val.item_id}
                />
              </td>
              <td>
                <span style={{ color: 'blue' }}>{val.item_unit?.name || ''}</span>
              </td>
              <td>
                <WidgetItemBrandSelector
                  item_brands={val.brands || []}
                  onChange={(values) => changeValues('item_brand_id', i, values)}
                  displayValue={val.item_brand?.name || ''}
                  viewOnly={viewOnly}
                  reloadDropdownData={() => fetchSelectedItemBrands(val.item_id, i)}
                  placeHolder="Select Item Brand"
                  value={val.item_brand_id}
                />
              </td>
              <td>
                <input
                  className="form-control form-control-sm"
                  value={val.required_qty ? wtRoundValue(val.required_qty, 3) : 0}
                  type="number"
                  step="0.01"
                  style={{ textAlign: 'right', height: '35px' }}
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => changeValues('required_qty', i, ev.target.value)}
                />
              </td>
              <td>
                <CFormTextarea
                  placeholder="Enter Remarks"
                  value={val.remarks || ''}
                  readOnly={viewOnly}
                  style={{ height: '30px' }}
                  onChange={(ev) => changeValues('remarks', i, ev.target.value)}
                />
              </td>
              <td>
                {inventory_transfer_request_details.length > 1 && (
                  <CButton
                    className="text-white btn-sm"
                    color="danger"
                    onClick={() => deleteItem(i)}
                    disabled={viewOnly}
                  >
                    <CIcon icon={cilTrash} />
                  </CButton>
                )}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
