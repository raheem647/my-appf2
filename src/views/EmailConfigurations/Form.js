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
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import WidgetEmailConfigurationSelector from 'src/widgets/Selectors/WidgetEmailConfigurationSelector'
import Loading from 'src/helpers/commons/loader'
import WidgetBranchMultiSelector from 'src/widgets/Multi-Selectors/WidgetBranchMultiSelector'

export default function Form(props) {
  const { emailTypes, companies, reloadCompanies, reloadEmailTypes } = props
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [SendCC, setSendCC] = useState('')
  const [SendBCC, setSendBCC] = useState('')
  const [SendTo, setSendTo] = useState('')
  const [company_id, setCompanyId] = useState(0)
  const [company_name, setCompanyName] = useState('')
  const [branches, setBranches] = useState([])
  const [BranchId, setBranchId] = useState(0)
  const [BranchName, setBranchName] = useState('')
  const [EmailTypeId, setEmailTypeId] = useState(0)
  const [EmailTypeName, setEmailTypeName] = useState('')
  const [errors, setErrors] = useState([])
  const [selectedBranches, setSelectedBranches] = useState([])

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'email_configurations' + (props.editId > 0 ? '/' + props.editId : ''),
      {
        email_type: EmailTypeId,
        send_to: SendTo,
        company_id: company_id,
        branch_id: BranchId,
        send_cc: SendCC,
        send_bcc: SendBCC,
        branches: JSON.stringify(selectedBranches),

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
        'email_configurations/' + props.editId,
        {},
        'get',
        (response) => {
          setEmailTypeId(response.data.email_type)
          setEmailTypeName(response.data.email_type_name)
          setSendTo(response.data.send_to)
          setSendBCC(response.data.send_bcc)
          setSendCC(response.data.send_cc)
          setCompanyId(response.data.company_id)
          setCompanyName(response.data.company_name)
          setBranchId(response.data.branch_id)
          setBranchName(response.data.branch_name)
          setSelectedBranches(JSON.parse(response.data.branches))
          Base.dropdownData('branches', { company_id: response.data.company_id }, [setBranches], 1)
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
      Base.dropdownData('branches', { company_id: val.value }, [setBranches], 1)
    }
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
    }
    if (key === 'email_type') {
      setEmailTypeId(val.value);
      setEmailTypeName(val.label);
    }
  }

  useEffect(() => {
    getData()
  }, [])

  if(isLoading){
    return Loading
  }
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              {props.editId ? 'Edit' : 'Add New'} Email Configuration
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
                  <CInputGroup style={{ marginBottom: '20px' }}>
                    <label>Company</label>
                    <WidgetCompanySelector
                      companies={companies}
                      displayValue={company_name}
                      value={company_id}
                      placeholder="Select Company"
                      onChange={(values) => changeValues('company_id', values)}
                      reloadDropdownData={reloadCompanies}
                      viewOnly={props.viewOnly}
                    />
                    {errors.company_id && <ErrorMessage messages={errors.company_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Branch</label>
                    <WidgetBranchSelector
                      branches={branches}
                      displayValue={BranchName}
                      value={BranchId}
                      placeholder="Select Branch"
                      onChange={(values) => changeValues('branch_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('branches', { company_id: company_id }, [setBranches], 1)
                      }
                      viewOnly={props.viewOnly}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Email Type</label>
                    <WidgetEmailConfigurationSelector
                      email_types={emailTypes}
                      displayValue={EmailTypeName}
                      value={EmailTypeId}
                      placeholder="Select Email Type"
                      onChange={(values) => changeValues('email_type', values)}
                      reloadDropdownData={reloadEmailTypes}
                      viewOnly={props.viewOnly}
                    />
                    {errors.email_type && <ErrorMessage messages={errors.email_type} />}
                  </CInputGroup>
                </CCol>

                <CCol md={4}>
                  <div className="form-group">
                    <label>Send To</label>
                    <CFormInput
                      placeholder="Enter Send To"
                      value={SendTo}
                      onChange={(ev) => setSendTo(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.send_to ? 'is-invalid' : ''}
                    />
                    {errors.send_to && <ErrorMessage messages={errors.send_to} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Send CC</label>
                    <CFormInput
                      placeholder="Enter Send CC"
                      value={SendCC}
                      onChange={(ev) => setSendCC(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.send_cc ? 'is-invalid' : ''}
                    />
                    {errors.send_cc && <ErrorMessage messages={errors.send_cc} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Send BCC</label>
                    <CFormInput
                      placeholder="Enter Send BCC"
                      value={SendBCC}
                      onChange={(ev) => setSendBCC(ev.target.value)}
                      readOnly={props.viewOnly}
                      className={errors.send_bcc ? 'is-invalid' : ''}
                    />
                    {errors.send_bcc && <ErrorMessage messages={errors.send_bcc} />}
                  </div>
                </CCol>
              </CRow>
              <CRow>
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
