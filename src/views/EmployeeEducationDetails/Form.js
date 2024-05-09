import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CForm,
  CFormInput,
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
import WidgetEmployeeDegreeSelector from 'src/widgets/Selectors/WidgetEmployeeDegreeSelector'
import BaseListing from 'src/BaseListings'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [school_university, setSchoolUniversity] = useState('')
  const [EmployeeDegrees, setEmployeeDegrees] = useState(props.employee_degrees)
  const [EmployeeDegreeId, setEmployeeDegreeId] = useState(0)
  const [EmployeeDegreeName, setEmployeeDegreeName] = useState('')
  const [major_specialization, setMajorSpecialization] = useState('')
  const [completion_year, setCompletionYear] = useState('')
  const [grade_cgpa, setGradeCgpa] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employee_education_details' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        school_university: school_university,
        employee_degree_id: EmployeeDegreeId,
        major_specialization: major_specialization,
        completion_year: completion_year,
        grade_cgpa: grade_cgpa,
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

  const changeValues = (key, val) => {
    if (key === 'employee_degree_id') {
      setEmployeeDegreeId(val.value)
      setEmployeeDegreeName(val.label)
    }
  }

  const getData = () => {
    if (props.editId !== 0) {
      wtApiCall(
        'employee_education_details/' + props.editId,
        {},
        'get',
        (response) => {
          setSchoolUniversity(response.data.school_university)
          setEmployeeDegreeId(response.data.employee_degree_id)
          setEmployeeDegreeName(response.data.employee_degree_name)
          setMajorSpecialization(response.data.major_specialization)
          setCompletionYear(response.data.completion_year)
          setGradeCgpa(response.data.grade_cgpa)
          setIsLoading(false)
        },
        (error) => {
          // console.log(error.message);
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
            <h4>{props.editId ? 'Edit' : 'Add New'} Employee Education Detail</h4>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>School/University</label>
                    <CFormInput
                      placeholder="Enter School/University"
                      value={school_university}
                      onChange={(ev) => setSchoolUniversity(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.school_university ? 'is-invalid' : ''}
                    />
                    {errors.school_university && (
                      <ErrorMessage messages={errors.school_university} />
                    )}
                  </div>
                </CCol>
                <CCol md={4}>
                  <CInputGroup style={{ marginBottom: '20px' }}>
                    <label>Degree</label>
                    <WidgetEmployeeDegreeSelector
                      employee_degrees={props.employee_degrees}
                      displayValue={EmployeeDegreeName}
                      value={EmployeeDegreeId}
                      placeholder="Select Degree"
                      onChange={(values) => changeValues('employee_degree_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('employee_degrees', {}, [setEmployeeDegrees], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.employee_degree_id && (
                      <ErrorMessage messages={errors.employee_degree_id} />
                    )}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Major Specialization</label>
                    <CFormInput
                      placeholder="Enter Major Specialization"
                      value={major_specialization}
                      onChange={(ev) => setMajorSpecialization(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.major_specialization ? 'is-invalid' : ''}
                    />
                    {errors.major_specialization && (
                      <ErrorMessage messages={errors.major_specialization} />
                    )}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Completion Year</label>
                    <CFormInput
                      placeholder="Enter Completion Year"
                      value={completion_year}
                      onChange={(ev) => setCompletionYear(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.completion_year ? 'is-invalid' : ''}
                    />
                    {errors.completion_year && <ErrorMessage messages={errors.completion_year} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Grade/Cgpa</label>
                    <CFormInput
                      placeholder="Enter Grade/Cgpa"
                      value={grade_cgpa}
                      onChange={(ev) => setGradeCgpa(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.grade_cgpa ? 'is-invalid' : ''}
                    />
                    {errors.grade_cgpa && <ErrorMessage messages={errors.grade_cgpa} />}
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
