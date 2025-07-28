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
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import {
  genderOptions,
  maritalstatusOptions,
  religionstatusOptions,
} from '../../helpers/commons/dropdownOptions'
import PhoneInput from '../../widgets/InputFields/PhoneInput'
import BaseListing from 'src/BaseListings'
import CnicInput from '../../widgets/InputFields/CnicInput'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import '../../../node_modules/font-awesome/css/font-awesome.min.css'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import WidgetJobTypeSelector from 'src/widgets/Selectors/WidgetJobTypeSelector'
import toastr from 'toastr'
import 'toastr/build/toastr.min.css'
import { useSearchParams } from 'react-router-dom'

toastr.options = {
  closeButton: true,
  debug: false,
  newestOnTop: true,
  progressBar: false, // 👈 disables the progress bar
  positionClass: 'toast-top-right',
  preventDuplicates: false,
  onclick: null,
  showDuration: '300',
  hideDuration: '1000',
  timeOut: '5000',
  extendedTimeOut: '1000',
  showEasing: 'swing',
  hideEasing: 'linear',
  showMethod: 'fadeIn',
  hideMethod: 'fadeOut',
}

export default function Form(props) {
  const Base = new BaseListing()
  const { editId, viewOnly } = props
  console.log(editId)
  const [errors, setErrors] = useState([])
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [Name, setName] = useState('')
  const [Cnic, setCnic] = useState('')
  const [CnicIssueDate, setCnicIssueDate] = useState('')
  const [CnicExpiryDate, setCnicExpiryDate] = useState('')
  const [PositionAppliedFor, setPositionAppliedFor] = useState('')
  const [Gender, setGender] = useState('')
  const [MaritalStatus, setmaritalStatus] = useState('')
  const [RecruimentStatus, setRecruimentStatus] = useState()
  const [SourceInfo, setSourceInfo] = useState('')
  const [CurrentSalary, setCurrentSalary] = useState(0)
  const [ExpectedSalary, setExpectedSalary] = useState(0)
  const [NoticePeriod, setNoticePeriod] = useState('')
  const [Address, setAddress] = useState('')
  const [Email, setEmail] = useState('')
  const [MobileNo, setMobileNo] = useState('')
  const [DateOfBirth, setDateOfBirth] = useState('')
  const [Nationality, setNationality] = useState('')
  const [Religion, setReligion] = useState('Islam')
  const [AlternateNo, setAlternateNo] = useState('')
  const [ReferenceMobileNo, setReferenceMobileNo] = useState('')
  const [ReferenceName, setReferenceName] = useState('')
  const [ReferenceEmail, setReferenceEmail] = useState('')
  const [ReferenceRelationship, setReferenceRelationship] = useState('')
  const [ReferenceCompany, setReferenceCompany] = useState('')
  const [ReferenceDesignation, setReferenceDesignation] = useState('')
  const [ReferenceMobileNo2, setReferenceMobileNo2] = useState('')
  const [ReferenceName2, setReferenceName2] = useState('')
  const [ReferenceEmail2, setReferenceEmail2] = useState('')
  const [ReferenceRelationship2, setReferenceRelationship2] = useState('')
  const [ReferenceCompany2, setReferenceCompany2] = useState('')
  const [ReferenceDesignation2, setReferenceDesignation2] = useState('')
  const [EmergencyPhoneNo, setEmergencyPhoneNo] = useState('')
  const [EmergencyContactName, setEmergencyContactName] = useState('')
  const [EmergencyRelationship, setEmergencyRelationship] = useState('')
  const [StatusReason, setStatusReason] = useState('')
  const [JobTypeId, setJobTypeId] = useState('')
  const [JobTypeName, setJobTypeName] = useState('')
  const [JobType, setJobType] = useState([])
  const authTokenData = localStorage.getItem('gcsERPAdmin_authToken')
  const authToken = authTokenData ? JSON.parse(authTokenData).value : null
  const isLoggedIn = Boolean(authToken)
  const [searchParams] = useSearchParams()
  const token = searchParams.get('token')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [IdentityType, setIdentityType] = useState(1)
  const identityTypeOptions = [
    { value: 1, label: 'B-form' },
    { value: 2, label: 'CNIC' },
  ]
  // const encrypted = CryptoJS.AES.encrypt(
  //   plainCompanyId,
  //   CryptoJS.enc.Utf8.parse(SECRET_KEY),
  //   {
  //     mode: CryptoJS.mode.ECB,
  //     padding: CryptoJS.pad.Pkcs7
  //   }
  // );

  const APPROVAL_STATUS_PENDING = 0
  const APPROVAL_STATUS_APPROVE = 1
  const APPROVAL_STATUS_REJECT = 2

  const APPROVAL_STATUS_NAME = {
    0: 'Pending',
    1: 'Approve',
    2: 'Reject',
  }

  const APPROVAL_STATUS_DROPDOWN_OPTIONS = [
    { value: APPROVAL_STATUS_PENDING, label: APPROVAL_STATUS_NAME[APPROVAL_STATUS_PENDING] },
    { value: APPROVAL_STATUS_APPROVE, label: APPROVAL_STATUS_NAME[APPROVAL_STATUS_APPROVE] },
    { value: APPROVAL_STATUS_REJECT, label: APPROVAL_STATUS_NAME[APPROVAL_STATUS_REJECT] },
  ]

  const changeValues = (key, val) => {
    if (key === 'status') {
      setRecruimentStatus(val.value)
    }
    if (key === 'job_type_id') {
      setJobTypeId(val.value)
      setJobTypeName(val.label)
    }
  }

  const [educations, setEducations] = useState([
    {
      degree_certificate: '',
      institute_university: '',
      year_from: '',
      year_to: '',
      cgpa_devision: '',
    },
  ])

  const [experiences, setExperiences] = useState([
    { company_name: '', designation: '', year_from: '', year_to: '', reason: '' },
  ])

  const addEducationRow = () => {
    setEducations([
      ...educations,
      {
        degree_certificate: '',
        institute_university: '',
        year_from: '',
        year_to: '',
        cgpa_devision: '',
      },
    ])
  }

  const removeEducationRow = (index) => {
    const updated = educations.filter((_, i) => i !== index)
    setEducations(updated)
  }

  const addExperienceRow = () => {
    setExperiences([
      ...experiences,
      { company_name: '', designation: '', year_from: '', year_to: '', reason: '' },
    ])
  }

  const removeExperienceRow = (index) => {
    const updated = experiences.filter((_, i) => i !== index)
    setExperiences(updated)
  }

  const handleEducationChange = (index, field, value) => {
    const updated = [...educations]
    updated[index][field] = value
    setEducations(updated)
  }

  const handleExperienceChange = (index, field, value) => {
    const updated = [...experiences]
    updated[index][field] = value
    setExperiences(updated)
  }

  const notify = {
    success: (msg) => {
      if (isLoggedIn) {
        lzNotifySuccessMessage(msg)
      } else {
        toastr.success(typeof msg === 'string' ? msg : JSON.stringify(msg))
      }
    },
    error: (msg) => {
      if (isLoggedIn) {
        lzNotifyErrorMessageFromResult(msg)
      } else {
        toastr.error(typeof msg === 'string' ? msg : JSON.stringify(msg))
      }
    },
  }
  const save = () => {
    setIsSubmitting(true)
    setIsDisabled(true)

    const formdata = {
      ...(!isLoggedIn && { token: token }),
      name: Name,
      identity_type: IdentityType,
      cnic: IdentityType === 2 ? Cnic : null, // Only include CNIC if type is 2
      cnic_issue_date: IdentityType === 2 ? CnicIssueDate : null,
      cnic_expiry_date: IdentityType === 2 ? CnicExpiryDate : null,
      position_applied_for: PositionAppliedFor,
      gender: Gender,
      marital_status: MaritalStatus,
      source_info: SourceInfo,
      current_salary: CurrentSalary,
      expected_salary: ExpectedSalary,
      notice_period: NoticePeriod,
      address: Address,
      email: Email,
      mobile_no: MobileNo,
      date_of_birth: DateOfBirth,
      nationality: Nationality,
      religion: Religion,
      alternate_no: AlternateNo,
      job_description_id: JobTypeId,

      emergency_contact_name: EmergencyContactName,
      emergency_phone_no: EmergencyPhoneNo,
      emergency_relationship: EmergencyRelationship,

      reference_name: ReferenceName,
      reference_email: ReferenceEmail,
      reference_relationship: ReferenceRelationship,
      reference_company: ReferenceCompany,
      reference_designation: ReferenceDesignation,
      reference_mobile_no: ReferenceMobileNo,

      reference_name_2: ReferenceName2,
      reference_email_2: ReferenceEmail2,
      reference_relationship_2: ReferenceRelationship2,
      reference_company_2: ReferenceCompany2,
      reference_designation_2: ReferenceDesignation2,
      reference_mobile_no_2: ReferenceMobileNo2,
      // Arrays
      educations: educations,
      experiences: experiences,

      status: RecruimentStatus,
      status_reason: StatusReason,
    }

    const url = isLoggedIn ? 'recruiments' : 'recruimentsform'
    wtApiCall(
      url + (editId > 0 ? '/' + editId : ''),
      formdata,
      editId > 0 ? 'put' : 'post',

      (response) => {
        notify.success(response.data)
        setIsSubmitting(false)
        if (isLoggedIn && props.onClose) {
          props.onClose()
        }
        if (!isLoggedIn) {
          setTimeout(() => {
            window.location.reload()
          }, 1000)
        }
      },
      (error) => {
        notify.error(error.message)
        setIsSubmitting(false)
      },
    )
  }

  const getData = () => {
    if (editId > 0) {
      wtApiCall(
        'recruiments/' + editId,
        {},
        'get',
        (response) => {
          const data = response.data // assuming your API returns { data: { ... } }

          setName(data.name || '')
          setIdentityType(data.identity_type || 1)
          setCnic(data.cnic || '')
          setCnicIssueDate(data.cnic_issue_date || '')
          setCnicExpiryDate(data.cnic_expiry_date || '')
          setPositionAppliedFor(data.position_applied_for || '')
          setGender(data.gender || '')
          setmaritalStatus(data.marital_status || '')
          setSourceInfo(data.source_info || '')
          setCurrentSalary(data.current_salary || 0)
          setExpectedSalary(data.expected_salary || 0)
          setNoticePeriod(data.notice_period || '')
          setAddress(data.address || '')
          setEmail(data.email || '')
          setMobileNo(data.mobile_no || '')
          setDateOfBirth(data.date_of_birth || '')
          setNationality(data.nationality || '')
          setReligion(data.religion || 'Islam')
          setAlternateNo(data.alternate_no || '')
          setJobTypeId(data.job_description_id || '')

          setEmergencyContactName(data.emergency_contact_name || '')
          setEmergencyPhoneNo(data.emergency_phone_no || '')
          setEmergencyRelationship(data.emergency_relationship || '')

          setReferenceName(data.reference_name || '')
          setReferenceEmail(data.reference_email || '')
          setReferenceRelationship(data.reference_relationship || '')
          setReferenceCompany(data.reference_company || '')
          setReferenceDesignation(data.reference_designation || '')
          setReferenceMobileNo(data.reference_mobile_no || '')

          setReferenceName2(data.reference_name2 || '')
          setReferenceEmail2(data.reference_email2 || '')
          setReferenceRelationship2(data.reference_relationship2 || '')
          setReferenceCompany2(data.reference_company2 || '')
          setReferenceDesignation2(data.reference_designation2 || '')
          setReferenceMobileNo2(data.reference_mobile_no2 || '')

          setRecruimentStatus(data.status)
          setStatusReason(data.status_reason)
          // Handle JSON-encoded arrays
          setEducations(data.educations ? data.educations : [])
          setExperiences(data.experiences ? data.experiences : [])
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error.message)
          setIsLoading(false)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    Base.dropdownData('job_type', { ...(!isLoggedIn && { token: token }) }, [setJobType], 1)
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }

  return (
    <>
      <div style={{ padding: !isLoggedIn ? '2%' : 0 }}>
        <CRow>
          <CCol md={12}>
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">
                  {isLoggedIn ? (
                    <>{viewOnly ? 'View' : editId ? 'Edit' : 'Add New'} Recruitments</>
                  ) : (
                    'Recruitments Form'
                  )}
                </CCardTitle>
              </CCardHeader>
              <CCardBody>
                {isLoggedIn && (
                  <>
                    <CButton className="btn-sm" color="warning" onClick={() => props.onClose()}>
                      <i className="fa fa-arrow-left"></i> Back
                    </CButton>
                    <br />
                    <br />
                  </>
                )}
                <CForm>
                  <CRow>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Name of Candidate (as per CNIC): *</label>
                        <CFormInput
                          placeholder="Name of Candidate "
                          value={Name}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setName(ev.target.value)}
                          className={errors.name ? 'is-invalid' : ''}
                        />
                        {errors.name && <ErrorMessage messages={errors.name} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Identity Type</label>
                        <WidgetSelector
                          options={identityTypeOptions}
                          placeHolder={'Select Identity Type'}
                          selectedValue={IdentityType}
                          viewOnly={viewOnly || editId}
                          onChange={(values) => setIdentityType(values.value)}
                        />
                      </div>
                    </CCol>
                    {IdentityType === 2 && (
                      <>
                        <CCol md={4}>
                          <div className="form-group">
                            <label>CNIC *</label>
                            <CnicInput
                              placeholder="Enter CNIC"
                              value={Cnic}
                              readOnly={viewOnly || editId}
                              onChange={(ev) => setCnic(ev.target.value)}
                              className={errors.cnic ? 'is-invalid' : ''}
                            />
                            {errors.cnic && <ErrorMessage messages={errors.cnic} />}
                          </div>
                        </CCol>
                        <CCol md={4}>
                          <div className="form-group">
                            <label>CNIC Issue Date *</label>
                            <WidgetDatePicker
                              value={CnicIssueDate}
                              setDate={setCnicIssueDate}
                              disabled={viewOnly || editId}
                              placeholder="Select Cnic Issue Date"
                              className={errors.cnic_issue_date ? 'is-invalid' : ''}
                            />
                            {errors.cnic_issue_date && (
                              <ErrorMessage messages={errors.cnic_issue_date} />
                            )}
                          </div>
                        </CCol>
                        <CCol md={4}>
                          <div className="form-group">
                            <label>CNIC Expiry Date *</label>
                            <WidgetDatePicker
                              value={CnicExpiryDate}
                              disabled={viewOnly || editId}
                              setDate={setCnicExpiryDate}
                              placeholder="Select Cnic Expiry Date"
                              className={errors.cnic_expiry_date ? 'is-invalid' : ''}
                            />
                            {errors.cnic_expiry_date && (
                              <ErrorMessage messages={errors.cnic_expiry_date} />
                            )}
                          </div>
                        </CCol>
                      </>
                    )}
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Position Applied For</label>
                        <WidgetJobTypeSelector
                          job_type={JobType}
                          displayValue={JobTypeName}
                          value={JobTypeId}
                          viewOnly={viewOnly || editId}
                          placeholder="Select Job Type"
                          onChange={(values) => changeValues('job_type_id', values)}
                          reloadDropdownData={() =>
                            Base.dropdownData(
                              'job_type',
                              { ...(!isLoggedIn && { token: token }) },
                              [setJobType],
                              1,
                            )
                          }
                        />
                      </div>
                    </CCol>

                    <CCol md={4}>
                      <div className="form-group">
                        <label>Gender</label>
                        <WidgetSelector
                          options={genderOptions}
                          placeHolder={'Please Select'}
                          selectedValue={Gender}
                          viewOnly={viewOnly || editId}
                          onChange={(values) => setGender(values.value)}
                        />
                        {errors.gender && <ErrorMessage messages={errors.gender} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Marital Status</label>
                        <WidgetSelector
                          options={maritalstatusOptions}
                          placeHolder={'Please Select'}
                          selectedValue={MaritalStatus}
                          viewOnly={viewOnly || editId}
                          onChange={(values) => setmaritalStatus(values.value)}
                        />
                        {errors.marital_status && <ErrorMessage messages={errors.marital_status} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label> How did you get to know about this job?: </label>
                        <CFormInput
                          placeholder="Job Info..."
                          value={SourceInfo}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setSourceInfo(ev.target.value)}
                          className={errors.source_info ? 'is-invalid' : ''}
                        />
                        {errors.source_info && <ErrorMessage messages={errors.source_info} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label> Current Salary</label>
                        <CFormInput
                          placeholder="Current Salary"
                          type="number"
                          value={CurrentSalary}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setCurrentSalary(ev.target.value)}
                          className={errors.current_salary ? 'is-invalid' : ''}
                        />
                        {errors.current_salary && <ErrorMessage messages={errors.current_salary} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Expected Salary</label>
                        <CFormInput
                          placeholder="Expected Salary"
                          type="number"
                          value={ExpectedSalary}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setExpectedSalary(ev.target.value)}
                          className={errors.expected_salary ? 'is-invalid' : ''}
                        />
                        {errors.expected_salary && (
                          <ErrorMessage messages={errors.expected_salary} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Period Required for Joining: </label>
                        <CFormInput
                          placeholder="Required Period For Joining In days"
                          value={NoticePeriod}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setNoticePeriod(ev.target.value)}
                          className={errors.notice_period ? 'is-invalid' : ''}
                        />
                        {errors.notice_period && <ErrorMessage messages={errors.notice_period} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Address </label>
                        <CFormInput
                          placeholder="Enter Address"
                          value={Address}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setAddress(ev.target.value)}
                          className={errors.address ? 'is-invalid' : ''}
                        />
                        {errors.address && <ErrorMessage messages={errors.address} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Email *</label>
                        <CFormInput
                          placeholder="Enter Email"
                          type="email"
                          value={Email}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setEmail(ev.target.value)}
                          className={errors.email ? 'is-invalid' : ''}
                        />
                        {errors.email && <ErrorMessage messages={errors.email} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Mobile No *</label>
                        <PhoneInput
                          placeholder="Enter Mobile no."
                          value={MobileNo}
                          readOnly={viewOnly || editId}
                          onChange={(ev) => setMobileNo(ev.target.value)}
                          className={errors.mobile_no ? 'is-invalid' : ''}
                        />
                        {errors.mobile_no && <ErrorMessage messages={errors.mobile_no} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Date of Birth</label>
                        <WidgetDatePicker
                          value={DateOfBirth}
                          disabled={viewOnly || editId}
                          setDate={setDateOfBirth}
                          placeholder="Select Date of Birth"
                          className={errors.date_of_birth ? 'is-invalid' : ''}
                        />
                        {errors.date_of_birth && <ErrorMessage messages={errors.date_of_birth} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Nationality</label>
                        <CFormInput
                          placeholder="Enter Nationality"
                          value={Nationality}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setNationality(ev.target.value)}
                          className={errors.nationality ? 'is-invalid' : ''}
                        />
                        {errors.nationality && <ErrorMessage messages={errors.nationality} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Religion</label>
                        <WidgetSelector
                          options={religionstatusOptions}
                          placeHolder={'Please Select'}
                          selectedValue={Religion}
                          viewOnly={viewOnly || editId}
                          onChange={(values) => setReligion(values.value)}
                        />
                        {errors.religion && <ErrorMessage messages={errors.religion} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Alternate No</label>
                        <CFormInput
                          placeholder="Enter Alternate no."
                          value={AlternateNo}
                          readOnly={viewOnly || editId}
                          onChange={(ev) => setAlternateNo(ev.target.value)}
                          className={errors.alternate_no ? 'is-invalid' : ''}
                        />
                        {errors.alternate_no && <ErrorMessage messages={errors.alternate_no} />}
                      </div>
                    </CCol>
                  </CRow>
                  <br />
                  <CRow>
                    <CCol md={8}>
                      <h4>Educational Information:</h4>
                    </CCol>
                    <CCol md={4}>
                      {!viewOnly && !editId && (
                        <CButton
                          color="success"
                          className="text-white"
                          size="sm"
                          style={{ float: 'right' }}
                          onClick={addEducationRow}
                        >
                          Add New
                        </CButton>
                      )}
                    </CCol>
                  </CRow>
                  <hr></hr>

                  {/* Header row with Action column */}
                  <CRow className="mt-2">
                    <CCol md={3}>
                      <strong>Institute/University</strong>
                    </CCol>
                    <CCol md={2}>
                      <strong>Degree/Certificate</strong>
                    </CCol>
                    <CCol md={2}>
                      <strong>Year From</strong>
                    </CCol>
                    <CCol md={2}>
                      <strong>Year To</strong>
                    </CCol>
                    <CCol md={2}>
                      <strong>CGPA/Devision</strong>
                    </CCol>
                    <CCol md={1}>
                      <strong>Action</strong>
                    </CCol>
                  </CRow>
                  <hr></hr>

                  {/* Dynamic rows */}
                  {educations.map((edu, idx) => (
                    <CRow key={idx} className="mb-2">
                      <CCol md={3}>
                        <CFormInput
                          value={edu.Institute_university}
                          placeholder="Institute/University"
                          disabled={viewOnly || editId}
                          onChange={(e) =>
                            handleEducationChange(idx, 'Institute_university', e.target.value)
                          }
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          value={edu.degree_certificate}
                          placeholder="Degree/Certificate"
                          disabled={viewOnly || editId}
                          onChange={(e) =>
                            handleEducationChange(idx, 'degree_certificate', e.target.value)
                          }
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          value={edu.year_from}
                          disabled={viewOnly || editId}
                          placeholder="Year From"
                          onChange={(e) => handleEducationChange(idx, 'year_from', e.target.value)}
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          value={edu.year_to}
                          disabled={viewOnly || editId}
                          placeholder="Year To"
                          onChange={(e) => handleEducationChange(idx, 'year_to', e.target.value)}
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          value={edu.cgpa_devision}
                          disabled={viewOnly || editId}
                          placeholder="CGPA/Devision"
                          onChange={(e) =>
                            handleEducationChange(idx, 'cgpa_devision', e.target.value)
                          }
                        />
                      </CCol>
                      <CCol md={1}>
                        {(!isLoggedIn || (viewOnly == 0 && editId == 0)) && (
                          <CButton
                            color="danger"
                            shape="rounded-pill"
                            className="text-white"
                            size="sm"
                            onClick={() => removeEducationRow(idx)}
                          >
                            <CIcon icon={cilTrash} />
                          </CButton>
                        )}
                      </CCol>
                    </CRow>
                  ))}
                  <br />
                  <CRow>
                    <CCol md={8}>
                      <h4>Professional Experience:</h4>
                    </CCol>
                    <CCol md={4}>
                      {!viewOnly && !editId && (
                        <CButton
                          color="success"
                          className="text-white"
                          size="sm"
                          style={{ float: 'right' }}
                          onClick={addExperienceRow}
                        >
                          Add New
                        </CButton>
                      )}
                    </CCol>
                  </CRow>
                  <hr />
                  <CRow className="mt-2">
                    <CCol md={3}>
                      <strong>Company Name</strong>
                    </CCol>
                    <CCol md={2}>
                      <strong>Designation</strong>
                    </CCol>
                    <CCol md={2}>
                      <strong>Year From</strong>
                    </CCol>
                    <CCol md={2}>
                      <strong>Year To</strong>
                    </CCol>
                    <CCol md={2}>
                      <strong>Reason</strong>
                    </CCol>
                    <CCol md={1}>
                      <strong>Action</strong>
                    </CCol>
                  </CRow>
                  <hr />
                  {/* Dynamic rows */}
                  {experiences.map((edu, idx) => (
                    <CRow key={idx} className="mb-2">
                      <CCol md={3}>
                        <CFormInput
                          value={edu.company_name}
                          placeholder="Company Name"
                          disabled={viewOnly || editId}
                          onChange={(e) =>
                            handleExperienceChange(idx, 'company_name', e.target.value)
                          }
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          value={edu.designation}
                          placeholder="Designation"
                          disabled={viewOnly || editId}
                          onChange={(e) =>
                            handleExperienceChange(idx, 'designation', e.target.value)
                          }
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          value={edu.year_from}
                          placeholder="Year From"
                          disabled={viewOnly || editId}
                          onChange={(e) => handleExperienceChange(idx, 'year_from', e.target.value)}
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          value={edu.year_to}
                          disabled={viewOnly || editId}
                          placeholder="Year To"
                          onChange={(e) => handleExperienceChange(idx, 'year_to', e.target.value)}
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          value={edu.reason}
                          disabled={viewOnly || editId}
                          placeholder="Reason"
                          onChange={(e) => handleExperienceChange(idx, 'reason', e.target.value)}
                        />
                      </CCol>
                      <CCol md={1}>
                        {(!isLoggedIn || (viewOnly == 0 && editId == 0)) && (
                          <CButton
                            color="danger"
                            shape="rounded-pill"
                            className="text-white"
                            size="sm"
                            onClick={() => removeExperienceRow(idx)}
                          >
                            <CIcon icon={cilTrash} />
                          </CButton>
                        )}
                      </CCol>
                    </CRow>
                  ))}

                  <br></br>
                  <CRow>
                    <CCol md={9}>
                      <h4>Employment Reference:</h4>
                    </CCol>
                  </CRow>

                  <CRow>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Name</label>
                        <CFormInput
                          placeholder="Name of Reference "
                          value={ReferenceName}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceName(ev.target.value)}
                          className={errors.reference_name ? 'is-invalid' : ''}
                        />
                        {errors.reference_name && <ErrorMessage messages={errors.reference_name} />}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Relationship</label>
                        <CFormInput
                          placeholder="Relationship"
                          value={ReferenceRelationship}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceRelationship(ev.target.value)}
                          className={errors.reference_relationship ? 'is-invalid' : ''}
                        />
                        {errors.reference_relationship && (
                          <ErrorMessage messages={errors.reference_relationship} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Mobile No</label>
                        <PhoneInput
                          placeholder="Enter Reference Mobile no."
                          value={ReferenceMobileNo}
                          readOnly={viewOnly || editId}
                          onChange={(ev) => setReferenceMobileNo(ev.target.value)}
                          className={errors.reference_mobile_no ? 'is-invalid' : ''}
                        />
                        {errors.reference_mobile_no && (
                          <ErrorMessage messages={errors.reference_mobile_no} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Email</label>
                        <CFormInput
                          placeholder="Enter Reference Email"
                          type="email"
                          value={ReferenceEmail}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceEmail(ev.target.value)}
                          className={errors.reference_email ? 'is-invalid' : ''}
                        />
                        {errors.reference_email && (
                          <ErrorMessage messages={errors.reference_email} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Designation</label>
                        <CFormInput
                          placeholder="Designation "
                          value={ReferenceDesignation}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceDesignation(ev.target.value)}
                          className={errors.reference_relationship ? 'is-invalid' : ''}
                        />
                        {errors.reference_relationship && (
                          <ErrorMessage messages={errors.reference_relationship} />
                        )}
                      </div>
                    </CCol>

                    <CCol md={4}>
                      <div className="form-group">
                        <label>Company Name</label>
                        <CFormInput
                          placeholder="Company Name "
                          value={ReferenceCompany}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceCompany(ev.target.value)}
                          className={errors.reference_company_name ? 'is-invalid' : ''}
                        />
                        {errors.reference_company_name && (
                          <ErrorMessage messages={errors.reference_company_name} />
                        )}
                      </div>
                    </CCol>

                    <CCol md={4}>
                      <div className="form-group">
                        <label>Reference Name #2</label>
                        <CFormInput
                          placeholder="Name of Reference #2"
                          value={ReferenceName2}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceName2(ev.target.value)}
                          className={errors.reference_name2 ? 'is-invalid' : ''}
                        />
                        {errors.reference_name2 && (
                          <ErrorMessage messages={errors.reference_name2} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Relationship</label>
                        <CFormInput
                          placeholder="Relationship"
                          value={ReferenceRelationship2}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceRelationship2(ev.target.value)}
                          className={errors.reference_relationship2 ? 'is-invalid' : ''}
                        />
                        {errors.reference_relationship2 && (
                          <ErrorMessage messages={errors.reference_relationship2} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Mobile No</label>
                        <PhoneInput
                          placeholder="Enter Reference Mobile no."
                          value={ReferenceMobileNo2}
                          readOnly={viewOnly || editId}
                          onChange={(ev) => setReferenceMobileNo2(ev.target.value)}
                          className={errors.reference_mobile_no2 ? 'is-invalid' : ''}
                        />
                        {errors.reference_mobile_no2 && (
                          <ErrorMessage messages={errors.reference_mobile_no2} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Email</label>
                        <CFormInput
                          placeholder="Enter Reference Email"
                          type="email"
                          value={ReferenceEmail2}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceEmail2(ev.target.value)}
                          className={errors.reference_email2 ? 'is-invalid' : ''}
                        />
                        {errors.reference_email2 && (
                          <ErrorMessage messages={errors.reference_email2} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Designation</label>
                        <CFormInput
                          placeholder="Designation "
                          value={ReferenceDesignation2}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceDesignation2(ev.target.value)}
                          className={errors.reference_designation2 ? 'is-invalid' : ''}
                        />
                        {errors.reference_designation2 && (
                          <ErrorMessage messages={errors.reference_designation2} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Company Name </label>
                        <CFormInput
                          placeholder="Company Name "
                          value={ReferenceCompany2}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setReferenceCompany2(ev.target.value)}
                          className={errors.reference_company_name2 ? 'is-invalid' : ''}
                        />
                        {errors.reference_company_name2 && (
                          <ErrorMessage messages={errors.reference_company_name2} />
                        )}
                      </div>
                    </CCol>
                  </CRow>
                  <br></br>
                  <CRow>
                    <CCol md={9}>
                      <h4>Emergency Contact:</h4>
                    </CCol>
                  </CRow>
                  <CRow>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Emergency Contact Name</label>
                        <CFormInput
                          placeholder="Emergency Contact Name "
                          value={EmergencyContactName}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setEmergencyContactName(ev.target.value)}
                          className={errors.emergency_contact_name ? 'is-invalid' : ''}
                        />
                        {errors.emergency_contact_name && (
                          <ErrorMessage messages={errors.emergency_contact_name} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Relationship</label>
                        <CFormInput
                          placeholder="Emergency Relationship"
                          value={EmergencyRelationship}
                          disabled={viewOnly || editId}
                          onChange={(ev) => setEmergencyRelationship(ev.target.value)}
                          className={errors.emergency_relationship ? 'is-invalid' : ''}
                        />
                        {errors.emergency_relationship && (
                          <ErrorMessage messages={errors.emergency_relationship} />
                        )}
                      </div>
                    </CCol>
                    <CCol md={4}>
                      <div className="form-group">
                        <label>Emergency Phone No.</label>
                        <PhoneInput
                          placeholder="Enter Emergency Phone no."
                          value={EmergencyPhoneNo}
                          type="number"
                          readOnly={viewOnly || editId}
                          onChange={(ev) => setEmergencyPhoneNo(ev.target.value)}
                          className={errors.emergency_phone_no ? 'is-invalid' : ''}
                        />
                        {errors.emergency_phone_no && (
                          <ErrorMessage messages={errors.emergency_phone_no} />
                        )}
                      </div>
                    </CCol>
                  </CRow>
                  {editId > 0 && viewOnly == 0 && (
                    <CRow>
                      <CCol md={4}>
                        <div className="form-group">
                          <label>Status</label>
                          <WidgetSelector
                            options={APPROVAL_STATUS_DROPDOWN_OPTIONS}
                            placeHolder={'Please Select'}
                            selectedValue={RecruimentStatus}
                            onChange={(values) => changeValues('status', values)}
                            value={RecruimentStatus}
                          />
                          {errors.status && <ErrorMessage messages={errors.status} />}
                        </div>
                      </CCol>

                      <CCol md={4}>
                        <div className="form-group">
                          <label>Reason</label>
                          <CFormTextarea
                            placeholder="Reason for Approve/Reject!"
                            value={StatusReason}
                            onChange={(ev) => setStatusReason(ev.target.value)}
                            className={errors.status_reason ? 'is-invalid' : ''}
                          />
                          {errors.status_reason && <ErrorMessage messages={errors.status_reason} />}
                        </div>
                      </CCol>
                    </CRow>
                  )}
                </CForm>
                <br />
                <br />
                <br />
                <br />
                {!viewOnly && (
                  <div style={{ float: 'right' }}>
                    {isSubmitting ? (
                      <div className="d-flex align-items-center">
                        <div className="spinner-border text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                        <span className="ms-2">Submitting...</span>
                      </div>
                    ) : (
                      <CButton color="primary" onClick={() => save()}>
                        Submit
                      </CButton>
                    )}
                  </div>
                )}
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </div>
    </>
  )
}
