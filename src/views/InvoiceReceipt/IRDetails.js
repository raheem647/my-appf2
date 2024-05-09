import BaseListing from 'src/BaseListings';
import {  wtRoundValue } from 'src/helpers/commons/utils';
// import ItemSerial from './ItemSerial';
export default function IRDetails(props) {
  const {invoice_receipt_details, viewOnly, deleteItem } = props;
  const Base = new BaseListing("sale_order_delivery_details");
  return (
    <div>
      <table className='table table-sm header-fixed'>
        <thead>
          <tr>
            <th style={{ width: '2%' }}>S#</th>
            <th style={{ width: '10%' }}>Sale Order No</th>
            <th style={{ width: '10%' }}>Invoice No</th>
            <th style={{ width: '10%' }}>Invoiced Amount</th>
            <th style={{ width: '10%' }}>Tax Amount</th>
            <th style={{ width: '10%' }}>Total Amount</th>
            <th style={{ width: '10%' }}>Amount Received</th>
            <th style={{ width: '10%' }}>Receiving Amount</th>
          </tr>
        </thead>
        <tbody>
          {invoice_receipt_details.map((val, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{val.sale_order.code}</td>
              <td>{val.code}</td>
              <td>
              <input
                className='form-control form-control-sm'
                value={val.total_item_amount ? wtRoundValue(val.total_item_amount, 2) : 0}
                type='number'
                disabled={true} // Added disabled attribute
                />
              </td>
              <td>
              <input
                className='form-control form-control-sm'
                value={val.total_tax ? wtRoundValue(val.total_tax, 2) : 0}
                type='number'
                disabled={true} // Added disabled attribute
                />
              </td>
              <td>
              <input
                className='form-control form-control-sm'
                value={val.grand_total ? wtRoundValue(val.grand_total, 2) : 0}
                type='number'
                disabled={true} // Added disabled attribute
                />
              </td>
              <td>
              <input
                className='form-control form-control-sm'
                value={val.amount_received ? wtRoundValue(val.amount_received, 2) : 0}
                type='number'
                disabled={true} // Added disabled attribute
                />
              </td>
              <td>
                <input
                  className='form-control form-control-sm'
                  value={val.receiving_amount ? wtRoundValue(val.receiving_amount, 2) : 0}
                  type='number'
                  onWheel={() => document.activeElement.blur()}
                  readOnly={viewOnly}
                  onChange={(ev) => changeValues("receiving_amount", i, ev.target.value)}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  )
}
