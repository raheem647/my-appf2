import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CFormTextarea,
  CRow,
  CInputGroup,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { NatureOfDutyOptions } from 'src/helpers/commons/dropdownOptions'
import BaseListing from 'src/BaseListings'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import Select from 'react-select'
import WidgetVehicleSelector from 'src/widgets/Selectors/WidgetVehicleSelector'
import WidgetDriverSelector from 'src/widgets/Selectors/WidgetDriverSelector'
import { wtGetDateToday, wtGetTimeNow } from 'src/helpers/commons/moment'
import WidgetCitiesSelector from 'src/widgets/Selectors/WidgetCitiesSelector'

export default function Form(props) {
  const Base = new BaseListing()
  const { Employees, cities, Vehicles, Drivers } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [cityId, setCityId] = useState(0)
  const [cityName, setCityName] = useState('')
  const [selectedEmployees, setSelectedEmployees] = useState([])
  const [VehicleId, setVehicleId] = useState(0)
  const [VehicleName, setVehicleName] = useState('')
  const [FromDate, setFromDate] = useState(wtGetDateToday())
  const [ToDate, setToDate] = useState(wtGetDateToday())
  const [FromTime, setFromTime] = useState(wtGetTimeNow())
  const [ToTime, setToTime] = useState('')
  const [OtherEmployee, setOtherEmployee] = useState('')
  const [PlaceOfVisit, setPlaceOfVisit] = useState('')
  const [NatureOfDuty, setNatureOfDuty] = useState('')
  const [DriverId, setDriverId] = useState(0)
  const [DriverName, setDriverName] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    const fromDate = new Date(FromDate)
    const toDate = new Date(ToDate)

    if (toDate < fromDate) {
      lzNotifyErrorMessageFromResult('To Date should be today or a future date')
      return
    }

    setIsDisabled(true)
    wtApiCall(
      'employee_on_moves' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        other_employee: OtherEmployee,
        city_id: cityId,
        from_time: FromTime,
        to_time: ToTime,
        from_date: FromDate,
        to_date: ToDate,
        nature_of_duty: NatureOfDuty,
        employees: JSON.stringify(selectedEmployees),
        vehicle_id: VehicleId,
        driver_id: DriverId,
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
        'employee_on_moves/' + props.editId,
        {},
        'get',
        (response) => {
          setSelectedEmployees(JSON.parse(response.data.employees))
          setOtherEmployee(response.data.other_employee)
          setVehicleId(response.data.vehicle_id)
          setVehicleName(response.data.vehicle_name)
          setDriverId(response.data.driver_id)
          setDriverName(response.data.driver_name)
          setCityId(response.data.city_id)
          setCityName(response.data.city_name)
          setFromTime(response.data.from_time)
          setToTime(response.data.to_time)
          setFromDate(response.data.from_date)
          setToDate(response.data.to_date)
          setNatureOfDuty(response.data.nature_of_duty)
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
    if (key === 'vehicle_id') {
      setVehicleId(val.value)
      setVehicleName(val.label)
    }
    if (key === 'city_id') {
      setCityId(val.value)
      setCityName(val.label)
    }
    if (key === 'driver_id') {
      setDriverId(val.value)
      setDriverName(val.label)
    }
  }

  const handleMultiSelect = (options) => {
    if (options.length) {
      if (options[0].value === '*') {
        setSelectedEmployees([...Employees])
      } else {
        setSelectedEmployees(options)
      }
    } else {
      setSelectedEmployees([])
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
              {props.editId ? 'Edit' : 'Add New'} Employee On Move
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Vehicle No.</label>
                    <WidgetVehicleSelector
                      vehicles={Vehicles}
                      displayValue={VehicleName}
                      value={VehicleId}
                      placeholder="Select Vehicle No."
                      onChange={(values) => changeValues('vehicle_id', values)}
                      reloadDropdownData={() => props.reloadVehicles()}
                      viewOnly={props.viewOnly}
                    />
                    {errors.vehicle_id && <ErrorMessage messages={errors.vehicle_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Driver Name</label>
                    <WidgetDriverSelector
                      drivers={Drivers}
                      displayValue={DriverName}
                      value={DriverId}
                      placeholder="Select Driver Name"
                      onChange={(values) => changeValues('driver_id', values)}
                      reloadDropdownData={() => props.reloadDrivers()}
                      viewOnly={props.viewOnly}
                    />
                    {errors.driver_id && <ErrorMessage messages={errors.driver_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Employees</label>
                    <>
                      <Select
                        isMulti
                        options={[{ value: '*', label: 'Select All' }, ...Employees]}
                        value={selectedEmployees}
                        onChange={handleMultiSelect}
                        isDisabled={props.viewOnly || props.editId > 0}
                      />
                    </>
                    {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Other Employee</label>
                    <CFormTextarea
                      placeholder="Enter Other Employee"
                      value={OtherEmployee}
                      onChange={(ev) => setOtherEmployee(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.other_employee ? 'is-invalid' : ''}
                    />
                    {errors.other_employee && <ErrorMessage messages={errors.other_employee} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>From Date</label>
                    <WidgetDatePicker
                      value={FromDate}
                      setDate={setFromDate}
                      placeholder="Select From Date"
                      className={errors.from_date ? 'is-invalid' : ''}
                    />
                    {errors.from_date && <ErrorMessage messages={errors.from_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>From Time</label>
                    <CFormInput
                      type="time"
                      value={FromTime}
                      onChange={(ev) => setFromTime(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.from_time ? 'is-invalid' : ''}
                    />
                    {errors.from_time && <ErrorMessage messages={errors.from_time} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>To Date</label>
                    <WidgetDatePicker
                      value={ToDate}
                      setDate={setToDate}
                      placeholder="Select To Date"
                      className={errors.to_date ? 'is-invalid' : ''}
                    />
                    {errors.to_date && <ErrorMessage messages={errors.to_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>To Time</label>
                    <CFormInput
                      type="time"
                      value={ToTime}
                      onChange={(ev) => setToTime(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.to_time ? 'is-invalid' : ''}
                    />
                    {errors.to_time && <ErrorMessage messages={errors.to_time} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Place Of Visit</label>
                    <WidgetCitiesSelector
                      cities={cities}
                      reloadDropdownData={() => props.reloadCities()}
                      value={cityId}
                      displayValue={cityName}
                      onChange={(value) => changeValues('city_id', value)}
                    />
                    {errors.place_of_visit && <ErrorMessage messages={errors.place_of_visit} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Nature Of Duty</label>
                    <WidgetSelector
                      options={NatureOfDutyOptions}
                      placeHolder={'Please Select'}
                      selectedValue={NatureOfDuty}
                      onChange={(values) => setNatureOfDuty(values.value)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.nature_of_duty && <ErrorMessage messages={errors.nature_of_duty} />}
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
