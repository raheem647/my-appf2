import { cilTrash } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { CButton, CCol, CModal, CModalBody, CModalFooter, CModalHeader, CModalTitle, CRow } from '@coreui/react'
import React, { useState } from 'react'

export default function ItemSerial(props) {
  const { isItemSerialModal, detail, changeValues, onClose, itemDetailIndex, viewOnly, isRawEntry = false } = props

  const [item, setItem] = useState(detail)
  const addSerial = () => {
    const record = { ...item }
    const item_serials = [...record.item_serials]
    item_serials.push({ serial: '' })
    record.item_serials = item_serials
    setItem(record)
  }

  const deleteSerial = (index) => {
    const record = { ...item }
    record.item_serials.splice(index, 1)
    setItem(record)
  }

  const handleChange = (index, value) => {
    const record = { ...item }
    record.item_serials[index].serial = value
    setItem(record)
  }

  const save = () => {
    const serials = [...item.item_serials]
    changeValues("item_serials", itemDetailIndex, serials)
    onClose()
  }
  return (
    <CModal visible={isItemSerialModal} size='md' onClose={save} backdrop="static">
      <CModalHeader>
        <CModalTitle>Item Serial No.</CModalTitle>
      </CModalHeader>
      <CModalBody>
        <div>
          {item && (
            <CRow>
              <CCol md={12}>
                <label htmlFor="">Item Name:</label> <span>{item.item_name}</span>
              </CCol>
              <CCol md={6}>
                <label htmlFor="">Item Brand:</label> <span>{item.item_brand.name}</span>
              </CCol>
              <CCol md={6}>
                <label htmlFor="">{isRawEntry ? `Quantity` : `Invoiced Quantity`}:</label> <span>{item.quantity}</span>
              </CCol>
              {!isRawEntry && (
                <>
                  <CCol md={6}>
                    <label htmlFor="">Delivered Quantity:</label> <span>{item.delivered_quantity}</span>
                  </CCol>
                  <CCol md={6}>
                    <label htmlFor="">Remaining Quantity:</label> <span>{item.quantity - item.delivered_quantity}</span>
                  </CCol>
                  <CCol md={6}>
                    <label htmlFor="">Delivering Quantity:</label> <span>{item.delivering_quantity}</span>
                  </CCol>
                </>
              )}
            </CRow>
          )}
          <br />
          {!viewOnly && (
            <CButton className='text-white btn-sm' color='success' style={{ float: 'right' }} onClick={addSerial}>Add</CButton>
          )}
          <br />
          <br />
          <table className='table table-responsive' style={{ width: '100%' }}>
            <thead>
              <tr>
                <th>S#</th>
                <th>Item Serial No.</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {item && item.item_serials.map((val, index) => (
                <tr key={index}>
                  <td>{index + 1}</td>
                  <td>
                    <input type="text" value={val.serial} className='form-control form-control-sm' onChange={(ev) => handleChange(index, ev.target.value)} disabled={viewOnly} />
                  </td>
                  <td>
                    {!viewOnly && (
                      <CButton
                        color='danger'
                        shape='rounded-pill'
                        className='text-white btn-sm'
                        onClick={() => deleteSerial(index)}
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
      </CModalBody>
      <CModalFooter>
        <CButton
          color='secondary'
          className='text-white'
          onClick={save}
        >
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}
