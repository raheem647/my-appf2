import { CButton } from '@coreui/react';
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings';
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector';
import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector';
import "./Details.css";
import CIcon from '@coreui/icons-react';
import { cilList, cilTrash } from '@coreui/icons';
import { wtApiCall } from 'src/helpers/commons/ApiWrapper';
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils';
import ItemSerial from '../SaleOrderDeliveries/ItemSerial';
export default function RawEntryDetails(props) {

  const { raw_entry_details, setDetails, viewOnly, deleteItem } = props;
  const [items, setItems] = useState([])
  const [isItemSerialModal, setIsItemSerialModal] = useState(false)
  const [itemDetail, setItemDetail] = useState(null)
  const [itemDetailIndex, setItemDetailIndex] = useState(null)
  const Base = new BaseListing("raw_entry_details");

  const calculateTotals = (index) => {
    const record = [...raw_entry_details]
    const quantity = parseFloat(record[index]['quantity'])
    const unit_cost = parseFloat(record[index]['unit_cost'])
    const rate = parseFloat(record[index]['rate'])
    const total_cost = quantity * unit_cost
    record[index]['total_cost'] = total_cost
    setDetails(record)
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

  const changeValues = (key, index, val) => {
    const record = [...raw_entry_details];
    if (key === 'item_id') {
      record[index]['item_id'] = val.value
      record[index]['item_unit_id'] = val.item_unit_id
      record[index]['item_name'] = val.label
      record[index]['item_code'] = val.code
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
    else if (key === 'unit_cost') {
      record[index]['unit_cost'] = val ? val : 0;
    }
    else {
      record[index][key] = val;
    }
    setDetails(record)
    calculateTotals(index)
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
              let dropdown = result.data[0]['item_has_brands']
              const record = [...raw_entry_details]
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

  useEffect(() => {
    Base.dropdownData('items', {}, [setItems], 1)
  }, [])
  return (
    <div className='items-div'>
      <table className='table table-sm header-fixed'>
        <thead>
          <tr>
            <th style={{ width: '2%' }}>S#</th>
            <th style={{ width: '10%' }}>Items</th>
            <th style={{ width: '10%' }}>Brands</th>
            <th style={{ width: '5%' }}>UOM</th>
            <th style={{ width: '5%' }}>Quantity</th>
            <th style={{ width: '5%' }}>Unit Cost</th>
            <th style={{ width: '5%', textAlign: 'center' }}>Total Cost</th>
            <th style={{ width: '2%' }}></th>
          </tr>
        </thead>
        <tbody>
          {raw_entry_details.map((val, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>
                <WidgetItemSelector
                  items={items}
                  onChange={(values) => changeValues("item_id", i, values)}
                  displayValue={val.item_name}
                  viewOnly={viewOnly}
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
                  viewOnly={viewOnly}
                  reloadDropdownData={() => fetchSelectedItemBrands(val.item_id, i)}
                  placeHolder={"Select Item Brand"}
                  value={val.item_brand_id}
                  size={'sm'}
                />
              </td>
              <td><span style={{ color: 'blue' }}>{val.item_unit.name ? val.item_unit.name : ''}</span></td>
              <td>
                <input
                  className='form-control form-control-sm'
                  value={val.quantity ? wtRoundValue(val.quantity, 2) : 0}
                  type='number'
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => changeValues("quantity", i, ev.target.value)}

                />
              </td>
              <td>
                <input
                  className='form-control form-control-sm'
                  value={val.unit_cost}
                  type='number'
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => changeValues("unit_cost", i, ev.target.value)}
                />
              </td>
              <td><span style={{ color: 'blue', float: 'right', fontSize: 14 }}>{val.total_cost ? wtFormatRoundedValue(val.total_cost, '', '', 3) : ''}</span></td>

              <td>
                {raw_entry_details.length > 1 && (
                  <CButton
                    className='text-white btn-sm'
                    color='danger'
                    onClick={() => deleteItem(i)}
                  >
                    <CIcon icon={cilTrash} />
                  </CButton>
                )}

                <CButton
                  className='text-white btn-sm'
                  color='primary'
                  shape='rounded-pill'
                  title='Add Serial No.'
                  onClick={() => onItemSerialModalOpen(val, i)}
                >
                  <CIcon icon={cilList} />
                </CButton>

              </td>
            </tr>
          ))}
        </tbody>
      </table>
      {itemDetail && (
        <ItemSerial
          isItemSerialModal={isItemSerialModal}
          detail={itemDetail}
          changeValues={changeValues}
          onClose={onClose}
          itemDetailIndex={itemDetailIndex}
          viewOnly={viewOnly}
          isRawEntry={true}
        />
      )}
    </div>
  )
}
