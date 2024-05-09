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
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { LetterTypeOptions, YesNoOptions } from 'src/helpers/commons/dropdownOptions'
import WidgetMediaUploader from 'src/widgets/Uploaders/WidgetMediaUploader'
import BaseListing from 'src/BaseListings'

export default function Form(props) {
  const { onClose, editId, viewOnly, employee_id, employees } = props
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [Employees, setEmployees] = useState([])
  const [IssuedById, setIssuedById] = useState(0)
  const [IssuedByName, setIssuedByName] = useState('')
  const [IssueDate, setIssueDate] = useState('')
  const [LetterType, setLetterType] = useState('')
  const [Reason, setReason] = useState('')
  const [IsResponse, setIsResponse] = useState('')
  const [DueDate, setDueDate] = useState('')
  const [attachments, setAttachments] = useState([])
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('issue_date', IssueDate)
    formdata.append('letter_type', LetterType)
    formdata.append('reason', Reason)
    formdata.append('is_response', IsResponse)
    formdata.append('due_date', DueDate)
    formdata.append('issued_by_id', IssuedById)
    formdata.append('employee_id', employee_id)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'employee_letters' + (editId > 0 ? '-update/' + editId : ''),
      formdata,
      'put',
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

  const changeValues = (key, val) => {
    if (key === 'issued_by_id') {
      setIssuedById(val.value)
      setIssuedByName(val.label)
    }
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'employee_letters/' + editId,
        {},
        'get',
        (response) => {
          setIssuedById(response.data.issued_by_id)
          setIssuedByName(response.data.issued_by_name)
          setIssueDate(response.data.issue_date)
          setLetterType(response.data.letter_type)
          setReason(response.data.reason)
          setDueDate(response.data.due_date || '');
          setIsResponse(response.data.is_response)
          setAttachments(response.data.attachment)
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
            <h4>{editId ? 'Edit' : 'Add New'} Employee Letter</h4>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Issue Date</label>
                    <WidgetDatePicker
                      value={IssueDate}
                      setDate={setIssueDate}
                      placeholder="Select Issue Date"
                      className={errors.issue_date ? 'is-invalid' : ''}
                    />
                    {errors.issue_date && <ErrorMessage messages={errors.issue_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Letter Type</label>
                    <WidgetSelector
                      options={LetterTypeOptions}
                      placeHolder={'Please Select'}
                      selectedValue={LetterType}
                      onChange={(values) => setLetterType(values.value)}
                      viewOnly={viewOnly}
                    />
                    {errors.letter_type && <ErrorMessage messages={errors.letter_type} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Reason</label>
                    <CFormTextarea
                      placeholder="Enter Reason"
                      value={Reason}
                      onChange={(ev) => setReason(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.reason ? 'is-invalid' : ''}
                    />
                    {errors.reason && <ErrorMessage messages={errors.reason} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Issued By</label>
                    <WidgetEmployeeSelector
                      employees={employees}
                      displayValue={IssuedByName}
                      value={IssuedById}
                      placeholder="Select Employee"
                      onChange={(values) => changeValues('issued_by_id', values)}
                      viewOnly={viewOnly}
                      reloadDropdownData={() =>
                        Base.dropdownData('employees', {}, [setEmployees], true)
                      }
                    />
                    {errors.issued_by_id && <ErrorMessage messages={errors.issued_by_id} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Is Response Required?</label>
                    <WidgetSelector
                      options={YesNoOptions}
                      placeHolder={'Please Select'}
                      selectedValue={IsResponse}
                      onChange={(values) => setIsResponse(values.value)}
                      viewOnly={viewOnly}
                    />
                    {errors.is_response && <ErrorMessage messages={errors.is_response} />}
                  </div>
                </CCol>
                {IsResponse === 1 && (
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Due Date</label>
                      <WidgetDatePicker
                        value={DueDate}
                        setDate={setDueDate}
                        placeholder="Select Due Date"
                        className={errors.due_date ? 'is-invalid' : ''}
                      />
                      {errors.due_date && <ErrorMessage messages={errors.due_date} />}
                    </div>
                  </CCol>
                )}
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
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
