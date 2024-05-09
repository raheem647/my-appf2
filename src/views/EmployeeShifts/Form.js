import {
  CButton,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CCloseButton,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { IsDefaultOptions, holidayOptions } from '../../helpers/commons/dropdownOptions'
import { useParams } from 'react-router-dom'
import WidgetShiftSelector from 'src/widgets/Selectors/WidgetShiftSelector'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function Form({ visible, onClose, employeeId }) {
  const [isDisabled, setIsDisabled] = useState(false)
  const Base = new BaseListing()
  const [shifts, setShifts] = useState([])
  const [shift_id, setShiftId] = useState(0)
  const [shift_name, setShiftName] = useState('')
  const [from_date, setFromDate] = useState('')
  const [to_date, setToDate] = useState('')
  const [IsDefault, setIsDefault] = useState('')
  const [holiday, setHoliday] = useState('')
  const params = useParams()
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('shift_id', shift_id)
    formdata.append('from_date', from_date)
    formdata.append('to_date', to_date)
    formdata.append('is_default', IsDefault)
    formdata.append('holiday', holiday)
    formdata.append('employee_id', employeeId)
    formdata.append('is_designation', false)
    wtApiCall(
      'employee_shifts',
      formdata,
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const changeValues = (key, val) => {
    if (key === 'shift_id') {
      setShiftId(val.value)
      setShiftName(val.label)
    }
  }

  useEffect(() => {
    Base.dropdownData('shifts', {}, [setShifts], 1)
  }, [])

  return (
    <>
      <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
        <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
          <CModalTitle className="text-white">Employee Shift</CModalTitle>
          <CCloseButton white onClick={() => onClose()} />
        </CModalHeader>
        <CModalBody>
          <div className="form-group">
            <label>Shift</label>
            <WidgetShiftSelector
              shifts={shifts}
              displayValue={shift_name}
              value={shift_id}
              placeholder="Select Shift"
              onChange={(values) => changeValues('shift_id', values)}
              reloadDropdownData={() => Base.dropdownData('shifts', {}, [setShifts], 1)}
            />
            {errors.shift_id && <ErrorMessage messages={errors.shift_id} />}
          </div>
          <div className="form-group">
            <label>From</label>
            <WidgetDatePicker
              value={from_date}
              setDate={setFromDate}
              placeholder="Select From Date"
              className={errors.from_date ? 'is-invalid' : ''}
            />
            {errors.from_date && <ErrorMessage messages={errors.from_date} />}
          </div>
          <div className="form-group">
            <label>To</label>
            <WidgetDatePicker
              value={to_date}
              setDate={setToDate}
              placeholder="Select To Date"
              className={errors.to_date ? 'is-invalid' : ''}
            />
            {errors.to_date && <ErrorMessage messages={errors.to_date} />}
          </div>
          <div className="form-group">
            <label>Is Default</label>
            <WidgetSelector
              options={IsDefaultOptions}
              placeHolder={'Please Select'}
              selectedValue={IsDefault}
              onChange={(values) => setIsDefault(values.value)}
            />
            {errors.is_default && <ErrorMessage messages={errors.is_default} />}
          </div>
          <div className="form-group">
            <label>holiday</label>
            <WidgetSelector
              options={holidayOptions}
              placeHolder={'Please Select'}
              selectedValue={holiday}
              onChange={(values) => setHoliday(values.value)}
            />
            {errors.holiday && <ErrorMessage messages={errors.holiday} />}
          </div>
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
    </>
  )
}
