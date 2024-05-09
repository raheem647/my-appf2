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
import BaseListing from 'src/BaseListings'
import Select from 'react-select'
import WidgetVehicleSelector from 'src/widgets/Selectors/WidgetVehicleSelector'
import WidgetCitiesSelector from 'src/widgets/Selectors/WidgetCitiesSelector'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { FuelingOptions } from '../../helpers/commons/dropdownOptions'
import WidgetEmployeeMultiSelector from 'src/widgets/Multi-Selectors/WidgetEmployeeMultiSelector'

export default function Form(props) {
  const Base = new BaseListing()
  const { Departments, Employees, cities, Vehicles, Drivers } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [cityId, setCityId] = useState(0)
  const [cityName, setCityName] = useState('')
  const [selectedEmployees, setSelectedEmployees] = useState([])
  const [selectedDrivers, setSelectedDrivers] = useState([])

  const [selectedDepartments, setSelectedDepartments] = useState([])
  const [VehicleId, setVehicleId] = useState(0)
  const [VehicleName, setVehicleName] = useState('')
  const [Date, setDate] = useState()
  const [Remarks, setRemarks] = useState()
  const [InTime, setInTime] = useState()
  const [OutTime, setOutTime] = useState()
  const [CurrentReading, setCurrentReading] = useState()
  const [PreviousReading, setPreviousReading] = useState()
  const [PerLitterRate, setPerLitterRate] = useState()
  const [litters, setLitters] = useState()
  const [Milage, setMilage] = useState()
  const [InsideStation, setInsideStation] = useState()
  const [OutsideStation, setOutsideStation] = useState()
  const [OtherEmployee, setOtherEmployee] = useState('')
  const [DriverId, setDriverId] = useState()
  const [DriverName, setDriverName] = useState('')
  const [errors, setErrors] = useState([])
  const [is_fueling, setIsFueling] = useState()

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'vehicle_log' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        other_employee: OtherEmployee,
        city_id: cityId,
        date: Date,
        remarks: Remarks,
        in_time: InTime,
        out_time: OutTime,
        current_reading: CurrentReading,
        previous_reading: PreviousReading,
        milage: Milage,
        inside_station: InsideStation,
        outside_station: OutsideStation,
        is_fueling: is_fueling,
        litters: litters,
        per_litter_rate: PerLitterRate,
        employee_travelled: JSON.stringify(selectedEmployees),
        departments: JSON.stringify(selectedDepartments),
        drivers_associated: JSON.stringify(selectedDrivers),
        vehicle_id: VehicleId,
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
        'vehicle_log/' + props.editId,
        {},
        'get',
        (response) => {
          setSelectedEmployees(JSON.parse(response.data.employee_travelled))
          setSelectedDepartments(JSON.parse(response.data.departments))
          setSelectedDrivers(JSON.parse(response.data.drivers_associated))
          setOtherEmployee(response.data.other_employee)
          setVehicleId(response.data.vehicle_id)
          setVehicleName(response.data.vehicle_name)
          setDate(response.data.date)
          setRemarks(response.data.remarks)
          setInTime(response.data.in_time)
          setOutTime(response.data.out_time)
          setCurrentReading(response.data.current_reading)
          setPreviousReading(response.data.previous_reading)
          setMilage(response.data.milage)
          setLitters(response.data.litters)
          setPerLitterRate(response.data.per_litter_rate)
          setInsideStation(response.data.inside_station)
          setOutsideStation(response.data.outside_station)
          setIsFueling(response.data.is_fueling)
          setCityId(response.data.city_id)
          setCityName(response.data.city_name)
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

      if (val.value == 0) {
        setPreviousReading('')
      } else {
        getPreviousReading(1, 'get_value', val.value)
      }
    }
    if (key === 'city_id') {
      setCityId(val.value)
      setCityName(val.label)
    }
    if (key === 'driver_id') {
      setDriverId(val.value)
      setDriverName(val.label)
    }
    if (key === 'current_reading') {
      setCurrentReading(val.value)
      let current_reading = val.value
      const difference = parseFloat(current_reading) - parseFloat(PreviousReading)
      setMilage(difference)
    }
  }
  const getPreviousReading = (i, action, vehicle) => {
    if (i !== 0) {
      wtApiCall(
        'vehicle_log/' + VehicleId,
        {
          action: action,
          vehicle: vehicle,
        },
        'get',
        (response) => {
          setPreviousReading(response.data.previous_reading)
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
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
  const handleMultiSelectDepartments = (options) => {
    if (options.length) {
      if (options[0].value === '*') {
        setSelectedDepartments([...Departments])
      } else {
        setSelectedDepartments(options)
      }
    } else {
      setSelectedDepartments([])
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
              {props.editId ? 'Edit' : 'Add New'} Vehicle Log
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
                      onChange={(values) => {
                        changeValues('vehicle_id', values)
                      }}
                      reloadDropdownData={() => props.reloadVehicles()}
                      viewOnly={props.viewOnly}
                    />
                    {errors.vehicle_id && <ErrorMessage messages={errors.vehicle_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Date</label>
                    <WidgetDatePicker
                      type="time"
                      value={Date}
                      setDate={setDate}
                      placeholder="Select Date"
                      className={errors.date ? 'is-invalid' : ''}
                    />
                    {errors.date && <ErrorMessage messages={errors.date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Out Time</label>
                    <CFormInput
                      type="time"
                      value={OutTime}
                      onChange={(ev)=>setOutTime(ev.target.value)}
                      placeholder="Select time"
                      className={errors.out_time ? 'is-invalid' : ''}
                    />
                    {errors.out_time && <ErrorMessage messages={errors.out_time} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>In Time</label>
                    <CFormInput
                      type="time"
                      value={InTime}
                      onChange={(ev)=>setInTime(ev.target.value)}
                      placeholder="Select time"
                      className={errors.in_time ? 'is-invalid' : ''}
                    />
                    {errors.in_time && <ErrorMessage messages={errors.in_time} />}
                  </div>
                </CCol>

                <CCol md={4}>
                  <div className="form-group">
                    <label>Current Reading</label>
                    <CFormInput
                      type="number"
                      value={CurrentReading}
                      // onChange={(ev) => {
                      //   setCurrentReading(ev.target.value),
                      //   setPreviousReading(PreviousReading)

                      // }}
                      onChange={(ev) => changeValues('current_reading', ev.target)}
                      readOnly={props.viewOnly}
                      className={errors.current_reading ? 'is-invalid' : ''}
                    />
                    {errors.current_reading && <ErrorMessage messages={errors.current_reading} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Previous Reading</label>
                    <CFormInput
                      type="number"
                      value={PreviousReading}
                      readOnly={true}
                      isDisabled={true}
                      className={errors.previous_reading ? 'is-invalid' : ''}
                    />
                    {errors.previous_reading && <ErrorMessage messages={errors.previous_reading} />}
                  </div>
                </CCol>

                <CCol md={4}>
                  <div className="form-group">
                    <label>Milage</label>
                    <CFormInput
                      type="number"
                      value={Milage}
                      onChange={(ev) => setMilage(ev.target.value)}
                      readOnly={true}
                      className={errors.milage ? 'is-invalid' : ''}
                    />
                    {errors.milage && <ErrorMessage messages={errors.milage} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Inside Station</label>
                    <CFormInput
                      type="number"
                      value={InsideStation}
                      onChange={(ev) => setInsideStation(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.inside_station ? 'is-invalid' : ''}
                    />
                    {errors.inside_station && <ErrorMessage messages={errors.inside_station} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Outside Station</label>
                    <CFormInput
                      type="number"
                      value={OutsideStation}
                      onChange={(ev) => setOutsideStation(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.outside_station ? 'is-invalid' : ''}
                    />
                    {errors.outside_station && <ErrorMessage messages={errors.outside_station} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Out Station City</label>
                    <WidgetCitiesSelector
                      cities={cities}
                      reloadDropdownData={() => props.reloadCities()}
                      value={cityId}
                      displayValue={cityName}
                      onChange={(value) => changeValues('city_id', value)}
                    />
                    {errors.city && <ErrorMessage messages={errors.city} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Department</label>
                    <>
                      <Select
                        isMulti
                        options={[{ value: '*', label: 'Select All' }, ...Departments]}
                        value={selectedDepartments}
                        onChange={handleMultiSelectDepartments}
                        isDisabled={props.viewOnly}
                      />
                    </>
                    {errors.department_id && <ErrorMessage messages={errors.department_id} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label>Is Fueling</label>
                    <WidgetSelector
                      options={FuelingOptions}
                      placeHolder={'Please Select'}
                      selectedValue={is_fueling}
                      onChange={(values) => setIsFueling(values.value)}
                      isDisabled={props.viewOnly}
                    />
                    {errors.previous_employer_contact && (
                      <ErrorMessage messages={errors.previous_employer_contact} />
                    )}
                  </div>
                </CCol>

                {is_fueling == 1 && (
                  <>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Litters</label>
                        <CFormInput
                          type="number"
                          value={litters}
                          onChange={(ev) => setLitters(ev.target.value)}
                          readOnly={props.viewOnly}
                          className={errors.litters ? 'is-invalid' : ''}
                        />
                        {errors.litters && <ErrorMessage messages={errors.litters} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Per Litter Rate</label>
                        <CFormInput
                          type="number"
                          value={PerLitterRate}
                          onChange={(ev) => setPerLitterRate(ev.target.value)}
                          readOnly={props.viewOnly}
                          className={errors.per_litter_rate ? 'is-invalid' : ''}
                        />
                        {errors.per_litter_rate && (
                          <ErrorMessage messages={errors.per_litter_rate} />
                        )}
                      </div>
                    </CCol>
                  </>
                )}

                <CCol md={4}>
                  <div className="form-group">
                    <label>Drivers Associated</label>
                    <>
                      <WidgetEmployeeMultiSelector
                        Employees={Drivers}
                        value={selectedDrivers}
                        onChange={(values) => setSelectedDrivers(values)}
                        isDisabled={props.viewOnly}
                      />
                    </>
                    {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Employees Travelled</label>
                    <>
                      <Select
                        isMulti
                        options={[{ value: '*', label: 'Select All' }, ...Employees]}
                        value={selectedEmployees}
                        onChange={handleMultiSelect}
                        isDisabled={props.viewOnly}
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
                    <label>Remarks</label>
                    <CFormTextarea
                      placeholder="Enter Remarks"
                      value={Remarks}
                      onChange={(ev) => setRemarks(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.remarks ? 'is-invalid' : ''}
                    />
                    {errors.remarks && <ErrorMessage messages={errors.remarks} />}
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
