import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import BaseListing from 'src/BaseListings'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { JobTypeOptions } from 'src/helpers/commons/dropdownOptions'
import WidgetMediaUploader from 'src/widgets/Uploaders/WidgetMediaUploader'
import { useLocation, useNavigate } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilWarning } from '@coreui/icons'
import Select from 'react-select'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetShiftSelector from 'src/widgets/Selectors/WidgetShiftSelector'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'

export default function EmployeeActivations() {
  const Base = new BaseListing()
  const { state } = useLocation()
  const navigate = useNavigate()
  const [EmployeeName, setEmployeeName] = useState(state ? state.full_name : '')
  const [DateOfJoining, setDateOfJoining] = useState(state ? state.date_of_joining : '')
  const [JobType, setJobType] = useState('')
  const [attachments, setAttachments] = useState([])
  const [errors, setErrors] = useState([])
  const [isDisabled, setIsDisabled] = useState(false)
  const [PerformanceEvaluationId, setPerformanceEvaluationId] = useState([])
  const [PerformanceEvaluationName, setPerformanceEvaluationName] = useState('')
  const [RecommendPerformanceEvaluationId, setRecommendPerformanceEvaluationId] = useState([])
  const [RecommendPerformanceEvaluationName, setRecommendPerformanceEvaluationName] = useState('')
  const [ApprovePerformanceEvaluationId, setApprovePerformanceEvaluationId] = useState([])
  const [ApprovePerformanceEvaluationName, setApprovePerformanceEvaluationName] = useState('')
  const [EmployeeLeaveId, setEmployeeLeaveId] = useState([])
  const [EmployeeLeaveName, setEmployeeLeaveName] = useState('')
  const [ApproveEmployeeLeaveId, setApproveEmployeeLeaveId] = useState([])
  const [ApproveEmployeeLeaveName, setApproveEmployeeLeaveName] = useState('')
  const [CounterApproveLeaveId, setCounterApproveLeaveId] = useState([])
  const [CounterApproveLeaveName, setCounterApproveLeaveName] = useState('')
  const [Users, setUsers] = useState([])
  const [ExpiryDate, setExpiryDate] = useState('')
  const [shifts, setShifts] = useState([])
  const [shift_id, setShiftId] = useState(0)
  const [shift_name, setShiftName] = useState('')

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()

    formdata.append('job_type', JobType)
    formdata.append('performance_evaluation_id', JSON.stringify(PerformanceEvaluationId))
    formdata.append(
      'recommend_performance_evaluation_id',
      JSON.stringify(RecommendPerformanceEvaluationId),
    )
    formdata.append(
      'approve_performance_evaluation_id',
      JSON.stringify(ApprovePerformanceEvaluationId),
    )
    formdata.append('employee_leave_id', JSON.stringify(EmployeeLeaveId))
    formdata.append('approve_employee_leave_id', JSON.stringify(ApproveEmployeeLeaveId))
    formdata.append('counter_approve_leave_id', JSON.stringify(CounterApproveLeaveId))
    formdata.append('expiry_date', ExpiryDate)
    formdata.append('shift_id', shift_id)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      `employee_activations/${state.id}`,
      formdata,
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
        console.log(error)
      },
    )
  }

  const onClose = () => {
    navigate({ pathname: '/employee-profile', search: `?id=${state.id}` })
  }

  const onChange = (e) => {
    setAttachments(e)
  }
  const changeValues = (key, options, val) => {
    if (key === 'performance_evaluation_id') {
      if (options.length) {
        setPerformanceEvaluationId(options)
      } else {
        setPerformanceEvaluationId([])
      }
    }
    if (key === 'recommend_performance_evaluation_id') {
      if (options.length) {
        setRecommendPerformanceEvaluationId(options)
      } else {
        setRecommendPerformanceEvaluationId([])
      }
    }
    if (key === 'approve_performance_evaluation_id') {
      if (options.length) {
        setApprovePerformanceEvaluationId(options)
      } else {
        setApprovePerformanceEvaluationId([])
      }
    }
    if (key === 'employee_leave_id') {
      if (options.length) {
        setEmployeeLeaveId(options)
      } else {
        setEmployeeLeaveId([])
      }
    }
    if (key === 'approve_employee_leave_id') {
      if (options.length) {
        setApproveEmployeeLeaveId(options)
      } else {
        setApproveEmployeeLeaveId([])
      }
    }
    if (key === 'counter_approve_leave_id') {
      if (options.length) {
        setCounterApproveLeaveId(options)
      } else {
        setCounterApproveLeaveId([])
      }
    }

  }

  const changeShiftValues = (key, val) => {
    if (key === 'shift_id') {
      setShiftId(val.value)
      setShiftName(val.label)
    }
  }

  useEffect(() => {
    const company_id = wtGetFromLocalStorage("company_id");
    Base.dropdownData('users,shifts', { company_id:company_id }, [setUsers, setShifts], 1)
  }, [])
  return (
    <>
      <CRow>
        <CCol md={12}>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white"> Add Active Employee Details</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
                <i className="fa fa-arrow-left"></i> Back
              </CButton>
              <br />
              <br />

              {state.job_status !== 'Trainee' && state.job_status !== 'Inactive' ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
                    <CIcon icon={cilWarning} style={{ width: '3rem', height: '3rem' }} />
                  </div>
                  <div style={{ textAlign: 'center', fontWeight: 'bold', fontSize: '150%' }}>
                    Employee has already been Activated
                  </div>
                </>
              ) : (
                <CForm>
                  <CRow>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Employee Name</label>
                        <CFormInput
                          placeholder="Enter Employee Name"
                          value={EmployeeName}
                          onChange={(ev) => setEmployeeName(ev.target.value)}
                          className={errors.employee_name ? 'is-invalid' : ''}
                          disabled
                        />
                        {errors.employee_name && <ErrorMessage messages={errors.employee_name} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Date of joining</label>
                        <CFormInput
                          type="date"
                          value={DateOfJoining}
                          onChange={(ev) => setDateOfJoining(ev.target.value)}
                          className={errors.date_of_joining ? 'is-invalid' : ''}
                          disabled
                        />
                        {errors.date_of_joining && (
                          <ErrorMessage messages={errors.date_of_joining} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Job Type</label>
                        <WidgetSelector
                          options={JobTypeOptions}
                          placeHolder={'Please Select'}
                          selectedValue={JobType}
                          onChange={(values) => setJobType(values.value)}
                        />
                        {errors.job_type && <ErrorMessage messages={errors.job_type} />}
                      </div>
                    </CCol>

                    {JobType !== 'Regular' && (
                      <CCol md={4}>
                        <div className="form-group">
                          <label>Confirmation Date</label>
                          <WidgetDatePicker
                            value={ExpiryDate}
                            setDate={setExpiryDate}
                            placeholder="Select Confirmation Date"
                            className={errors.expiry_date ? 'is-invalid' : ''}
                          />
                          {errors.expiry_date && <ErrorMessage messages={errors.expiry_date} />}
                        </div>
                      </CCol>
                    )}

                    {/* <CCol md={4}>
                      <div className="form-group">
                        <label>Performance Evaluation</label>
                        <>
                          <Select
                            isMulti
                            options={Users}
                            value={PerformanceEvaluationId}
                            onChange={(values) => changeValues('performance_evaluation_id', values)}
                            disabled
                          />
                        </>
                        {errors.performance_evaluation_id && (
                          <ErrorMessage messages={errors.performance_evaluation_id} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Recommend Performance Evaluation</label>
                        <>
                          <Select
                            isMulti
                            options={Users}
                            value={RecommendPerformanceEvaluationId}
                            onChange={(values) =>
                              changeValues('recommend_performance_evaluation_id', values)
                            }
                            disabled
                          />
                        </>
                        {errors.recommend_performance_evaluation_id && (
                          <ErrorMessage messages={errors.recommend_performance_evaluation_id} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Approve Performance Evaluation</label>
                        <>
                          <Select
                            isMulti
                            options={Users}
                            value={ApprovePerformanceEvaluationId}
                            onChange={(values) =>
                              changeValues('approve_performance_evaluation_id', values)
                            }
                            disabled
                          />
                        </>
                        {errors.approve_performance_evaluation_id && (
                          <ErrorMessage messages={errors.approve_performance_evaluation_id} />
                        )}
                      </div>
                    </CCol> */}
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Add Employee Leave</label>
                        <>
                          <Select
                            isMulti
                            options={Users}
                            value={EmployeeLeaveId}
                            onChange={(values) => changeValues('employee_leave_id', values)}
                            disabled
                          />
                        </>
                        {errors.employee_leave_id && (
                          <ErrorMessage messages={errors.employee_leave_id} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Approve Employee Leave</label>
                        <>
                          <Select
                            isMulti
                            options={Users}
                            value={ApproveEmployeeLeaveId}
                            onChange={(values) => changeValues('approve_employee_leave_id', values)}
                            disabled
                          />
                        </>
                        {errors.approve_employee_leave_id && (
                          <ErrorMessage messages={errors.approve_employee_leave_id} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Counter Approve Leave</label>
                        <>
                          <Select
                            isMulti
                            options={Users}
                            value={CounterApproveLeaveId}
                            onChange={(values) => changeValues('counter_approve_leave_id', values)}
                            disabled
                          />
                        </>
                        {errors.counter_approve_leave_id && (
                          <ErrorMessage messages={errors.counter_approve_leave_id} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Default Shift</label>
                        <WidgetShiftSelector
                          shifts={shifts}
                          displayValue={shift_name}
                          value={shift_id}
                          placeholder="Select Shift"
                          onChange={(values) => changeShiftValues('shift_id', values)}
                          reloadDropdownData={() => Base.dropdownData('shifts', {}, [setShifts], 1)}
                          disabled
                        />
                        {errors.shift_id && <ErrorMessage messages={errors.shift_id} />}
                      </div>
                    </CCol>
                    <CCol md={12}>
                      <div className="form-group">
                        <label>Offer Letter</label>
                        <WidgetMediaUploader
                          onChange={(e) => onChange(e)}
                          attachments={attachments}
                        />
                      </div>
                    </CCol>
                  </CRow>
                  <br />
                  <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                    Save
                  </CButton>
                </CForm>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
