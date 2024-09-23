import React, { useEffect, useState } from 'react'
import { CButton, CModal, CModalBody, CModalFooter, CModalHeader, CModalTitle, CCloseButton, CCol, CRow, } from '@coreui/react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'


export default function MultipleSelection({ visible, onClose, handleMultipleSelection }) {
  const [CheckIn, setCheckIn] = useState('')
  const [CheckOut, setCheckOut] = useState('')
  const save = () => {
    handleMultipleSelection(CheckIn, CheckOut)
    onClose()
  }
  return (
    <CModal backdrop="static" visible={visible} onClose={onClose} size="md">
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Multiple Edit</CModalTitle>
        <CCloseButton white onClick={onClose} />
      </CModalHeader>
      <CModalBody>
        <CRow>
          <CCol md={12}>
            <div className="form-group">
              <label>Check In</label>
              <input
                className="form-control"
                type='time'
                value={CheckIn}
                onChange={(ev) => setCheckIn(ev.target.value)}
              // readOnly={viewOnly}
              />
            </div>
          </CCol>
          <CCol md={12}>
            <div className="form-group">
              <label>Check Out</label>
              <input
                className="form-control"
                type='time'
                value={CheckOut}
                onChange={(ev) => setCheckOut(ev.target.value)}
              // readOnly={viewOnly}
              />
            </div>
          </CCol>
        </CRow>
      </CModalBody>
      <CModalFooter>
        <CButton color="primary" onClick={() => save()}>
          Save
        </CButton>
        <CButton color="secondary" onClick={onClose}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}
