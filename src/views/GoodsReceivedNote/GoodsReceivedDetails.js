import { CButton, CFormInput } from '@coreui/react';
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings';
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector';
import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector';
import "./GoodsReceivedDetails.css";
import CIcon from '@coreui/icons-react';
import { cilList, cilTrash } from '@coreui/icons';
import { wtApiCall } from 'src/helpers/commons/ApiWrapper';
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils';
import ItemSerial from './ItemSerial';
import { decimalRegex, quantityRegex, wholeNumberRegex } from 'src/helpers/commons/regular_expressions/specific_format';
export default function GRNDetails(props) {

  const { goods_received_note_details, setDetails, viewOnly, deleteItem } = props;
  const [items, setItems] = useState([])
  const [isItemSerialModal, setIsItemSerialModal] = useState(false)
  const [itemDetail, setItemDetail] = useState(null)
  const [itemDetailIndex, setItemDetailIndex] = useState(null)
  const Base = new BaseListing("goods_received_note_details");

  const calculateTotals = (index) => {
    const record = [...goods_received_note_details]
    const quantity = parseFloat(record[index]['quantity'])
    const unit_price = parseFloat(record[index]['unit_price'])
    const discount_amount = parseFloat(record[index]['discount_amount'])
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
    const record = [...goods_received_note_details];
    if (key === 'item_id') {
      record[index]['item_id'] = val.value
      record[index]['item_unit_id'] = val.item_unit_id
      record[index]['item_name'] = val.label
      let item = { ...record[index]['item'] }
      item.name = val.label
      record[index].item = item

      let item_unit = { ...record[index]['item_unit'] }
      item_unit.name = val.item_unit
      record[index].item_unit = item_unit
      if (val.value != 0) {
        fetchSelectedItemBrands(val.value, index)
      }
      else {
        record[index]['brands'] = []
      }
    }
    else if (key === 'item_brand_id') {
      record[index]['item_brand_id'] = val.value
      let item_brand = { ...record[index]['item_brand'] }
      item_brand.name = val.label
      record[index]['item_brand'] = item_brand
    }
    else if (key === 'quantity') {
      record[index]['quantity'] = val ? val : 0;
    }
    else if (key === 'unit_price') {
      record[index]['unit_price'] = val ? val : 0;
    }
    else if (key === 'discount_amount') {
      record[index]['discount_amount'] = val ? val : 0;
    }

    else if (key === 'receiving_quantity') {
      if (record[index].item.is_serial_required === 0) {
        if (decimalRegex.test(val) && parseFloat(val) <= (record[index]['quantity'] - record[index]['received_quantity'])) {
          record[index]['receiving_quantity'] = val ? val : 0;
        }
      }
      else {
        if (wholeNumberRegex.test(val) && parseFloat(val) <= (record[index]['quantity'] - record[index]['received_quantity'])) {
          record[index]['receiving_quantity'] = val ? val : 0;
        }
      }
    }
    else {
      record[index][key] = val;
    }
    setDetails(record)
  }

  const fetchSelectedItemBrands = (item_id, index) => {
    if (item_id !== 0) {
      wtApiCall("dropdown",
        {
          dropdown_names: 'item_has_brands',
          item_id: item_id
        },
        'get',
        (result) => {
          if (result != null) {
            if (result.data.length > 0) {
              let dropdowns = 'item_has_brands'
              let dropdown = result.data[0]['item_has_brands']
              const record = [...goods_received_note_details]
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

  const onItemSerialModalOpen = (record, index) => {
    setItemDetail(record)
    setItemDetailIndex(index)
    setIsItemSerialModal(true)
  }
  const onClose = () => {
    setItemDetail(null)
    setItemDetailIndex(null)
    setIsItemSerialModal(false)
  }


  useEffect(() => {
    Base.dropdownData('items', {}, [setItems], 1)
  }, [])
  return (
    <div>
      <table className='table table-sm header-fixed'>
        <thead>
          <tr>
            <th style={{ width: '2%' }}>S#</th>
            <th style={{ width: '15%' }}>Items</th>
            <th style={{ width: '15%' }}>Brands</th>
            <th style={{ width: '5%' }}>UOM</th>
            <th style={{ width: '5%' }}>Quantity</th>
            <th style={{ width: '5%' }}>Received Quantity</th>
            <th style={{ width: '5%', textAlign: 'center' }}>Remaining Quantity</th>
            <th style={{ width: '5%', textAlign: 'center' }}>Receiving Quantity</th>
            <th style={{ width: '2%', textAlign: 'center' }}></th>
          </tr>
        </thead>
        <tbody>
          {goods_received_note_details.map((val, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>
                <WidgetItemSelector
                  items={items}
                  onChange={(values) => changeValues("item_id", i, values)}
                  displayValue={val.item_name}
                  viewOnly={true}
                  reloadDropdownData={() => Base.dropdownData('items', {}, [setItems], 1)}
                  placeHolder={"Select Item"}
                  value={val.item_id}
                  size={'sm'}
                />
              </td>
              <td>
                <WidgetItemBrandSelector
                  item_brands={val.brands}
                  onChange={(values) => changeValues("item_brand_id", i, values)}
                  displayValue={val.item_brand ? val.item_brand.name : ''}
                  viewOnly={true}
                  reloadDropdownData={() => fetchSelectedItemBrands(val.item_id, i)}
                  placeHolder={"Select Item Brand"}
                  value={val.item_brand_id}
                  size={'sm'}
                />
              </td>
              <td><span style={{ color: 'blue' }}>{val.item_unit.name ? val.item_unit.name : ''}</span></td>
              <td>
                <input type="text" className='form-control form-control-sm' disabled style={{ textAlign: 'right' }} value={wtRoundValue(val.quantity)} />
              </td>
              <td>
                <input type="text" className='form-control form-control-sm' disabled style={{ textAlign: 'right' }} value={wtRoundValue(val.received_quantity)} />
              </td>
              <td>
                <input type="text" className='form-control form-control-sm' disabled style={{ textAlign: 'right' }} value={wtRoundValue(val.quantity - val.received_quantity)} />
              </td>
              <td>

                <input
                  className='form-control form-control-sm'
                  value={val.receiving_quantity ? wtRoundValue(val.receiving_quantity, 2) : 0}
                  type='number'
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => changeValues("receiving_quantity", i, ev.target.value)}
                  style={{ textAlign: 'right' }}
                />
              </td>
              {/* <td>
                {val.item.is_serial_required !== 0 && (
                  <CButton
                    className='text-white btn-sm'
                    color='primary'
                    shape='rounded-pill'
                    title='Add Serial No.'
                    onClick={() => onItemSerialModalOpen(val, i)}
                  >
                    <CIcon icon={cilList} />
                  </CButton>
                )}
              </td> */}
            </tr>
          ))}
        </tbody>
      </table>
      {/* {itemDetail && (

        <ItemSerial
          isItemSerialModal={isItemSerialModal}
          detail={itemDetail}
          changeValues={changeValues}
          onClose={onClose}
          itemDetailIndex={itemDetailIndex}
          viewOnly={viewOnly}
        />
      )} */}
    </div>
  )
}
