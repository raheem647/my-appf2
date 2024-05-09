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
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import {
  IsMonthlyLeaveApplicableOptions,
  IsOfficerOptions,
} from '../../helpers/commons/dropdownOptions'
export default function Form(props) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [SortOrder, setSortOrder] = useState('')
  const [IsOfficer, setIsOfficer] = useState(0)
  const [IsMonthlyLeaveApplicable, setIsMonthlyLeaveApplicable] = useState('')
  const [OvertimeStartAfter, setOvertimeStartAfter] = useState('')

  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'designations' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        is_officer: IsOfficer,
        sort_order: SortOrder,
        is_monthly_leave_applicable: IsMonthlyLeaveApplicable,
        overtime_start_after: OvertimeStartAfter,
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
        'designations/' + props.editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
          setIsMonthlyLeaveApplicable(response.data.is_monthly_leave_applicable)
          setOvertimeStartAfter(response.data.overtime_start_after)
          setSortOrder(response.data.sort_order)
          setIsOfficer(response.data.is_officer)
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
              {props.editId ? 'Edit' : 'Add New'} Designation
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
                    <label>Sort Order</label>
                    <CFormInput
                      placeholder="Enter Sort Order"
                      value={SortOrder}
                      onChange={(ev) => setSortOrder(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.SortOrder ? 'is-invalid' : ''}
                    />
                    {errors.SortOrder && <ErrorMessage messages={errors.SortOrder} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Is Officer</label>

                    <WidgetSelector
                      options={IsOfficerOptions}
                      placeHolder={'Please Select'}
                      selectedValue={IsOfficer}
                      onChange={(values) => setIsOfficer(values.value)}
                    />
                    {errors.IsOfficer && <ErrorMessage messages={errors.IsOfficer} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Is Monthly Leave Applicable</label>
                    <WidgetSelector
                      options={IsMonthlyLeaveApplicableOptions}
                      placeHolder={'Please Select'}
                      selectedValue={IsMonthlyLeaveApplicable}
                      onChange={(values) => setIsMonthlyLeaveApplicable(values.value)}
                    />
                    {errors.is_monthly_leave_applicable && (
                      <ErrorMessage messages={errors.is_monthly_leave_applicable} />
                    )}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>OverTime Start After</label>
                    <CFormInput
                      placeholder="Enter OverTime Start After"
                      type='number'
                      value={OvertimeStartAfter}
                      onChange={(ev) => setOvertimeStartAfter(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.overtime_start_after ? 'is-invalid' : ''}
                    />
                    {errors.overtime_start_after && (
                      <ErrorMessage messages={errors.overtime_start_after} />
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
