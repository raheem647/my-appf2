import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CInputGroup,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetBranchSelector from './../../widgets/Selectors/WidgetBranchSelector'
import Loading from '../../helpers/commons/loader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import {
  DayChangedOptions,
  YesNoOptions,
  holidayOptions,
} from 'src/helpers/commons/dropdownOptions'
import Select from 'react-select'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [grace_in, setGraceIn] = useState('')
  const [grace_out, setGraceOut] = useState('')
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [IsDayChanged, setIsDayChanged] = useState('')
  const [selectedHolidays, setSelectedHolidays] = useState([])
  const selectedHolidayValues = selectedHolidays.map((option) => option.value)
  const holidayString = selectedHolidayValues.join(',')
  const [errors, setErrors] = useState([])
  const [IsFridayShift, setIsFridayShift] = useState('')
  const [shiftStartTime, setShiftStartTime] = useState('')
  const [shiftEndTime, setShiftEndTime] = useState('')


  const save = () => {
    setIsDisabled(true)
    const selectedHolidayValues = selectedHolidays.map((option) => option.value) // Extract selected values from the array of objects
    wtApiCall(
      'shifts' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        from: from,
        to: to,
        is_day_changed: IsDayChanged,
        holiday: selectedHolidayValues, // Send the array of selected holiday values
        holiday: holidayString,
        is_friday_shift: IsFridayShift,
        grace_in: grace_in,
        grace_out: grace_out,
        shift_start_time:shiftStartTime,
        shift_end_time:shiftEndTime

      },
      props.editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        props.onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {
    if (props.editId !== 0) {
      wtApiCall(
        'shifts/' + props.editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
          setGraceIn(response.data.grace_in)
          setGraceOut(response.data.grace_out)
          setFrom(response.data.from)
          setTo(response.data.to)
          setIsDayChanged(response.data.is_day_changed)
          setIsFridayShift(response.data.is_friday_shift)


          // Set the selected holidays
          const selectedHolidayValues = response.data.holiday
            ? response.data.holiday.split(',').map((value) => ({ value, label: value }))
            : []
          setSelectedHolidays(selectedHolidayValues)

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
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {props.editId ? 'Edit' : 'Add New'} Shift
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>

                <CCol md={4}>
                  <div className="form-group">
                    <label>Name</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={name}
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>From</label>
                    <CFormInput
                      type="time"
                      value={from}
                      onChange={(ev) => setFrom(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.from ? 'is-invalid' : ''}
                    />
                    {errors.from && <ErrorMessage messages={errors.from} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>To</label>
                    <CFormInput
                      type="time"
                      value={to}
                      onChange={(ev) => setTo(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.to ? 'is-invalid' : ''}
                    />
                    {errors.to && <ErrorMessage messages={errors.to} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Day Changed?</label>
                    <WidgetSelector
                      options={DayChangedOptions}
                      placeHolder={'Please Select'}
                      selectedValue={IsDayChanged}
                      onChange={(values) => setIsDayChanged(values.value)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.is_day_changed && <ErrorMessage messages={errors.is_day_changed} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Holiday</label>
                    {props.viewOnly ? (
                      <div className="form-control">
                        {selectedHolidays.map((holiday, index) => (
                          <span key={holiday.value}>
                            {index > 0 ? ', ' : ''}
                            {holiday.label}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <Select
                        isMulti
                        options={holidayOptions}
                        value={selectedHolidays}
                        onChange={(selectedOptions) => setSelectedHolidays(selectedOptions)}
                      />
                    )}
                    {errors.holiday && <ErrorMessage messages={errors.holiday} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Is Friday Shift?</label>
                    <WidgetSelector
                      options={YesNoOptions}
                      placeHolder={'Please Select'}
                      selectedValue={IsFridayShift}
                      onChange={(values) => setIsFridayShift(values.value)}
                    />
                    {errors.is_friday_shift && <ErrorMessage messages={errors.is_friday_shift} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Grace In</label>
                    <CFormInput
                      type='number'
                      placeholder="Grace In"
                      value={grace_in}
                      onChange={(ev) => setGraceIn(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.grace_in ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.grace_in} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Grace Out</label>
                    <CFormInput
                      type='number'
                      placeholder="Grace Out"
                      value={grace_out}
                      onChange={(ev) => setGraceOut(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.grace_out ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.grace_out} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Check In Start</label>
                    <CFormInput
                      type="time"
                      value={shiftStartTime}
                      onChange={(ev) => setShiftStartTime(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.shift_start_time ? 'is-invalid' : ''}
                    />
                    {errors.shift_start_time && <ErrorMessage messages={errors.shift_start_time} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Check Out End</label>
                    <CFormInput
                      type="time"
                      value={shiftEndTime}
                      onChange={(ev) => setShiftEndTime(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.shift_end_time ? 'is-invalid' : ''}
                    />
                    {errors.shift_end_time && <ErrorMessage messages={errors.shift_end_time} />}
                  </div>
                </CCol>
              </CRow>
              <br />
              {!props.viewOnly && (
                <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                  Submit
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
