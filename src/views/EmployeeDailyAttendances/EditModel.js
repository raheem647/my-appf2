import React, { useEffect, useState } from 'react'
import { Form } from 'antd'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'

import { GradeOptions } from '../../helpers/commons/dropdownOptions'
import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CButton,
  CModalFooter,
} from '@coreui/react'
import BaseListing from 'src/BaseListings'

const EditGrade = ({ visible, EditId, onClose, employeeId }) => {


  const Base = new BaseListing()
  const [form] = Form.useForm()
  const [isLoading, setIsLoading] = useState(true)
  const [CheckIn, setCheckIn] = useState('')
  const [CheckOut, setCheckOut] = useState('')
  const [reason, setReason] = useState('')
  const [errors, setErrors] = useState([])
  const save = () => {
    wtApiCall(
      'employee_attendances/' + EditId,
      {
        employee_id: employeeId,
        check_in: CheckIn,
        check_out: CheckOut,
        employee_attendance_id: EditId,
        reason: reason,

      },
      'put',
      (response) => {
        // setEmployeeId(response.data.id)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {


    if (EditId !== 0) {
      wtApiCall(
        'employee_attendances/' + EditId,
        {},
        'get',
        (response) => {
          setCheckIn(response.data.check_in)
          setCheckOut(response.data.check_out)
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
    } else {
      setIsLoading(false)
    }
  }


  useEffect(() => {
    getData();
  }, [])
  return (
    <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Edit Form</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form >
          <div className="form-group">
            <input
              className="form-control"
              type='hidden'
              value={employeeId}
            />
            <input
              className="form-control"
              type='hidden'
              value={EditId}
            />

            <label>Check In</label>
            <input
              className="form-control"
              type='time'
              value={CheckIn}
              onChange={(ev) => setCheckIn(ev.target.value)}
            // readOnly={viewOnly}
            />
          </div>
          <div className="form-group">
            <label>Check Out</label>
            <input
              type='time'
              className="form-control"
              value={CheckOut}
              onChange={(ev) => setCheckOut(ev.target.value)}
            // readOnly={viewOnly}
            />
          </div>

          <div className="form-group">
            <label>Reason</label>
            <textarea
              className="form-control"
              value={reason}
              onChange={(ev) => setReason(ev.target.value)}
            // readOnly={viewOnly}
            />
          </div>
        </Form>
      </CModalBody>
      <CModalFooter>
        <CButton color="primary" onClick={() => save()}>
          Save
        </CButton>
        <CButton color="secondary" onClick={() => onClose()}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default EditGrade
