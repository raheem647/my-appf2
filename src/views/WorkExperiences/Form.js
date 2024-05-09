import { CButton, CCard, CCardBody, CCol, CForm, CFormInput, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function Form(props) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [employer_name, setEmployerName] = useState('')
  const [last_job_title, setLastJobTitle] = useState('')
  const [employment_from, setEmploymentFrom] = useState('')
  const [employment_to, setEmploymentTo] = useState('')
  const [start_salary, setStartSalary] = useState('')
  const [last_salary, setLastSalary] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'work_experiences' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        employer_name: employer_name,
        last_job_title: last_job_title,
        employment_from: employment_from,
        employment_to: employment_to,
        start_salary: start_salary,
        last_salary: last_salary,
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
        'work_experiences/' + props.editId,
        {},
        'get',
        (response) => {
          setEmployerName(response.data.employer_name)
          setLastJobTitle(response.data.last_job_title)
          setEmploymentFrom(response.data.employment_from)
          setEmploymentTo(response.data.employment_to)
          setStartSalary(response.data.start_salary)
          setLastSalary(response.data.last_salary)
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
          <CCardBody>
            <h4>{props.editId ? 'Edit' : 'Add New'} Work Experience</h4>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Employer Name</label>
                    <CFormInput
                      placeholder="Enter Employer Name"
                      value={employer_name}
                      onChange={(ev) => setEmployerName(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.employer_name ? 'is-invalid' : ''}
                    />
                    {errors.employer_name && <ErrorMessage messages={errors.employer_name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Last Job Title</label>
                    <CFormInput
                      placeholder="Enter Last Job Title"
                      value={last_job_title}
                      onChange={(ev) => setLastJobTitle(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.last_job_title ? 'is-invalid' : ''}
                    />
                    {errors.last_job_title && <ErrorMessage messages={errors.last_job_title} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Employment From</label>
                    <WidgetDatePicker
                      value={employment_from}
                      setDate={setEmploymentFrom}
                      placeholder="Select Employement From"
                      className={errors.employment_from ? 'is-invalid' : ''}
                    />
                    {errors.employment_from && <ErrorMessage messages={errors.employment_from} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Employment To</label>
                    <WidgetDatePicker
                      value={employment_to}
                      setDate={setEmploymentTo}
                      placeholder="Select Employement To"
                      className={errors.employment_to ? 'is-invalid' : ''}
                    />
                    {errors.employment_to && <ErrorMessage messages={errors.employment_to} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Start Salary</label>
                    <CFormInput
                      placeholder="Enter Start Salary"
                      value={start_salary}
                      onChange={(ev) => setStartSalary(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.start_salary ? 'is-invalid' : ''}
                    />
                    {errors.start_salary && <ErrorMessage messages={errors.start_salary} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Last Salary</label>
                    <CFormInput
                      placeholder="Enter Last Salary"
                      value={last_salary}
                      onChange={(ev) => setLastSalary(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.last_salary ? 'is-invalid' : ''}
                    />
                    {errors.last_salary && <ErrorMessage messages={errors.last_salary} />}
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
