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
import WidgetMediaUploader from './../../widgets/Uploaders/WidgetMediaUploader'
import WidgetPartySelector from 'src/widgets/Selectors/WidgetPartySelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import { EmployeeeHealthCard } from 'src/models/employee-health-card'

export default function Form(props) {
  const { onClose, editId, viewOnly, employee_id, parties, reloadParties } = props
  const [isLoading, setIsLoading] = useState(true)
  const [errors, setErrors] = useState({})
  const [isDisabled, setIsDisabled] = useState(false)
  const [model, setModel] = useState(EmployeeeHealthCard)

  const save = () => {
    setIsDisabled(true)

    const formdata = new FormData()

    formdata.append('model', JSON.stringify({
      ...model,
      employee_id: employee_id
    }))

    const attachement = [...model.attachments];
    attachement.map((item) => formdata.append("attachments[]", item))

    const url = editId > 0
      ? `employee_health_cards/${editId}`
      : 'employee_health_cards'

    const method = 'post'

    if (editId > 0) {
      formdata.append('_method', 'PUT')
    }

    wtApiCall(
      url,
      formdata,
      method,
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
        `employee_health_cards/${editId}`,
        {},
        'get',
        (response) => {
          const data = response.data

          if (data.attachments && !Array.isArray(data.attachments)) {
            data.attachments = [data.attachments]
          }

          setModel(data)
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

    if (key === 'party_id') {
      record.party_id = val
    }
    else if (key === 'issuance_date') {
      record.issuance_date = val
    }
    else if (key === 'valid_upto') {
      record.valid_upto = val
    }
    else if (key === 'attachments') {
      let attachement = [...record.attachments]
      attachement = val
      record['attachments'] = attachement;
    }
    else {
      record[key] = val
    }

    setModel(record)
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
            <h4>
              {editId ? (viewOnly ? 'View' : 'Edit') : 'Add New'} Health Card
            </h4>

            <CButton className="btn-sm" color="warning" onClick={onClose}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Party/Company Name</label>
                    <WidgetPartySelector
                      onChange={(value) => changeValues('party_id', value)}
                      parties={parties}
                      displayValue={model.party ? model.party.name : ''}
                      value={model.party_id}
                      viewOnly={viewOnly}
                      reloadDropdownData={() => reloadParties()}
                    />
                    {errors.party_id && <ErrorMessage messages={errors.party_id} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Card No</label>
                    <CFormInput
                      placeholder="Enter card number"
                      value={model.card_no}
                      onChange={(e) => changeValues('card_no', e.target.value)}
                      readOnly={viewOnly}
                      className={errors.card_no ? 'is-invalid' : ''}
                    />
                    {errors.card_no && <ErrorMessage messages={errors.card_no} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Issuance Date</label>
                    <WidgetDatePicker
                      value={model.issuance_date}
                      setDate={(dateString) => changeValues('issuance_date', dateString)}
                      placeholder="Select Issuance Date"
                      disabled={viewOnly}
                      className={errors.issuance_date ? 'is-invalid' : ''}
                    />
                    {errors.issuance_date && <ErrorMessage messages={errors.issuance_date} />}
                  </div>
                </CCol>
              </CRow>

              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Valid Up To</label>
                    <WidgetDatePicker
                      value={model.valid_upto}
                      setDate={(dateString) => changeValues('valid_upto', dateString)}
                      placeholder="Select Valid Up To Date"
                      disabled={viewOnly}
                      className={errors.valid_upto ? 'is-invalid' : ''}
                    />
                    {errors.valid_upto && <ErrorMessage messages={errors.valid_upto} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Remarks</label>
                    <CFormTextarea
                      placeholder="Enter remarks"
                      value={model.remarks}
                      onChange={(e) => changeValues('remarks', e.target.value)}
                      readOnly={viewOnly}
                      rows={1}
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
                      onChange={(e) => changeValues('attachments', e)}
                      attachments={model.attachments}
                      isDisabled={viewOnly}
                    />
                    {errors.attachments && <ErrorMessage messages={errors.attachments} />}
                  </div>
                </CCol>
              </CRow>

              <br />
              {!viewOnly && (
                <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                  {editId ? 'Update' : 'Submit'}
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
