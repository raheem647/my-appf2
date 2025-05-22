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
  CRow,
  CFormSelect,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import { useDispatch } from 'react-redux'
import BaseListing from 'src/BaseListings'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'

const JOB_DESCRIPTION_STATUS_ACTIVE = '1'
const JOB_DESCRIPTION_STATUS_INACTIVE = '0'
const JOB_DESCRIPTION_STATUS_OPTIONS = [
  { value: JOB_DESCRIPTION_STATUS_ACTIVE, label: 'Active' },
  { value: JOB_DESCRIPTION_STATUS_INACTIVE, label: 'Inactive' }
]
const JOB_DESCRIPTION_STATUS_NAME = {
  [JOB_DESCRIPTION_STATUS_ACTIVE]: 'Active',
  [JOB_DESCRIPTION_STATUS_INACTIVE]: 'Inactive'
}

export default function Form(props) {
  const dispatch = useDispatch()
  const Base = new BaseListing('job_descriptions')
  const { onClose, editId, viewOnly } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [model, setModel] = useState({
    name: '',
    description: '',
    status: JOB_DESCRIPTION_STATUS_ACTIVE
  })
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'job_description' + (editId > 0 ? '/' + editId : ''),
      model,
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
        'job_description/' + editId,
        {},
        'get',
        (response) => {
          setModel(response.data)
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
    let record = { ...model }
    record[key] = val
    setModel(record)
  }

  useEffect(() => {
    dispatch({ type: 'set', sidebarUnfoldable: true })
    getData()
  }, [])

  if (isLoading) {
    return Loading
  }

  const { name, description, status } = model

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Job Description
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
                {/* Name */}
                <CCol md={4}>
                  <div className="form-group">
                    <label>Name *</label>
                    <CFormInput
                      placeholder="Enter name"
                      value={name}
                      onChange={(ev) => changeValues('name', ev.target.value)}
                      disabled={viewOnly}
                      className={errors.name ? 'is-invalid' : ''}

                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>

                {/* Description */}
                <CCol md={4}>
                  <div className="form-group">
                    <label>Description</label>
                    <CFormTextarea
                      placeholder="Enter description"
                      value={description}
                      onChange={(ev) => changeValues('description', ev.target.value)}
                      disabled={viewOnly}
                      className={errors.description ? 'is-invalid' : ''}
                    />
                    {errors.description && <ErrorMessage messages={errors.description} />}
                  </div>
                </CCol>

                {/* Status */}
                <CCol md={4}>
                  <div className="form-group">
                    <label>Status *</label>
                    <CFormSelect
                      value={status}
                      onChange={(ev) => changeValues('status', ev.target.value)}
                      disabled={viewOnly}
                      className={errors.status ? 'is-invalid' : ''}
                      options={[
                        { value: '', label: 'Select Status', disabled: true },
                        ...JOB_DESCRIPTION_STATUS_OPTIONS
                      ]}
                    />
                    {errors.status && <ErrorMessage messages={errors.status} />}
                  </div>
                </CCol>
              </CRow>

              {/* Buttons Row with spacing */}
              <CRow className="mt-4">
                <CCol className="text-end">
                  <CButton
                    color="secondary"
                    className="text-white me-2"
                    onClick={() => onClose()}
                    disabled={isDisabled}
                  >
                    Close
                  </CButton>

                  {!viewOnly && (
                    <CButton
                      color="primary"
                      onClick={() => save()}
                      disabled={isDisabled}
                    >
                      {editId > 0 ? 'Save' : 'Create'}
                    </CButton>
                  )}
                </CCol>
              </CRow>
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )


}