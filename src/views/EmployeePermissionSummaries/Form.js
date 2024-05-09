import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import Loading from 'src/helpers/commons/loader'
import WidgetUserSelector from 'src/widgets/Selectors/WidgetUserSelector'
import Select from 'react-select'

export default function Form(props) {
  const { users, reloadUsers, viewOnly, editId, employee_id } = props

  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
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

  const [errors, setErrors] = useState([])

  const save = () => {
    // setIsDisabled(true)
    wtApiCall(
      'employee_permission_summaries' + (editId > 0 ? '/' + editId : ''),
      {
        performance_evaluation_id: JSON.stringify(PerformanceEvaluationId),
        recommend_performance_evaluation_id: JSON.stringify(RecommendPerformanceEvaluationId),
        approve_performance_evaluation_id: JSON.stringify(ApprovePerformanceEvaluationId),
        employee_leave_id: JSON.stringify(EmployeeLeaveId),
        approve_employee_leave_id: JSON.stringify(ApproveEmployeeLeaveId),
        counter_approve_leave_id: JSON.stringify(CounterApproveLeaveId),
        employee_id: employee_id,
      },
      editId > 0 ? 'put' : 'post',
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
    if (editId !== 0) {
      wtApiCall(
        'employee_permission_summaries/' + editId,
        {},
        'get',
        (response) => {
          setPerformanceEvaluationId(response.data.performance_evaluation_id)
          setPerformanceEvaluationName(response.data.performance_evaluation_name)
          setRecommendPerformanceEvaluationId(response.data.recommend_performance_evaluation_id)
          setRecommendPerformanceEvaluationName(response.data.recommend_performance_evaluation_name)
          setApprovePerformanceEvaluationId(response.data.approve_performance_evaluation_id)
          setApprovePerformanceEvaluationName(response.data.approve_performance_evaluation_name)
          setEmployeeLeaveId(response.data.employee_leave_id)
          setEmployeeLeaveName(response.data.employee_leave_name)
          setApproveEmployeeLeaveId(response.data.approve_employee_leave_id)
          setApproveEmployeeLeaveName(response.data.approve_employee_leave_name)
          setCounterApproveLeaveId(response.data.counter_approve_leave_id)
          setCounterApproveLeaveName(response.data.counter_approve_leave_name)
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

  const changeValues = (key, options) => {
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
    if (key === 'counter_approve_leave_id') {
      if (options.length) {
        setCounterApproveLeaveId(options)
      } else {
        setCounterApproveLeaveId([])
      }
    }
    if (key === 'approve_employee_leave_id') {
      if (options.length) {
        setApproveEmployeeLeaveId(options)
      } else {
        setApproveEmployeeLeaveId([])
      }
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
              {editId ? 'Edit' : 'Add New'} Employee Permission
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
                  <div style={{ marginBottom: '20px' }}>
                    <label>Performance Evaluation</label>
                    <>
                      <Select
                        isMulti
                        options={users}
                        value={PerformanceEvaluationId}
                        onChange={(values) => changeValues('performance_evaluation_id', values)}
                        isDisabled={props.viewOnly}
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
                        options={users}
                        value={RecommendPerformanceEvaluationId}
                        onChange={(values) =>
                          changeValues('recommend_performance_evaluation_id', values)
                        }
                        isDisabled={props.viewOnly}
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
                        options={users}
                        value={ApprovePerformanceEvaluationId}
                        onChange={(values) =>
                          changeValues('approve_performance_evaluation_id', values)
                        }
                        isDisabled={props.viewOnly}
                      />
                    </>
                    {errors.approve_performance_evaluation_id && (
                      <ErrorMessage messages={errors.approve_performance_evaluation_id} />
                    )}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Add Employee Leave</label>
                    <>
                      <Select
                        isMulti
                        options={users}
                        value={EmployeeLeaveId}
                        onChange={(values) => changeValues('employee_leave_id', values)}
                        isDisabled={props.viewOnly}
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
                        options={users}
                        value={ApproveEmployeeLeaveId}
                        onChange={(values) => changeValues('approve_employee_leave_id', values)}
                        isDisabled={props.viewOnly}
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
                        options={users}
                        value={CounterApproveLeaveId}
                        onChange={(values) => changeValues('counter_approve_leave_id', values)}
                        isDisabled={props.viewOnly}
                      />
                    </>
                    {errors.counter_approve_leave_id && (
                      <ErrorMessage messages={errors.counter_approve_leave_id} />
                    )}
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
