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
import { PARTIES_FILER_NAMES, PARTIES_RELATED_NAMES, PARTIES_TYPE_DROPDOWN_OPTIONS, PARTIES_TYPE_NAMES } from 'src/models/parties'
import { YesNoOptions } from 'src/helpers/commons/dropdownOptions'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import CnicInput from 'src/widgets/InputFields/CnicInput'
import NtnInput from 'src/widgets/InputFields/NtnInput'

export default function Form(props) {
  const { onClose, editId, viewOnly } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [Name, setName] = useState('')
  const [Code, setCode] = useState('Auto Generated')
  const [model, setModel] = useState({
    code: 'Auto Generated',
    name: '',
    type: 0,
    type_name: '',
    filer: 0,
    related: 0,
    email: '',
    contact_person: '',
    ntn: '',
    cnic: '',
    city: '',
    country: '',
    phone_1: '',
    phone_2: '',
    shipping_address: '',
    billing_address: '',
  })
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'parties' + (editId > 0 ? '/' + editId : ''),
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
        'parties/' + editId,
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
    if (key === 'related') {
      record.related = val.value
    }
    else if (key === 'type') {
      record.type = val.value
    }
    else if (key === 'filer') {
      record.filer = val.value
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
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{editId ? 'Edit' : 'Add New'} Party</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Code</label>
                    <CFormInput
                      placeholder="Enter Code"
                      type="text"
                      value={model.code}
                      onChange={(ev) => setCode(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.code ? 'is-invalid' : ''}
                      disabled
                    />
                    {errors.code && <ErrorMessage messages={errors.code} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Name</label>
                    <CFormInput
                      placeholder="Enter Name"
                      value={model.name}
                      onChange={(ev) => changeValues('name', ev.target.value)}
                      readOnly={viewOnly}
                      disabled={editId > 0}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Type</label>
                    <WidgetSelector
                      selectedValue={model.type}
                      displayValue={PARTIES_TYPE_NAMES[model.type]}
                      options={PARTIES_TYPE_DROPDOWN_OPTIONS}
                      viewOnly={viewOnly}
                      showCloudIcon={false}
                      onChange={(values) => changeValues("type", values)}
                    />
                    {errors.type && <ErrorMessage messages={errors.type} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Filer</label>
                    <WidgetSelector
                      selectedValue={model.filer}
                      displayValue={PARTIES_FILER_NAMES[model.filer]}
                      options={YesNoOptions}
                      viewOnly={viewOnly}
                      showCloudIcon={false}
                      onChange={(values) => changeValues("filer", values)}
                    />
                    {errors.filer && <ErrorMessage messages={errors.filer} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Related</label>
                    <WidgetSelector
                      selectedValue={model.related}
                      displayValue={PARTIES_RELATED_NAMES[model.related]}
                      options={YesNoOptions}
                      viewOnly={viewOnly}
                      showCloudIcon={false}
                      onChange={(values) => changeValues("related", values)}
                    />
                    {errors.related && <ErrorMessage messages={errors.related} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>CNIC</label>
                    <CnicInput
                      placeholder="Enter CNIC"
                      value={model.cnic}
                      onChange={(ev) => changeValues("cnic", ev.target.value)}
                      className={errors.cnic ? 'is-invalid' : ''}
                    />
                    {errors.cnic && <ErrorMessage messages={errors.cnic} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>NTN</label>
                    <NtnInput
                      placeholder="Enter NTN"
                      value={model.ntn}
                      onChange={(ev) => changeValues("ntn", ev.target.value)}
                      className={errors.ntn ? 'is-invalid' : ''}
                    />
                    {errors.ntn && <ErrorMessage messages={errors.ntn} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Email</label>
                    <CFormInput
                      placeholder="Enter Email"
                      value={model.email}
                      onChange={(ev) => changeValues('email', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.email ? 'is-invalid' : ''}
                    />
                    {errors.email && <ErrorMessage messages={errors.email} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Contact Person</label>
                    <CFormInput
                      placeholder="Enter Contact Person"
                      value={model.contact_person}
                      onChange={(ev) => changeValues('contact_person', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.contact_person ? 'is-invalid' : ''}
                    />
                    {errors.contact_person && <ErrorMessage messages={errors.contact_person} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Phone 1</label>
                    <CFormInput
                      placeholder="Enter phone"
                      value={model.phone_1}
                      onChange={(ev) => changeValues('phone_1', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.phone_1 ? 'is-invalid' : ''}
                    />
                    {errors.phone_1 && <ErrorMessage messages={errors.phone_1} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Phone 2</label>
                    <CFormInput
                      placeholder="Enter Phone 2"
                      value={model.phone_2}
                      onChange={(ev) => changeValues('phone_2', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.phone_2 ? 'is-invalid' : ''}
                    />
                    {errors.phone_2 && <ErrorMessage messages={errors.phone_2} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>City</label>
                    <CFormInput
                      placeholder="Enter City"
                      value={model.city}
                      onChange={(ev) => changeValues('city', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.city ? 'is-invalid' : ''}
                    />
                    {errors.city && <ErrorMessage messages={errors.city} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Country</label>
                    <CFormInput
                      placeholder="Enter Country"
                      value={model.country}
                      onChange={(ev) => changeValues('country', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.country ? 'is-invalid' : ''}
                    />
                    {errors.country && <ErrorMessage messages={errors.country} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Billing Address</label>
                    <CFormInput
                      placeholder="Enter Billing Address"
                      value={model.billing_address}
                      onChange={(ev) => changeValues('billing_address', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.billing_address ? 'is-invalid' : ''}
                    />
                    {errors.billing_address && <ErrorMessage messages={errors.billing_address} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Shipping Address</label>
                    <CFormInput
                      placeholder="Enter Shipping Address"
                      value={model.shipping_address}
                      onChange={(ev) => changeValues('shipping_address', ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.shipping_address ? 'is-invalid' : ''}
                    />
                    {errors.shipping_address && <ErrorMessage messages={errors.shipping_address} />}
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
