import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CForm,
  CFormInput,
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

export default function Form(props) {
  const [isLoading, setIsLoading] = useState(true)
  const [isDisabled, setIsDisabled] = useState(false)
  const [basicSalary, setBasicSalary] = useState(0)
  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')
  const [reason, setReason] = useState('')
  const [allowanceTypes, setAllowanceTypes] = useState([])
  const [errors, setErrors] = useState([])

  const getAllowanceTypes = (allowances = []) => {
    let allowanceTypeData = []
    wtApiCall(
      'employee_salaries/create',
      {},
      'get',
      (response) => {
        allowanceTypeData = [...response.data]
        if (allowances.length !== 0) {
          for (let i = 0; i < allowanceTypeData.length; i++) {
            for (let j = 0; j < allowances.length; j++) {
              if (allowanceTypeData[i].id === allowances[j].allowance_type_id) {
                allowanceTypeData[i].amount = allowances[j].amount
              }
            }
          }
        }
        setAllowanceTypes(allowanceTypeData)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const handleAllowanceTypeChane = (key, index, event) => {
    let data = [...allowanceTypes]
    data[index].amount = event.target.value
    setAllowanceTypes(data)
  }

  const getData = () => {
    if (props.editId !== 0) {
      wtApiCall(
        'employee_salaries/' + props.editId,
        {
          employee_id: props.employee_id,
        },
        'get',
        (response) => {
          setBasicSalary(response.data.basic_salary)
          setStartDate(response.data.start_date)
          getAllowanceTypes(response.data.allowances)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    } else {
      getAllowanceTypes()
    }
  }

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employee_salaries' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        employee_id: props.employee_id,
        basic_salary: basicSalary,
        start_date: startDate,
        end_date: endDate,
        allowance_types: allowanceTypes,
        remarks: reason,
      },
      props.editId > 0 ? 'put' : 'post',
      (response) => {
        lzNotifySuccessMessage(response.data)
        setIsDisabled(false)
        props.onClose()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setIsDisabled(false)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  useEffect(() => {
    getData()
  }, [])

  if (isLoading) {
    return Loading
  }
  return (
    <CRow>
      <CCol>
        <CCard className="card-dark">
          <CCardBody>
            <h4>Add New Salary</h4>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Basic Salary</label>
                    <CFormInput
                      type="number"
                      value={basicSalary}
                      onChange={(ev) => setBasicSalary(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.basic_salary ? 'is-invalid' : ''}
                    />
                    {errors.basic_salary && <ErrorMessage messages={errors.basic_salary} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Start Date</label>
                    <WidgetDatePicker
                      value={startDate}
                      setDate={setStartDate}
                      placeholder="Select Start Date"
                      className={errors.start_date ? 'is-invalid' : ''}
                    />
                    {errors.start_date && <ErrorMessage messages={errors.start_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>End Date</label>
                    <WidgetDatePicker
                      value={endDate}
                      setDate={setEndDate}
                      placeholder="Select End Date"
                      className={errors.end_date ? 'is-invalid' : ''}
                    />
                    {errors.end_date && <ErrorMessage messages={errors.end_date} />}
                  </div>
                </CCol>

                {allowanceTypes.length > 0 &&
                  allowanceTypes.map((allowanceType, index) => (
                    <>
                      <CCol md={4}>
                        <label>{allowanceType.name}</label>
                        <CFormInput
                          type="number"
                          name={allowanceType.name.replace(' ', '_').toLowerCase()}
                          value={allowanceType.amount}
                          onChange={(ev) => handleAllowanceTypeChane(allowanceType.id, index, ev)}
                          readOnly={props.viewOnly}
                          className={errors.allowance_types ? 'is-invalid' : ''}
                        />
                        {errors.allowance_types && (
                          <ErrorMessage messages={errors.allowance_types} />
                        )}
                      </CCol>
                    </>
                  ))}

                {props.editId > 0 && (
                  <CCol md={4}>
                    <label>Reason</label>
                    <CFormTextarea
                      value={reason}
                      onChange={(ev) => setReason(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.remarks ? 'is-invalid' : ''}
                    />
                    {errors.remarks && <ErrorMessage messages={errors.remarks} />}
                  </CCol>
                )}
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
