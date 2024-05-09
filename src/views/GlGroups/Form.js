import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CFormTextarea,
  CInputGroup,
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
import WidgetGlClassSelector from 'src/widgets/Selectors/WidgetItemSelector'
import BaseListing from 'src/BaseListings'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [gl_classes, setGlClasses] = useState([])
  const [gl_class_id, setGlClassId] = useState(0)
  const [gl_class_name, setGlClassName] = useState('')
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      '/gl_groups' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        gl_class_id: gl_class_id,
        name: name,
        description: description,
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
        'gl_groups/' + props.editId,
        {},
        'get',
        (response) => {
          setGlClassName(response.data.gl_class_name)
          setGlClassId(response.data.gl_class_id)
          setName(response.data.name)
          setDescription(response.data.description)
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

  const changeValues = (key, val) => {
    if (key === 'gl_class_id') {
      setGlClassId(val.value)
      setGlClassName(val.label)
    }
  }

  useEffect(() => {
    Base.dropdownData('gl_classes', {}, [setGlClasses], 1)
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
              {props.editId ? 'Edit' : 'Add New'} Gl Group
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
                  <CInputGroup>
                    <label>Gl Class</label>
                    <WidgetGlClassSelector
                      gl_classes={props.gl_classes}
                      displayValue={gl_class_name}
                      value={gl_class_id}
                      placeholder="Select Gl Class"
                      onChange={(values) => changeValues('gl_class_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('gl_classes', {}, [setGlClasses], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.gl_class_id && <ErrorMessage messages={errors.gl_class_id} />}
                  </CInputGroup>
                  <br />
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Class Group Name</label>
                    <CFormInput
                      placeholder="Enter Class Group Name"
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
                    <label>Description</label>
                    <CFormTextarea
                      placeholder="Enter Description"
                      value={description}
                      onChange={(ev) => setDescription(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.description ? 'is-invalid' : ''}
                    />
                    {errors.description && <ErrorMessage messages={errors.description} />}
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
