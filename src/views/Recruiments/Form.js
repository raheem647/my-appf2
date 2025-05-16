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
import Loading from '../../helpers/commons/loader'
import WidgetDepartmentSelector from '../../widgets/Selectors/WidgetDepartmentSelector'
import WidgetDesignationSelector from '../../widgets/Selectors/WidgetDesignationSelector'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import {
  CurrentlyUnemployedOptions,
  GradeOptions,
  PreviousEmployerContactOptions,
  bloodgroupOptions,
  educationstatusOptions,
  genderOptions,
  maritalstatusOptions,
  priorexperienceOptions,
  religionstatusOptions,
} from '../../helpers/commons/dropdownOptions'
import PhoneInput from '../../widgets/InputFields/PhoneInput'
import BaseListing from 'src/BaseListings'
import CnicInput from '../../widgets/InputFields/CnicInput'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import '../../../node_modules/font-awesome/css/font-awesome.min.css'
import ImgCrop from 'antd-img-crop'
import { Upload } from 'antd'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
export default function Form(props) {
  const { projects, reloadProjects } = props
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [Employees, setEmployees] = useState([])
  const [ReportingToId, setReportingToId] = useState(0)
  const [ReportingToName, setReportingToName] = useState('')
  const [departments, setDepartments] = useState([])
  const [department_id, setDepartmentId] = useState(0)
  const [branch_id, setBranchId] = useState(0)

  const [department_name, setDepartmentName] = useState('')
  const [designations, setDesignations] = useState(props.designations)
  // const [projects, setProjects] = useState(props.projects)
  const [project_name, setProjectName] = useState('')
  const [designation_id, setDesignationId] = useState(0)
  const [project_id, setProjectId] = useState()
  const [designation_name, setDesignationName] = useState('')
  const [first_name, setFirstName] = useState('')
  const [last_name, setLastName] = useState('')
  const [cheque_name, setChequeName] = useState('')
  const [gender, setGender] = useState('')
  const [date_of_birth, setDateOfBirth] = useState('')
  const [grade, setGrade] = useState('')
  const [domicile, setDomicile] = useState('')
  const [personal_file_no, setPersonalFileNo] = useState('')
  const [date_of_joining, setDateOfJoining] = useState('')
  const [expiry_date, setExpiryDate] = useState('')
  const [mobile_no, setMobileNo] = useState('')
  const [phone_no, setPhoneNo] = useState('')
  const [permanent_address, setParmanentAddress] = useState('')
  const [resident_address, setResidentAddress] = useState('')
  const [cnic, setCnic] = useState('')
  const [cnic_issue_date, setCnicIssueDate] = useState('')
  const [cnic_expiry_date, setCnicExpiryDate] = useState('')
  const [personal_email, setPersonalEmail] = useState('')
  const [official_email, setOfficialEmail] = useState('')
  const [marital_status, setmaritalStatus] = useState('')
  const [blood_group, setBloodGroup] = useState('')
  const [religion_status, setReligionStatus] = useState('Islam')
  const [education_status, setEducationStatus] = useState('')
  const [work_experience, setWorkExperience] = useState('')
  const [currently_unemployed, setCurrentlyUnemployed] = useState('')
  const [previous_employer_contact, setPreviousEmployerContact] = useState('')
  const [driving_license, setDrivingLicense] = useState('')
  const [driving_license_issue_date, setDrivingLicenseIssueDate] = useState('')
  const [driving_license_expiry_date, setDrivingLicenseExpiryDate] = useState('')
  const [profile_picture, setProfilePicture] = useState('')
  const [emergency_contact_name, setEmergencyContactName] = useState('')
  const [relationship_with_employee, setRelationshipWithEmployee] = useState('')
  const [emergency_phone_no, setEmergencyPhoneNumber] = useState('')
  const [emergency_resident_address, setEmergencyResidentAddress] = useState('')
  const [emergency_email, setEmergencyEmail] = useState('')
  const [errors, setErrors] = useState([])
  const [attachments, setAttachments] = useState([])
  const [passport_no, setPassportNo] = useState('')
  const [passport_issue_date, setPassportIssueDate] = useState('')
  const [passport_expiry_date, setPassportExpiryDate] = useState('')

  const save = () => {
    setIsDisabled(true)
    wtApiCall(
      'employees' + (props.editId > 0 ? '/' + props.editId : ''),
      formdata,
      'post',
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
        'employees/' + props.editId,
        {},
        'get',
        (response) => {
          setIsLoading(false)
        },
        (error) => {
          // console.log(error.message)
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  const changeValues = (key, val) => {
    if (key === 'department_id') {
      setDepartmentId(val.value)
      setDepartmentName(val.label)
    }
    if (key === 'designation_id') {
      setDesignationId(val.value)
      setDesignationName(val.label)
    }
    if (key === 'reporting_to_id') {
      setReportingToId(val.value)
      setReportingToName(val.label)
    }
    if (key === 'project_id') {
      setProjectId(val)
      if (val === null) {
        setProjectName('')
      }
    }
  }
  const onChangePicture = (ev) => {
    let { fileList } = ev
    fileList.forEach((element) => {
      element.originFileObj.file_preview_path = URL.createObjectURL(element.originFileObj)
    })
    setAttachments(fileList)
  }
  const onPreview = async (file) => {
    let src = file.url
    if (!src) {
      src = await new Promise((resolve) => {
        const reader = new FileReader()
        reader.readAsDataURL(file.originFileObj)
        reader.onload = () => resolve(reader.result)
      })
    }
    const image = new Image()
    image.src = src
    const imgWindow = window.open(src)
    imgWindow?.document.write(image.outerHTML)
  }

  useEffect(() => {
    Base.dropdownData(
      'departments,designations,employees',
      {},
      [setDepartments, setDesignations, setEmployees],
      1,
    )
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }
  return (
    <>
      <CRow>
        <CCol md={12}>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Create Recruiments</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
                <i className="fa fa-arrow-left"></i> Back
              </CButton>
              <br />
              <br />
              <CForm>
                <CRow>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Name of Candidate (as per CNIC): *</label>
                      <CFormInput
                        placeholder="Name of Candidate "
                        value={first_name}
                        onChange={(ev) => setFirstName(ev.target.value)}
                        className={errors.first_name ? 'is-invalid' : ''}
                      />
                      {errors.first_name && <ErrorMessage messages={errors.first_name} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>CNIC</label>
                      <CnicInput
                        placeholder="Enter CNIC"
                        value={cnic}
                        onChange={(ev) => setCnic(ev.target.value)}
                        className={errors.cnic ? 'is-invalid' : ''}
                      />
                      {errors.cnic && <ErrorMessage messages={errors.cnic} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>CNIC Issue Date</label>
                      <WidgetDatePicker
                        value={cnic_issue_date}
                        setDate={setCnicIssueDate}
                        placeholder="Select Cnic Issue Date"
                        className={errors.cnic_issue_date ? 'is-invalid' : ''}
                      />
                      {errors.cnic_issue_date && <ErrorMessage messages={errors.cnic_issue_date} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>CNIC Expiry Date</label>
                      <WidgetDatePicker
                        value={cnic_expiry_date}
                        setDate={setCnicExpiryDate}
                        placeholder="Select Cnic Expiry Date"
                        className={errors.cnic_expiry_date ? 'is-invalid' : ''}
                      />
                      {errors.cnic_expiry_date && (
                        <ErrorMessage messages={errors.cnic_expiry_date} />
                      )}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Position Applied For</label>
                      <CFormInput
                        placeholder="Enter Last Name"
                        value={last_name}
                        onChange={(ev) => setLastName(ev.target.value)}
                        className={errors.last_name ? 'is-invalid' : ''}
                      />
                      {errors.last_name && <ErrorMessage messages={errors.last_name} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Gender</label>
                      <WidgetSelector
                        options={genderOptions}
                        placeHolder={'Please Select'}
                        selectedValue={gender}
                        onChange={(values) => setGender(values.value)}
                      />
                      {errors.gender && <ErrorMessage messages={errors.gender} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Marital Status</label>
                      <WidgetSelector
                        options={maritalstatusOptions}
                        placeHolder={'Please Select'}
                        selectedValue={marital_status}
                        onChange={(values) => setmaritalStatus(values.value)}
                      />
                      {errors.marital_status && <ErrorMessage messages={errors.marital_status} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label> How did you get to know about this job?: *</label>
                      <CFormInput
                        placeholder=""
                        value={cheque_name}
                        onChange={(ev) => setChequeName(ev.target.value)}
                        className={errors.cheque_name ? 'is-invalid' : ''}
                      />
                      {errors.cheque_name && <ErrorMessage messages={errors.cheque_name} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label> Current Salary</label>
                      <CFormInput
                        placeholder="Current Salary"
                        value={cheque_name}
                        onChange={(ev) => setChequeName(ev.target.value)}
                        className={errors.cheque_name ? 'is-invalid' : ''}
                      />
                      {errors.cheque_name && <ErrorMessage messages={errors.cheque_name} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Expected Salary</label>
                      <CFormInput
                        placeholder="Expected Salary"
                        value={cheque_name}
                        onChange={(ev) => setChequeName(ev.target.value)}
                        className={errors.cheque_name ? 'is-invalid' : ''}
                      />
                      {errors.cheque_name && <ErrorMessage messages={errors.cheque_name} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Period Required for Joining: *</label>
                      <CFormInput
                        placeholder="Required Period For Joining"
                        value={cheque_name}
                        onChange={(ev) => setChequeName(ev.target.value)}
                        className={errors.cheque_name ? 'is-invalid' : ''}
                      />
                      {errors.cheque_name && <ErrorMessage messages={errors.cheque_name} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Address *</label>
                      <CFormInput
                        placeholder="Enter Permanent Address"
                        value={permanent_address}
                        onChange={(ev) => setParmanentAddress(ev.target.value)}
                        className={errors.permanent_address ? 'is-invalid' : ''}
                      />
                      {errors.permanent_address && (
                        <ErrorMessage messages={errors.permanent_address} />
                      )}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Email</label>
                      <CFormInput
                        placeholder="Enter Personal Email"
                        type="email"
                        value={personal_email}
                        onChange={(ev) => setPersonalEmail(ev.target.value)}
                        className={errors.personal_email ? 'is-invalid' : ''}
                      />
                      {errors.personal_email && <ErrorMessage messages={errors.personal_email} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Mobile no.</label>
                      <PhoneInput
                        placeholder="Enter Mobile no."
                        value={mobile_no}
                        onChange={(ev) => setMobileNo(ev.target.value)}
                        className={errors.mobile_no ? 'is-invalid' : ''}
                      />
                      {errors.mobile_no && <ErrorMessage messages={errors.mobile_no} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Date of Birth</label>
                      <WidgetDatePicker
                        value={date_of_birth}
                        setDate={setDateOfBirth}
                        placeholder="Select Date of Birth"
                        className={errors.date_of_birth ? 'is-invalid' : ''}
                      />
                      {errors.date_of_birth && <ErrorMessage messages={errors.date_of_birth} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Nationality*</label>
                      <CFormInput
                        placeholder="Enter Domicile"
                        value={domicile}
                        onChange={(ev) => setDomicile(ev.target.value)}
                        className={errors.domicile ? 'is-invalid' : ''}
                      />
                      {errors.domicile && <ErrorMessage messages={errors.domicile} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Religion</label>
                      <WidgetSelector
                        options={religionstatusOptions}
                        placeHolder={'Please Select'}
                        selectedValue={religion_status}
                        onChange={(values) => setReligionStatus(values.value)}
                      />
                      {errors.religion_status && <ErrorMessage messages={errors.religion_status} />}
                    </div>
                  </CCol>
                  <CCol md={3}>
                    <div className="form-group">
                      <label>Alternate No.</label>
                      <CFormInput
                        placeholder="Enter Phone no."
                        value={phone_no}
                        onChange={(ev) => setPhoneNo(ev.target.value)}
                        className={errors.phone_no ? 'is-invalid' : ''}
                      />
                      {errors.phone_no && <ErrorMessage messages={errors.phone_no} />}
                    </div>
                  </CCol>
                </CRow>
                <br />
                <CRow>
                  <CCol md={9}>
                    <h4>Educational Information:</h4>
                  </CCol>
                  <CCol md={3}>
                    <CButton
                      color="success"
                      className="text-white"
                      size='sm'
                      style={{ float: 'right' }}
                    >
                      Add New
                    </CButton>
                  </CCol>
                </CRow>
                <CRow>
                </CRow>
                <br />

                <CRow>
                  <CCol md={9}>
                    <h4> Professional Experience:</h4>
                  </CCol>
                  <CCol md={3}>
                    <CButton
                      color="success"
                      className="text-white"
                      size='sm'
                      style={{ float: 'right' }}
                    >
                      Add New
                    </CButton>
                  </CCol>
                </CRow>
                <CRow>
                </CRow>
              </CForm>
              <br />
              <br /><br />
              <br /><br />
              <br />
              <CButton color="primary" style={{ float: 'right' }} onClick={() => save()} disabled={isDisabled}>
                Submit
              </CButton>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
