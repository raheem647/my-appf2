import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CForm,
  CFormTextarea,
  CInputGroup,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { daytypeOptions, paidtypeOptions } from '../../helpers/commons/dropdownOptions'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetLeaveTypeSelector from 'src/widgets/Selectors/WidgetLeaveTypeSelector'
import BaseListing from 'src/BaseListings'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [start_date, setStartDate] = useState('')
  const [end_date, setEndDate] = useState('')
  const [paid_type, setPaidType] = useState('')
  const [LeaveTypes, setLeaveTypes] = useState([])
  const [LeaveTypeId, setLeaveTypeId] = useState(0)
  const [LeaveTypeName, setLeaveTypeName] = useState('')
  const [day_type, setDayType] = useState('')
  const [remarks, setRemarks] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employee_leaves' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        start_date: start_date,
        end_date: end_date,
        paid_type: paid_type,
        leave_type_id: LeaveTypeId,
        day_type: day_type,
        remarks: remarks,
        employee_id: props.employee_id,
      },
      props.editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        props.onClose()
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

  const getData = () => {
    if (props.editId !== 0) {
      wtApiCall(
        'employee_leaves/' + props.editId,
        {},
        'get',
        (response) => {
          setStartDate(response.data.start_date)
          setEndDate(response.data.end_date)
          setPaidType(response.data.paid_type)
          setLeaveTypeId(response.data.leave_type_id)
          setLeaveTypeName(response.data.leave_type_name)
          setDayType(response.data.day_type)
          setRemarks(response.data.remarks)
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

  const changeValues = (key, val) => {
    if (key === 'leave_type_id') {
      setLeaveTypeId(val.value)
      setLeaveTypeName(val.label)
    }
  }

  useEffect(() => {
    Base.dropdownData('leave_types', {}, [setLeaveTypes], 1)
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardBody>
            <h4> {props.editId ? 'Edit' : 'Add New'} Leave</h4>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>From</label>
                    <WidgetDatePicker
                      value={start_date}
                      setDate={setStartDate}
                      placeholder="Select Start Date"
                      className={errors.start_date ? 'is-invalid' : ''}
                    />
                    {errors.start_date && <ErrorMessage messages={errors.start_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>To</label>
                    <WidgetDatePicker
                      value={end_date}
                      setDate={setEndDate}
                      placeholder="Select End Date"
                      className={errors.end_date ? 'is-invalid' : ''}
                    />
                    {errors.end_date && <ErrorMessage messages={errors.end_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Paid Type</label>
                    <WidgetSelector
                      options={paidtypeOptions}
                      placeHolder={'Please Select'}
                      selectedValue={paid_type}
                      onChange={(values) => setPaidType(values.value)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.paid_type && <ErrorMessage messages={errors.paid_type} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Leave Type</label>
                    <WidgetLeaveTypeSelector
                      leave_types={LeaveTypes}
                      displayValue={LeaveTypeName}
                      value={LeaveTypeId}
                      placeholder="Select Leave Type"
                      onChange={(values) => changeValues('leave_type_id', values)}
                      viewOnly={props.viewOnly}
                      reloadDropdownData={() =>
                        Base.dropdownData('leave_types', {}, [setLeaveTypes], 1)
                      }
                    />
                    {errors.leave_type_id && <ErrorMessage messages={errors.leave_type_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Day Type</label>
                    <WidgetSelector
                      options={daytypeOptions}
                      placeHolder={'Please Select'}
                      selectedValue={day_type}
                      onChange={(values) => setDayType(values.value)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.day_type && <ErrorMessage messages={errors.day_type} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Reason Of Leave</label>
                    <CFormTextarea
                      placeholder="Enter Reason Of Leave"
                      value={remarks}
                      onChange={(ev) => setRemarks(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.remarks ? 'is-invalid' : ''}
                    />
                    {errors.remarks && <ErrorMessage messages={errors.remarks} />}
                  </div>
                </CCol>
              </CRow>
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
