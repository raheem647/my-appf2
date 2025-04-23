import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CForm,
  CFormInput,
  CRow,
  CFormTextarea,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import WidgetMediaUploader from './../../widgets/Uploaders/WidgetMediaUploader'
import { LoanTypeOptions, DeductionTypeOptions } from 'src/helpers/commons/dropdownOptions'


export default function Form(props) {
  
  const { onClose, editId, viewOnly, employee_id } = props
  const [isLoading, setIsLoading] = useState(true)
  const [errors, setErrors] = useState({})
  const [LoanType, setLoanType] = useState(null)
  const [DeductionType, setDeductionType] = useState(null)
  const [loanAmount, setLoanAmount] = useState('')
  // const [deductionAmount, setDeductionAmount] = useState('')
  const [deductionDate, setDeductionDate] = useState('')
  const [totalMonths, setTotalMonths] = useState('') 

  const [remarks, setRemarks] = useState('')
  const [isDisabled, setIsDisabled] = useState(false)
  const [attachments, setAttachments] = useState([])

 

  
 const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('deduction_type', DeductionType)
    formdata.append('loan_type', LoanType)
    formdata.append('loan_amount', loanAmount)
   
    // formdata.append('deduction_date', DeductionType === 1 ? totalMonths : deductionDate)

    if (DeductionType === 1) {
      // formdata.append('deduction_amount', deductionAmount)
      formdata.append('total_months', totalMonths)
    } else {
      formdata.append('deduction_date', deductionDate)
    }

    formdata.append('employee_id', employee_id)
    formdata.append('remarks', remarks)
    attachments.map((item) => formdata.append('attachments[]', item))

    wtApiCall(
      'employee_loan_details' + (props.editId > 0 ? '-update/' + props.editId : ''),
      formdata,
      'put',
      // editId > 0 ? 'PUT' : 'POST',
      (response) => {
        console.log("Success Response:", response)
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        console.log("Error response:", error); // Debug log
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
        'employee_loan_details/' + editId,
        {},
        'get',
        (response) => {
          const data = response.data
          setLoanType(data.loan_type); 
          setLoanAmount(data.loan_amount)
          setDeductionType(data.deduction_type) ;
          // setDeductionAmount(data.deduction_amount)
          setAttachments(response.data.attachment)  
    
          if (data.deduction_type === 1) {
            setTotalMonths(data.total_months)
            setDeductionDate('') 
          } else {
              setDeductionDate(data.deduction_date ? data.deduction_date.split('T')[0] : '')
            setTotalMonths('')
          }
          
          setRemarks(data.remarks)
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


  const onChange = (e) => {
    setAttachments(e)
  }

  const handleTotalMonthsChange = (e) => {
    setTotalMonths(e.target.value)
  }

  const handleDeductionDateChange = (e) => {
    setDeductionDate(e.target.value)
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
            <h4>{editId ? 'Edit' : 'Add New'} Employee Loan Detail</h4>
            
            <CButton className="btn-sm" color="warning" onClick={onClose}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Loan Type:</label>
                    <WidgetSelector
                      options={LoanTypeOptions}
                      placeHolder={'Please Select'}
                      selectedValue={LoanType}
                      onChange={(values) => setLoanType(values.value)}
                      readOnly={viewOnly}
                    />
                    {errors.loan_type && <ErrorMessage messages={errors.loan_type} />}
                  </div>
                </CCol>

                <CCol md={4}>
                  <div className="form-group">
                    <label>Loan Amount</label>
                    <CFormInput
                      placeholder="Loan Amount"
                      type="number"
                      value={loanAmount}
                      onChange={(ev) => setLoanAmount(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.loanAmount ? 'is-invalid' : ''}
                    />
                    {errors.loan_amount && <ErrorMessage messages={errors.loan_amount} />}
                  </div>
                </CCol>

                <CCol md={4}>
                  <div className="form-group">
                    <label>Deduction Type</label>
                    <WidgetSelector
                      options={DeductionTypeOptions}
                      placeHolder={'Please Select'}
                      selectedValue={DeductionType}
                      onChange={(values) => setDeductionType(values.value)}
                      readOnly={viewOnly}
                    />
                    {errors.deduction_type && <ErrorMessage messages={errors.deduction_type} />}
                  </div>
                </CCol>
              </CRow>

              <br />
              <CRow>
                {/* {DeductionType === 1 && (
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Deduction Amount</label>
                      <CFormInput
                        type="number"
                        placeholder="Deduction Amount"
                        value={deductionAmount}
                        readOnly={viewOnly}
                        onChange={(e) => {
                          const value = e.target.value
                          setDeductionAmount(value)

                          if (Number(value) > Number(loanAmount)) {
                            setErrors((prev) => ({
                              ...prev,
                              deduction_amount: ['Deduction amount cannot exceed loan amount.'],
                            }))
                          } else {
                            setErrors((prev) => {
                              const newErrors = { ...prev }
                              delete newErrors.deduction_amount
                              return newErrors
                            })
                          }
                        }}
                        className={errors.deduction_amount ? 'is-invalid' : ''}
                      />
                      {errors.deduction_amount && <ErrorMessage messages={errors.deduction_amount} />}
                    </div>
                  </CCol>
                )} */}

                <CCol md={4}>
                  {DeductionType === 1 ? (
                    <>
                      <label>Number of Months</label>
                      <div className="form-group">
                        <CFormInput
                          type="number"
                          value={totalMonths}
                          readOnly={viewOnly}
                          onChange={handleTotalMonthsChange}
                          min={1}
                          className={errors.total_months ? 'is-invalid' : ''}
                        />
                        {errors.total_months && <ErrorMessage messages={errors.total_months} />}
                      </div>
                    </>
                  ) : (
                    <>
                      <label>Deduction Date</label>
                      <div className="form-group">
                        <CFormInput
                          type="date"
                          value={deductionDate}
                          onChange={handleDeductionDateChange}
                          readOnly={viewOnly}
                          className={errors.deduction_date ? 'is-invalid' : ''}
                        />
                        {errors.deduction_date && <ErrorMessage messages={errors.deduction_date} />}
                      </div>
                    </>
                  )}
                </CCol>

                <CCol md={4}>
                  <div className="form-group">
                    <label>Remarks</label>
                    <CFormTextarea
                      placeholder="Enter remarks"
                      value={remarks}
                      onChange={(ev) => setRemarks(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.remarks ? 'is-invalid' : ''}
                    />
                    {errors.remarks && <ErrorMessage messages={errors.remarks} />}
                  </div>
                </CCol>
              </CRow>

              <CRow>
                <CCol md={12}>
                  <div className="form-group">
                    <label>Attachment</label>
                    <WidgetMediaUploader
                      onChange={(e) => onChange(e)}
                      attachments={attachments}
                      viewOnly={viewOnly}
                    />
                   {errors.attachments && <ErrorMessage messages={errors.attachments} />}
                  </div>
                </CCol>
              </CRow>

              <br />
              {!viewOnly && (
                <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                  Submit
                </CButton>
              )}
              {/* <CButton color="primary" onClick={save}  readOnly={viewOnly}>
                Submit
              </CButton> */}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
