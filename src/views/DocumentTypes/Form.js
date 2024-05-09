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

export default function Form(props) {
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [type, setType] = useState('')
  const [errors, setErrors] = useState([])

  const options = [
    { value: 'Personal Document', label: 'Personal Document' },
    { value: 'Educational Document', label: 'Educational Document' },
    {
      value: 'Certification And Training Document',
      label: 'Certification And Training Document',
    },
    { value: 'Experience Document', label: 'Experience Document' },
    {
      value: 'Company letters / Document',
      label: 'Company letters / Document',
    },
    { value: 'General Document', label: 'General Document' },
    { value: 'CV', label: 'CV' },
    { value: 'others', label: 'others' },
  ]

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'document_types' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        type: type,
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
        'document_types/' + props.editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
          setType(response.data.type)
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
              {props.editId ? 'Edit' : 'Add New'} Document Type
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
                    <label>Document Name</label>
                    <CFormInput
                      placeholder="Enter Document Name"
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
                      placeHolder={'Please select'}
                      selectedValue={type}
                      onChange={(values) => setType(values.value)}
                      viewOnly={props.viewOnly}
                    />
                    {errors.type && <ErrorMessage messages={errors.type} />}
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
