import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CInputGroup,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetBranchSelector from './../../widgets/Selectors/WidgetBranchSelector'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import Loading from '../../helpers/commons/loader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetBranchMultiSelector from 'src/widgets/Multi-Selectors/WidgetBranchMultiSelector'

export default function Form(props) {
  const { branches } = props
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [attachments, setAttachments] = useState([])
  const [from_date, setFromDate] = useState('')
  const [to_date, setToDate] = useState('')
  const [errors, setErrors] = useState([])
  // const [branches, setBranches] = useState([])
  const [selectedBranches, setSelectedBranches] = useState([])
  
  const options = [
    { value: 'Full Day', label: 'Full Day' },
    { value: 'Half Day', label: 'Half Day' },
  ]


  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('name', name)
    formdata.append('type', type)
    formdata.append('from_date', from_date)
    formdata.append('to_date', to_date)
    formdata.append('branches',JSON.stringify(selectedBranches))
    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'holidays' + (props.editId > 0 ? '-update/' + props.editId : ''),
      formdata,
      'put',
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
        'holidays/' + props.editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
          setType(response.data.type)
          setAttachments(response.data.attachment)
          setFromDate(response.data.from_date)
          setToDate(response.data.to_date)
          setSelectedBranches(JSON.parse(response.data.branches))
          // Base.dropdownData('branches', { company_id: response.data.company_id }, [setBranches], 1)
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
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {props.editId ? 'Edit' : 'Add New'} holiday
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
                  <div className="form-group">
                    <label>Name</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={name}
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Type</label>
                    <WidgetSelector
                      options={options}
                      placeHolder={'Please Select'}
                      selectedValue={type}
                      onChange={(values) => setType(values.value)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.type && <ErrorMessage messages={errors.type} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>From</label>
                    <WidgetDatePicker
                      value={from_date}
                      setDate={setFromDate}
                      placeholder="Select From Date"
                      className={errors.from_date ? 'is-invalid' : ''}
                    />
                    {errors.from_date && <ErrorMessage messages={errors.from_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>To</label>
                    <WidgetDatePicker
                      value={to_date}
                      setDate={setToDate}
                      placeholder="Select To Date"
                      className={errors.to_date ? 'is-invalid' : ''}
                    />
                    {errors.to_date && <ErrorMessage messages={errors.to_date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                <div className="form-group">
                  <label>Branches</label>
                  <>
                    <WidgetBranchMultiSelector
                      Branches={branches}
                      value={selectedBranches}
                      onChange={(values) => setSelectedBranches(values)}
                      isDisabled={props.viewOnly}
                    />
                  </>
                  {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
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
                      viewOnly={props.viewOnly}
                    />
                    {errors.attachments && <ErrorMessage messages={errors.attachments} />}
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
