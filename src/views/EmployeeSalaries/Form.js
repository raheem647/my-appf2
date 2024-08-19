import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CForm,
  CFormInput,
  CFormTextarea,
  CRow,
  CInputGroup,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import CIcon from '@coreui/icons-react'
import { cilPlus, cilTrash } from '@coreui/icons'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetAllowanceTypeSelector from 'src/widgets/Selectors/WidgetAllowanceTypeSelector'
import WidgetSalaryDeductionSelector from 'src/widgets/Selectors/WidgetSalaryDeductionSelector'
import BaseListing from 'src/BaseListings'
import {
  ALLOWANCE_TYPE_APPLY_THROUGH_AMOUNT,
  ALLOWANCE_TYPE_APPLY_THROUGH_PERCENTAGE,
} from '../AllowanceTypes/AllowanceTypes'
import {
  SALARY_DEDUCTION_TYPE_APPLY_THROUGH_AMOUNT,
  SALARY_DEDUCTION_TYPE_APPLY_THROUGH_PERCENTAGE,
} from '../SalaryDeductionType/SalaryDeductionType'
export default function Form(props) {
  const Base = new BaseListing('employee_salaries')
  const [isLoading, setIsLoading] = useState(true)
  const [isDisabled, setIsDisabled] = useState(false)

  const [basicSalaryAmount, setBasicSalaryAmount] = useState(0)
  const [startDate, setStartDate] = useState('')

  const [allowanceTypes, setAllowanceTypes] = useState([])
  const [salaryDeductionType, setSalaryDeductionType] = useState([])

  const [employeeAllowanceDetail, setEmployeeAllowanceDetail] = useState([])

  const [employeeDeductionDetail, setEmployeeDeductionDetail] = useState([])

  const [reason, setReason] = useState('')
  const [errors, setErrors] = useState([])

  const HandleAddClickAllowance = () => {
    let record = [...employeeAllowanceDetail]
    const newRow = {
      allowance_type_id: null,
      amount: 0,
      start_date: null,
      end_date: null,
      // remarks: null,
      // bank_entry: 0,
      allowance_type: { apply_through: null },
      rate: 0,
      allowance_type: { name: '' },
    }
    if (record.length > 0) {
      setEmployeeAllowanceDetail([...employeeAllowanceDetail, newRow])
    } else {
      setEmployeeAllowanceDetail([...employeeAllowanceDetail, newRow])
    }
  }

  const HandleAddClickDeduction = () => {
    let record = [...employeeDeductionDetail]
    const newRow = {
      deduction_type_id: null,
      amount: 0,
      start_date: null,
      end_date: null,
      // remarks: null,
      // bank_entry: 0,
      deduction_type: { apply_through: null },
      rate: 0,
      deduction_type: { name: '' },
    }
    if (record.length > 0) {
      setEmployeeDeductionDetail([...employeeDeductionDetail, newRow])
    } else {
      setEmployeeDeductionDetail([...employeeDeductionDetail, newRow])
    }
  }

  const HandleRemoveAllowance = (index) => {
    const list = [...employeeAllowanceDetail]

    list.splice(index, 1)
    setEmployeeAllowanceDetail(list)
  }

  const HandleRemoveDeduction = (index) => {
    const list = [...employeeDeductionDetail]

    list.splice(index, 1)
    setEmployeeDeductionDetail(list)
  }

  const changeAllowanceValues = (key, val, i) => {
    const record = [...employeeAllowanceDetail]
    if (key === 'amount') {
      record[i].amount = val
    }

    if (key === 'type') {
      record[i].allowance_type_id = val.value
      record[i].allowance_type.name = val.label
      record[i]['allowance_type'].apply_through = val.apply_through
    }
    if (key === 'start_date') {
      record[i].start_date = val
    }
    if (key === 'end_date') {
      record[i].end_date = val
    }
    if (key === 'rate') {
      record[i].rate = val
    }
    // if (key === 'remarks') {
    //   record.remarks = val.value
    // }
    setEmployeeAllowanceDetail(record)
  }

  const changeDeductionValues = (key, val, i) => {
    const record = [...employeeDeductionDetail]
    if (key === 'amount') {
      record[i].amount = val
    }

    if (key === 'type') {
      record[i].deduction_type_id = val.value
      record[i].deduction_type.name = val.label
      record[i]['deduction_type'].apply_through = val.apply_through
    }
    if (key === 'start_date') {
      record[i].start_date = val
    }
    if (key === 'end_date') {
      record[i].end_date = val
    }
    if (key === 'rate') {
      record[i].rate = val
    }
    // if (key === 'remarks') {
    //   record.remarks = val.value
    // }

    setEmployeeDeductionDetail(record)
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
          const responseData = response.data
          console.log(responseData)
          // Set basic salary, start date, allowances, and deductions
          setBasicSalaryAmount(responseData.basic_salary)
          setStartDate(responseData.start_date)
          setEmployeeAllowanceDetail(responseData.allowances || [])
          setEmployeeDeductionDetail(responseData.deductions || [])
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  const save = () => {
    setIsDisabled(true)

    // const data =

    // API call for employee salaries
    wtApiCall(
      'employee_salaries' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        employee_id: props.employee_id,
        basic_salary: basicSalaryAmount,
        start_date: startDate,
        remarks: reason,
        allowance_details: employeeAllowanceDetail,
        deduction_details: employeeDeductionDetail,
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

  useEffect(() => {
    Base.dropdownData('allowance_types', {}, [setAllowanceTypes], 1)
    Base.dropdownData('salary_deduction_type', {}, [setSalaryDeductionType], 1)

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
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <h4>Salary</h4>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Amount</label>
                    <CFormInput
                      type="number"
                      value={basicSalaryAmount}
                      onChange={(ev) => setBasicSalaryAmount(ev.target.value)}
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
                {props.editId > 0 && (
                  <CCol md={3}>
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

              <hr />

              <h4>Allowance</h4>
              <CRow>
                <CCol>
                  <CButton
                    color="success"
                    className="text-white btn-sm"
                    style={{ float: 'right' }}
                    onClick={HandleAddClickAllowance}
                  >
                    {' '}
                    <CIcon icon={cilPlus} />
                    Add More
                  </CButton>
                </CCol>
                <br />
                <br />
              </CRow>
              {isLoading ? (
                <p>Loading...</p>
              ) : (
                <>
                  {employeeAllowanceDetail.length > 0 && (
                    <>
                      {employeeAllowanceDetail.map((val, i) => (
                        <CRow key={i}>
                          <CCol md={3}>
                            <CInputGroup>
                              <label>Allowance Type</label>
                              <WidgetAllowanceTypeSelector
                                displayValue={val.allowance_type.name}
                                value={val.allowance_type_id}
                                onChange={(values) => changeAllowanceValues('type', values, i)}
                                allowanceTypes={allowanceTypes}
                                readOnly={props.viewOnly}
                                className={errors.allowance_details ? 'is-invalid' : ''}
                                reloadDropdownData={()=>Base.dropdownData('allowance_types',{},[setAllowanceTypes],1)}
                              />
                              {errors[`allowance_details.${i}.type`] && (
                                <ErrorMessage messages={errors[`allowance_details.${i}.type`]} />
                              )}
                            </CInputGroup>
                          </CCol>
                          {val.allowance_type.apply_through ===
                            ALLOWANCE_TYPE_APPLY_THROUGH_AMOUNT && (
                            <CCol md={2}>
                              <div className="form-group">
                                <label>Amount</label>
                                <CFormInput
                                  type="number"
                                  value={val.amount}
                                  onChange={(ev) =>
                                    changeAllowanceValues('amount', ev.target.value, i)
                                  }
                                  readOnly={props.viewOnly}
                                  className={errors.allowance_details ? 'is-invalid' : ''}
                                />
                                {errors[`allowance_details.${i}.amount`] && (
                                  <ErrorMessage
                                    messages={errors[`allowance_details.${i}.amount`]}
                                  />
                                )}
                              </div>
                            </CCol>
                          )}
                          {val.allowance_type.apply_through ===
                            ALLOWANCE_TYPE_APPLY_THROUGH_PERCENTAGE && (
                            <CCol md={2}>
                              <div className="form-group">
                                <label>Rate</label>
                                <CFormInput
                                  type="number"
                                  value={val.rate}
                                  onChange={(ev) =>
                                    changeAllowanceValues('rate', ev.target.value, i)
                                  }
                                  readOnly={props.viewOnly}
                                  className={errors.allowance_details ? 'is-invalid' : ''}
                                />
                                {errors[`allowance_details.${i}.rate`] && (
                                  <ErrorMessage messages={errors[`allowance_details.${i}.rate`]} />
                                )}
                              </div>
                            </CCol>
                          )}
                          <CCol md={3}>
                            <div className="form-group">
                              <label>Start Date</label>
                              <WidgetDatePicker
                                value={val.start_date}
                                setDate={(date) => changeAllowanceValues('start_date', date, i)}
                                placeholder="Select Start Date"
                                className={errors.allowance_details ? 'is-invalid' : ''}
                              />
                              {errors[`allowance_details.${i}.start_date`] && (
                                <ErrorMessage
                                  messages={errors[`allowance_details.${i}.start_date`]}
                                />
                              )}
                            </div>
                          </CCol>
                          <CCol md={3}>
                            <div className="form-group">
                              <label>End Date</label>
                              <WidgetDatePicker
                                value={val.end_date}
                                setDate={(date) => changeAllowanceValues('end_date', date, i)}
                                placeholder="Select End Date"
                                className={errors.allowance_details ? 'is-invalid' : ''}
                              />
                              {errors[`allowance_details.${i}.end_date`] && (
                                <ErrorMessage
                                  messages={errors[`allowance_details.${i}.end_date`]}
                                />
                              )}
                            </div>
                          </CCol>

                          <CCol md={1}>
                            <div className="form-group mt-4 pt-2">
                              <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => HandleRemoveAllowance(i)}
                              >
                                <CIcon icon={cilTrash} />
                              </CButton>
                            </div>
                          </CCol>
                        </CRow>
                      ))}
                    </>
                  )}
                </>
              )}
              <br />
              <hr />

              <h4>Deduction</h4>
              <CRow>
                <CCol>
                  <CButton
                    color="success"
                    className="text-white btn-sm"
                    style={{ float: 'right' }}
                    onClick={HandleAddClickDeduction}
                  >
                    {' '}
                    <CIcon icon={cilPlus} />
                    Add More
                  </CButton>
                </CCol>
                <br />
                <br />
              </CRow>
              {isLoading ? (
                <p>Loading...</p>
              ) : (
                <>
                  {employeeDeductionDetail.length > 0 && (
                    <>
                      {employeeDeductionDetail.map((val, i) => (
                        <CRow key={i}>
                          <CCol md={3}>
                            <CInputGroup>
                              <label>Deduction Type</label>
                              <WidgetSalaryDeductionSelector
                                displayValue={val.deduction_type.name}
                                value={val.deduction_type_id}
                                SalaryDeductionType={salaryDeductionType}
                                onChange={(values) => changeDeductionValues('type', values, i)}
                                readOnly={props.viewOnly}
                                reloadDropdownData={()=>Base.dropdownData('salary_deduction_types',{},[setAllowanceTypes],1)}
                              />
                              {errors[`deduction_details.${i}.type`] && (
                                <ErrorMessage messages={errors[`deduction_details.${i}.type`]} />
                              )}
                            </CInputGroup>
                          </CCol>
                          {val.deduction_type.apply_through ===
                            SALARY_DEDUCTION_TYPE_APPLY_THROUGH_AMOUNT && (
                            <CCol md={2}>
                              <div className="form-group">
                                <label>Amount</label>
                                <CFormInput
                                  type="number"
                                  value={val.amount}
                                  onChange={(ev) =>
                                    changeDeductionValues('amount', ev.target.value, i)
                                  }
                                  readOnly={props.viewOnly}
                                  className={errors.amount ? 'is-invalid' : ''}
                                />
                                {errors[`deduction_details.${i}.amount`] && (
                                  <ErrorMessage
                                    messages={errors[`deduction_details.${i}.amount`]}
                                  />
                                )}
                              </div>
                            </CCol>
                          )}
                          {val.deduction_type.apply_through ===
                            SALARY_DEDUCTION_TYPE_APPLY_THROUGH_PERCENTAGE && (
                            <CCol md={2}>
                              <div className="form-group">
                                <label>Rate</label>
                                <CFormInput
                                  type="number"
                                  value={val.rate}
                                  onChange={(ev) =>
                                    changeDeductionValues('rate', ev.target.value, i)
                                  }
                                  readOnly={props.viewOnly}
                                  className={errors.rate ? 'is-invalid' : ''}
                                />
                                {errors[`deduction_details.${i}.rate`] && (
                                  <ErrorMessage messages={errors[`deduction_details.${i}.rate`]} />
                                )}
                              </div>
                            </CCol>
                          )}
                          <CCol md={3}>
                            <div className="form-group">
                              <label>Start Date</label>
                              <WidgetDatePicker
                                value={val.start_date}
                                setDate={(date) => changeDeductionValues('start_date', date, i)}
                                placeholder="Select Start Date"
                                className={errors.deduction_details ? 'is-invalid' : ''}
                              />
                              {errors[`deduction_details.${i}.start_date`] && (
                                <ErrorMessage
                                  messages={errors[`deduction_details.${i}.start_date`]}
                                />
                              )}
                            </div>
                          </CCol>
                          <CCol md={3}>
                            <div className="form-group">
                              <label>End Date</label>
                              <WidgetDatePicker
                                value={val.end_date}
                                setDate={(date) => changeDeductionValues('end_date', date, i)}
                                placeholder="Select End Date"
                                className={errors.deduction_details ? 'is-invalid' : ''}
                              />
                              {errors[`deduction_details.${i}.end_date`] && (
                                <ErrorMessage
                                  messages={errors[`deduction_details.${i}.end_date`]}
                                />
                              )}
                            </div>
                          </CCol>

                          <CCol md={1}>
                            <div className="form-group mt-4">
                              <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => HandleRemoveDeduction(i)}
                              >
                                <CIcon icon={cilTrash} />
                              </CButton>
                            </div>
                          </CCol>
                        </CRow>
                      ))}

                      {/* {props.editId > 0 && (
                            <CCol md={2}>
                              <label>Reason</label>
                              <CFormTextarea
                                value={employeeDeductionDetail.remarks}
                                onChange={(ev) => changeDeductionValues('remarks', ev.target.value)}
                                readOnly={props.viewOnly}
                                className={errors.remarks ? 'is-invalid' : ''}
                              />
                              {errors.remarks && <ErrorMessage messages={errors.remarks} />}
                            </CCol>
                          )} */}
                    </>
                  )}
                </>
              )}
              <br />
              {!props.viewOnly &&
                (props.editId > 0 ? (
                  <CButton
                    type="submit"
                    onClick={() => save()}
                    color="primary"
                    disabled={isDisabled}
                  >
                    Update
                  </CButton>
                ) : (
                  <CButton
                    type="submit"
                    onClick={() => save()}
                    color="primary"
                    disabled={isDisabled}
                  >
                    Submit
                  </CButton>
                ))}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
