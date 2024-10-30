import { CButton } from '@coreui/react';
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings';
import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector';
import "./IRDetail.css";
import CIcon from '@coreui/icons-react';
import { cilTrash } from '@coreui/icons';
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils';
export default function IRDetail(props) {
  const { internal_requisition_details, setDetails, viewOnly, deleteItem } = props;
  const [items, setItems] = useState([])
  const Base = new BaseListing("internal_requisition_details");

  const changeValues = (key, index, val) => {
    const record = [...internal_requisition_details];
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
    }
    else if (key === 'quantity') {
      record[index]['quantity'] = val ? val : 0;
    }
    else {
      record[index][key] = val;
    }
    setDetails(record)
  }
  const getTableFooter = () => {
    const record = [...internal_requisition_details]
    let grandTotal = 0
    return (
      <tr>
        <th colSpan={2} style={{ textAlign: 'right' }}>Total</th>
        <th></th>
        <th></th>
        <th></th>
        <th></th>
        <th></th>
      </tr>
    )
  }

  useEffect(() => {
    Base.dropdownData('items', {}, [setItems], 1)
  }, [])
  return (
    <div className='items-div'>
      <table className='table details-table-sales-order table-sm '>
        <thead>
          <tr>
            <th style={{ width: '4%' }}>S#</th>
            <th style={{ width: '35%' }}>Item Name</th>
            <th style={{ width: '6%' }}> &nbsp; &nbsp; &nbsp;  Unit</th>
            <th style={{ width: '10%' }}>Quantity</th>
            <th style={{ width: '10%' }}>Required Date</th>
            <th style={{ width: '30%' }}>Remarks</th>
            <th style={{ width: '5%' }}></th>
          </tr>
        </thead>
        <tbody>
          {internal_requisition_details.map((val, i) => (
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
              <td ><span style={{ color: 'blue' }}>&nbsp; &nbsp; {val.item_unit ? val.item_unit.name : ''}</span></td>
              <td>
                <input
                  className='form-control form-control-sm'
                  value={val.quantity ? wtRoundValue(val.quantity, 2) : 0}
                  type='number'
                  style={{ textAlign: 'right' }}
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => {
                    // Limit the number of digits to 8
                    const value = ev.target.value;
                    if (value.length <= 8) {
                      changeValues("quantity", i, value);
                    }
                  }}
                />
              </td>
              <td>
                <input
                  className='form-control form-control-sm'
                  value={val.required_date}
                  type='date'
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  min={new Date().toISOString().split("T")[0]}  // Sets today's date as the minimum
                  onChange={(ev) => changeValues("required_date", i, ev.target.value)}
                />

              </td>
              <td>
                <textarea
                  className='form-control form-control-sm'
                  rows={1}
                  // cols={50} 
                  value={val.remarks}
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => changeValues("remarks", i, ev.target.value)}
                />

              </td>

              <td>
                {internal_requisition_details.length > 1 && (
                  <CButton
                    className='text-white btn-sm'
                    color='danger'
                    style={{ float: 'right' }}
                    onClick={() => deleteItem(i)}
                  >
                    <CIcon icon={cilTrash} />
                  </CButton>
                )}
              </td>
            </tr>
          ))}
        </tbody>
        <tfoot>
          {getTableFooter()}
        </tfoot>
      </table>
    </div>
  )
}
