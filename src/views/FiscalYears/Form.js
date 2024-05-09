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
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import { StatusOptions } from 'src/helpers/commons/dropdownOptions'

export default function Form(props) {
  const { onClose, editId, viewOnly } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [Title, setTitle] = useState('')
  const [Status, setStatus] = useState(1)
  const [StatusName,setStatusName]=useState('Active')
  const [StartDate, setStartDate] = useState('')
  const [EndDate, setEndDate] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'fiscal_years' + (editId > 0 ? '/' + editId : ''),
      {
        title: Title,
        status: Status,
        start_date: StartDate,
        end_date: EndDate,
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
        'fiscal_years/' + editId,
        {},
        'get',
        (response) => {
          setTitle(response.data.title)
          setStatus(response.data.status)
          setStartDate(response.data.start_date)
          setEndDate(response.data.end_date)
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
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {editId ? 'Edit' : 'Add New'} Fiscal Year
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
                    <label>Title</label>
                    <CFormInput
                      placeholder="Enter Title"
                      value={Title}
                      onChange={(ev) => setTitle(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.title ? 'is-invalid' : ''}
                    />
                    {errors.title && <ErrorMessage messages={errors.title} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Start Date</label>
                    <WidgetDatePicker
                      value={StartDate}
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
                      value={EndDate}
                      setDate={setEndDate}
                      placeholder="Select End Date"
                      className={errors.end_date ? 'is-invalid' : ''}
                    />
                    {errors.end_date && <ErrorMessage messages={errors.end_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Status</label>
                    <WidgetSelector
                      options={StatusOptions}
                      placeHolder={'Active'}
                      selectedValue={Status}
                      // displayValue={StatusName}
                      onChange={(values) => setStatus(values.value)}
                      viewOnly={viewOnly || !editId}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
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
