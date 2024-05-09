import { CButton, CCard, CCardBody, CCol, CForm, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetShiftSelector from 'src/widgets/Selectors/WidgetShiftSelector'
import { IsDefaultOptions, holidayOptions } from 'src/helpers/commons/dropdownOptions'
import BaseListing from 'src/BaseListings'
import Select from 'react-select'
import WidgetDesignationMultiSelector from 'src/widgets/Multi-Selectors/WidgetDesignationMultiSelector'

export default function AssignDesignation({ employeeId, onClose }) {
  const [isDisabled, setIsDisabled] = useState(false)
  const Base = new BaseListing()
  const [shifts, setShifts] = useState([])
  const [shift_id, setShiftId] = useState(0)
  const [shift_name, setShiftName] = useState('')
  const [from_date, setFromDate] = useState('')
  const [to_date, setToDate] = useState('')
  const [IsDefault, setIsDefault] = useState('')
  const [holiday, setHoliday] = useState('')
  const [errors, setErrors] = useState([])
  const [Designations, setDesignations] = useState([])
  const [DesignationId, setDesignationId] = useState([])
  const [DesignationName, setDesignationName] = useState('')
  const [selectedDesignations, setSelectedDesignations] = useState([])

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('shift_id', shift_id)
    formdata.append('from_date', from_date)
    formdata.append('to_date', to_date)
    formdata.append('is_default', IsDefault)
    formdata.append('holiday', holiday)
    formdata.append('designation_id', JSON.stringify(selectedDesignations))
    formdata.append('is_designation', true)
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
    if (key === 'designation_id') {
      setDesignationId(val.value)
      setDesignationName(val.label)
    }
  }


  useEffect(() => {
    Base.dropdownData('shifts,designations', {}, [setShifts, setDesignations], 1)
  }, [])

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardBody>
            <h4>Assign Shifts</h4>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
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
                </CCol>
                <CCol md={4}>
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
                </CCol>
                <CCol md={4}>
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
                </CCol>
                <CCol md={4}>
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
                </CCol>
                <CCol md={4}>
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
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Designation</label>
                    <WidgetDesignationMultiSelector
                      Designations={Designations}
                      onChange={(values) => setSelectedDesignations(values)}
                      value={selectedDesignations}
                    />

                    {errors.designation_id && <ErrorMessage messages={errors.designation_id} />}
                  </div>
                </CCol>
              </CRow>
              <br />
              <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                Submit
              </CButton>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
