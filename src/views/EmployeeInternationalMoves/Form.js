import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormTextarea,
  CRow,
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
import Select from 'react-select'
import { wtGetDateToday } from 'src/helpers/commons/moment'
import WidgetCountrySelector from 'src/widgets/Selectors/WidgetCountrySelector'
import WidgetEmployeeMultiSelector from 'src/widgets/Multi-Selectors/WidgetEmployeeMultiSelector'

export default function Form(props) {
  const Base = new BaseListing()
  const { Employees, countries, editId, viewOnly, onClose } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [CountryId, setCountryId] = useState(0)
  const [CountryName, setCountryName] = useState('')
  const [selectedEmployees, setSelectedEmployees] = useState([])
  const [FromDate, setFromDate] = useState(wtGetDateToday())
  const [ToDate, setToDate] = useState(wtGetDateToday())
  const [OtherEmployee, setOtherEmployee] = useState('')
  const [CountryOfVisit, setCountryOfVisit] = useState('')
  const [NatureOfDuty, setNatureOfDuty] = useState('')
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
      'employee_international_moves' + (editId > 0 ? '/' + editId : ''),
      {
        other_employee: OtherEmployee,
        country_id: CountryId,
        from_date: FromDate,
        to_date: ToDate,
        nature_of_duty: NatureOfDuty,
        employees: JSON.stringify(selectedEmployees),
      },
      editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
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
    if (editId !== 0) {
      wtApiCall(
        'employee_international_moves/' + editId,
        {},
        'get',
        (response) => {
          setSelectedEmployees(JSON.parse(response.data.employees))
          setOtherEmployee(response.data.other_employee)
          setCountryId(response.data.country_id)
          setCountryName(response.data.country_name)
          setFromDate(response.data.from_date)
          setToDate(response.data.to_date)
          setNatureOfDuty(response.data.nature_of_duty)
          // setCountryOfVisit(response.data.country_of_visit)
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
    if (key === 'country_id') {
      setCountryId(val.value)
      setCountryName(val.label)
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
              {editId ? 'Edit' : 'Add New'} Employee International Move
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Employees</label>
                    <>
                      <WidgetEmployeeMultiSelector
                        Employees={Employees}
                        value={selectedEmployees}
                        onChange={(values) => setSelectedEmployees(values)}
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
                      readOnly={viewOnly}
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
                    <label>Country Of Visit</label>
                    <WidgetCountrySelector
                      countries={countries}
                      reloadDropdownData={() => false}
                      value={CountryId}
                      displayValue={CountryName}
                      onChange={(value) => changeValues('country_id', value)}
                    />
                    {errors.CountryId && <ErrorMessage messages={errors.CountryId} />}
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
                      viewOnly={viewOnly}
                    />
                    {errors.nature_of_duty && <ErrorMessage messages={errors.nature_of_duty} />}
                  </div>
                </CCol>
              </CRow>
              <br />
              {!viewOnly && (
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
