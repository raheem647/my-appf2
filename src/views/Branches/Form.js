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
import WidgetCompanySelector from '../../widgets/Selectors/WidgetCompanySelector'
import BaseListing from 'src/BaseListings'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import { IsVisibleOptions } from 'src/helpers/commons/dropdownOptions'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [name, setName] = useState('')
  const [address, setAddress] = useState('')
  const [phone, setPhone] = useState('')
  const [companies, setCompanies] = useState([])
  const [company_id, setCompanyId] = useState(0)
  const [company_name, setCompanyName] = useState('')
  const [errors, setErrors] = useState([])
  const [IsVisible, setIsVisible] = useState('')

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'branches' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        name: name,
        address: address,
        company_id: company_id,
        phone: phone,
        is_visible: IsVisible,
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
        'branches/' + props.editId,
        {},
        'get',
        (response) => {
          setName(response.data.name)
          setAddress(response.data.address)
          setCompanyId(response.data.company_id)
          setCompanyName(response.data.company_name)
          setPhone(response.data.phone)
          setIsVisible(response.data.is_visible)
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
    if (key === 'company_id') {
      setCompanyId(val.value)
      setCompanyName(val.label)
    }
  }

  useEffect(() => {
    Base.dropdownData('companies', {}, [setCompanies], 1)
    getData()
  }, [])
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {props.editId ? 'Edit' : 'Add New'} Branch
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
                    <label>Company</label>
                    <WidgetCompanySelector
                      companies={companies}
                      displayValue={company_name}
                      value={company_id}
                      placeholder="Select Company"
                      onChange={(values) => changeValues('company_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('companies', {}, [setCompanies], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.company_id && <ErrorMessage messages={errors.company_id} />}
                  </CInputGroup>
                </CCol>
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
                    <label>Address</label>
                    <CFormInput
                      placeholder="Enter Address"
                      value={address}
                      onChange={(ev) => setAddress(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.address ? 'is-invalid' : ''}
                    />
                    {errors.address && <ErrorMessage messages={errors.address} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Phone</label>
                    <CFormInput
                      placeholder="Enter Phone"
                      value={phone}
                      onChange={(ev) => setPhone(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.phone ? 'is-invalid' : ''}
                    />
                    {errors.phone && <ErrorMessage messages={errors.phone} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Is Visible</label>
                    <WidgetSelector
                      options={IsVisibleOptions}
                      placeHolder={'Please Select'}
                      selectedValue={IsVisible}
                      onChange={(values) => setIsVisible(values.value)}
                    />
                    {errors.is_visible && <ErrorMessage messages={errors.is_visible} />}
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
