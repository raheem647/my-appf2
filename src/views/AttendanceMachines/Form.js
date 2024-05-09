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

export default function Form(props) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [Companies, setCompanies] = useState([])
  const [CompanyId, setCompanyId] = useState(0)
  const [CompanyName, setCompanyName] = useState('')
  const [Name, setName] = useState('')
  const [IpAddress, setIpAddress] = useState('')
  const [Port, setPort] = useState('')
  const [ComputerIp, setComputerIp] = useState('')
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'attendance_machines' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        company_id: CompanyId,
        name: Name,
        ip_address: IpAddress,
        port: Port,
        computer_ip: ComputerIp,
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
        'attendance_machines/' + props.editId,
        {},
        'get',
        (response) => {
          setCompanyId(response.data.company_id)
          setCompanyName(response.data.company_name)
          setName(response.data.name)
          setIpAddress(response.data.ip_address)
          setPort(response.data.port)
          setComputerIp(response.data.computer_ip)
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
              {props.editId ? 'Edit' : 'Add New'} Attendance Machine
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
                      companies={Companies}
                      displayValue={CompanyName}
                      value={CompanyId}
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
                      value={Name}
                      onChange={(ev) => setName(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.name ? 'is-invalid' : ''}
                    />
                    {errors.name && <ErrorMessage messages={errors.name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Ip Address</label>
                    <CFormInput
                      placeholder="Enter Ip Address"
                      value={IpAddress}
                      onChange={(ev) => setIpAddress(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.ip_address ? 'is-invalid' : ''}
                    />
                    {errors.ip_address && <ErrorMessage messages={errors.ip_address} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Port</label>
                    <CFormInput
                      placeholder="Enter Port"
                      value={Port}
                      onChange={(ev) => setPort(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.port ? 'is-invalid' : ''}
                    />
                    {errors.port && <ErrorMessage messages={errors.port} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Computer Ip</label>
                    <CFormInput
                      placeholder="Enter Computer Ip"
                      value={ComputerIp}
                      onChange={(ev) => setComputerIp(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.computer_ip ? 'is-invalid' : ''}
                    />
                    {errors.computer_ip && <ErrorMessage messages={errors.computer_ip} />}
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
