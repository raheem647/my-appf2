import { CButton, CCard, CCardBody, CCol, CForm, CInputGroup, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import WidgetDocumentTypeSelector from './../../widgets/Selectors/WidgetDocumentTypeSelector'
import WidgetMediaUploader from './../../widgets/Uploaders/WidgetMediaUploader'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [document_types, setDocumentTypes] = useState(props.document_types)
  const [document_type_name, setDocumentTypeName] = useState('')
  const [document_type_id, setDocumentTypeId] = useState('')
  const [attachments, setAttachments] = useState([])
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('document_type_id', document_type_id)
    formdata.append('employee_id', props.employee_id)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'employee_documents' + (props.editId > 0 ? '-update/' + props.editId : ''),
      formdata,
      'put',
      (response) => {
        // console.log(response);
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
        'employee_documents/' + props.editId,
        {},
        'get',
        (response) => {
          setDocumentTypeName(response.data.document_type_name)
          setDocumentTypeId(response.data.document_type_id)
          setAttachments(response.data.attachments)
          setIsLoading(false)
        },
        (error) => {
          // console.log(error.message);
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  const onChange = (e) => {
    // console.log(e.target.files[0])
    setAttachments(e)
  }

  const changeValues = (key, val) => {
    if (key === 'document_type_id') {
      setDocumentTypeId(val.value)
      setDocumentTypeName(val.label)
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
          <CCardBody>
            <h4> {props.editId ? 'Edit' : 'Add New'} Employee Documents</h4>
            <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={12}>
                  <CInputGroup>
                    <label>Document Type</label>
                    <WidgetDocumentTypeSelector
                      document_types={props.document_types}
                      displayValue={document_type_name}
                      value={document_type_id}
                      placeholder="Select Document Type"
                      onChange={(values) => changeValues('document_type_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('document_types', {}, [setDocumentTypes], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.document_type_id && <ErrorMessage messages={errors.document_type_id} />}
                  </CInputGroup>
                  <br />
                </CCol>
              </CRow>
              <CRow>
                <CCol md={12}>
                  <div className="form-group">
                    <label>Attachment</label>
                    <WidgetMediaUploader
                      onChange={(e) => onChange(e)}
                      attachments={attachments}
                      readOnly={props.viewOnly}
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
