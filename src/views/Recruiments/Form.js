import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CForm, CFormInput, CRow, } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage, } from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import WidgetSelector from '../../widgets/Selectors/WidgetSelector'
import { genderOptions, maritalstatusOptions, religionstatusOptions, } from '../../helpers/commons/dropdownOptions'
import PhoneInput from '../../widgets/InputFields/PhoneInput'
import BaseListing from 'src/BaseListings'
import CnicInput from '../../widgets/InputFields/CnicInput'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import '../../../node_modules/font-awesome/css/font-awesome.min.css'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
export default function Form(props) {
  const Base = new BaseListing()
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


  const [educations, setEducations] = useState([
    { degree_certificate: '', institute_university: '', year_from: '', year_to: '', cgpa_devision: '' },
  ])

  const [experiences, setExperiences] = useState([
    { company_name: '', designation: '', year_from: '', year_to: '', reason: '' },

  ])

  const addEducationRow = () => {
    setEducations([...educations, { degree_certificate: '', institute_university: '', year_from: '', year_to: '', cgpa_devision: '' }])
  }

  const removeEducationRow = (index) => {
    const updated = educations.filter((_, i) => i !== index)
    setEducations(updated)
  }

  const addExperienceRow = () => {
    setExperiences([...experiences, { company_name: '', designation: '', year_from: '', year_to: '', reason: '' }])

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

  const save = () => {
    setIsDisabled(true)

    const formdata = {
      name: Name,
      cnic: Cnic,
      cnic_issue_date: CnicIssueDate,
      cnic_expiry_date: CnicExpiryDate,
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

      // Emergency contact
      emergency_contact_name: EmergencyContactName,
      emergency_phone_no: EmergencyPhoneNo,
      emergency_relationship: EmergencyRelationship,

      // Reference 1
      reference_name: ReferenceName,
      reference_email: ReferenceEmail,
      reference_relationship: ReferenceRelationship,
      reference_company: ReferenceCompany,
      reference_designation: ReferenceDesignation,
      reference_mobile_no: ReferenceMobileNo,

      // Reference 2
      reference_name_2: ReferenceName2,
      reference_email_2: ReferenceEmail2,
      reference_relationship_2: ReferenceRelationship2,
      reference_company_2: ReferenceCompany2,
      reference_designation_2: ReferenceDesignation2,
      reference_mobile_no_2: ReferenceMobileNo2,
      // Arrays
      educations: educations,
      experiences: experiences,
    }
    wtApiCall(
      'recruiments' + (props.editId > 0 ? '/' + props.editId : ''),
      formdata,
      'post',
      (response) => {
        lzNotifySuccessMessage(response.data)
        props.onClose()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error.message)
      }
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
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  useEffect(() => {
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
              <CCardTitle className="text-white">New Recruiment</CCardTitle>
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
                    <div className="form-group">
                      <label>Name of Candidate (as per CNIC): *</label>
                      <CFormInput
                        placeholder="Name of Candidate "
                        value={Name}
                        onChange={(ev) => setName(ev.target.value)}
                        className={errors.name ? 'is-invalid' : ''}
                      />
                      {errors.name && <ErrorMessage messages={errors.name} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>CNIC *</label>
                      <CnicInput
                        placeholder="Enter CNIC"
                        value={Cnic}
                        onChange={(ev) => setCnic(ev.target.value)}
                        className={errors.cnic ? 'is-invalid' : ''}
                      />
                      {errors.cnic && <ErrorMessage messages={errors.cni} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>CNIC Issue Date *</label>
                      <WidgetDatePicker
                        value={CnicIssueDate}
                        setDate={setCnicIssueDate}
                        placeholder="Select Cnic Issue Date"
                        className={errors.cnic_issue_date ? 'is-invalid' : ''}
                      />
                      {errors.cnic_issue_date && <ErrorMessage messages={errors.cnic_issue_date} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>CNIC Expiry Date *</label>
                      <WidgetDatePicker
                        value={CnicExpiryDate}
                        setDate={setCnicExpiryDate}
                        placeholder="Select Cnic Expiry Date"
                        className={errors.cnic_expiry_date ? 'is-invalid' : ''}
                      />
                      {errors.cnic_expiry_date && (
                        <ErrorMessage messages={errors.cnic_expiry_date} />
                      )}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Position Applied For</label>
                      <CFormInput
                        placeholder="Position Applied For"
                        value={PositionAppliedFor}
                        onChange={(ev) => setPositionAppliedFor(ev.target.value)}
                        className={errors.position_applied_for ? 'is-invalid' : ''}
                      />
                      {errors.position_applied_for && <ErrorMessage messages={errors.position_applied_for} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Gender</label>
                      <WidgetSelector
                        options={genderOptions}
                        placeHolder={'Please Select'}
                        selectedValue={Gender}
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
                        type='number'
                        value={CurrentSalary}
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
                        type='number'
                        value={ExpectedSalary}
                        onChange={(ev) => setExpectedSalary(ev.target.value)}
                        className={errors.expected_salary ? 'is-invalid' : ''}
                      />
                      {errors.expected_salary && <ErrorMessage messages={errors.expected_salary} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Period Required for Joining: </label>
                      <CFormInput
                        placeholder="Required Period For Joining"
                        value={NoticePeriod}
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
                        onChange={(ev) => setAddress(ev.target.value)}
                        className={errors.address ? 'is-invalid' : ''}
                      />
                      {errors.address && (
                        <ErrorMessage messages={errors.address} />
                      )}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Email *</label>
                      <CFormInput
                        placeholder="Enter Email"
                        type="email"
                        value={Email}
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
                        onChange={(ev) => setAlternateNo(ev.target.value)}
                        className={errors.alternate_no ? 'is-invalid' : ''}
                      />
                      {errors.alternate_no && <ErrorMessage messages={errors.alternate_no} />}
                    </div>
                  </CCol>
                </CRow>
                <br />
                <CRow>
                  <CCol md={8}><h4>Educational Information:</h4></CCol>
                  <CCol md={4}>
                    <CButton color="success" className="text-white" size="sm" style={{ float: 'right' }} onClick={addEducationRow}>
                      Add New
                    </CButton>
                  </CCol>
                </CRow>
                <hr></hr>

                {/* Header row with Action column */}
                <CRow className="mt-2">
                  <CCol md={3}><strong>Institute/University</strong></CCol>
                  <CCol md={2}><strong>Degree/Certificate</strong></CCol>
                  <CCol md={2}><strong>Year From</strong></CCol>
                  <CCol md={2}><strong>Year To</strong></CCol>
                  <CCol md={2}><strong>CGPA/Devision</strong></CCol>
                  <CCol md={1}><strong>Action</strong></CCol>
                </CRow>
                <hr></hr>

                {/* Dynamic rows */}
                {educations.map((edu, idx) => (
                  <CRow key={idx} className="mb-2">
                    <CCol md={3}>
                      <CFormInput
                        value={edu.Institute_university}
                        placeholder='Institute/University'
                        onChange={(e) => handleEducationChange(idx, 'Institute_university', e.target.value)}
                      />
                    </CCol>
                    <CCol md={2}>
                      <CFormInput
                        value={edu.degree_certificate}
                        placeholder='Degree/Certificate'
                        onChange={(e) => handleEducationChange(idx, 'degree_certificate', e.target.value)}
                      />
                    </CCol>
                    <CCol md={2}>
                      <CFormInput
                        value={edu.year_from}
                        placeholder='Year From'
                        onChange={(e) => handleEducationChange(idx, 'year_from', e.target.value)}
                      />
                    </CCol>
                    <CCol md={2}>
                      <CFormInput
                        value={edu.year_to}
                        placeholder='Year To'
                        onChange={(e) => handleEducationChange(idx, 'year_to', e.target.value)}
                      />
                    </CCol>
                    <CCol md={2}>
                      <CFormInput
                        value={edu.cgpa_devision}
                        placeholder='CGPA/Devision'
                        onChange={(e) => handleEducationChange(idx, 'cgpa_devision', e.target.value)}
                      />
                    </CCol>
                    <CCol md={1}>
                      <CButton color="danger"
                        shape="rounded-pill"
                        className='text-white'
                        size="sm" onClick={() => removeEducationRow(idx)}>
                        <CIcon icon={cilTrash} />
                      </CButton>
                    </CCol>
                  </CRow>
                ))}



                <br />

                <CRow>
                  <CCol md={8}><h4>Professional Experience:</h4></CCol>
                  <CCol md={4}>
                    <CButton color="success" className="text-white" size="sm" style={{ float: 'right' }} onClick={addExperienceRow}>
                      Add New
                    </CButton>
                  </CCol>
                </CRow>
                <hr></hr>

                <CRow className="mt-2">
                  <CCol md={3}><strong>Company Name</strong></CCol>
                  <CCol md={2}><strong>Designation</strong></CCol>
                  <CCol md={2}><strong>Year From</strong></CCol>
                  <CCol md={2}><strong>Year To</strong></CCol>
                  <CCol md={2}><strong>Reason</strong></CCol>
                  <CCol md={1}><strong>Action</strong></CCol>
                </CRow>
                <hr></hr>

                {/* Dynamic rows */}
                {experiences.map((edu, idx) => (
                  <CRow key={idx} className="mb-2">
                    <CCol md={3}>
                      <CFormInput
                        value={edu.company_name}
                        placeholder='Company Name'
                        onChange={(e) => handleExperienceChange(idx, 'company_name', e.target.value)}
                      />
                    </CCol>
                    <CCol md={2}>
                      <CFormInput
                        value={edu.designation}
                        placeholder='Designation'
                        onChange={(e) => handleExperienceChange(idx, 'designation', e.target.value)}
                      />
                    </CCol>
                    <CCol md={2}>
                      <CFormInput
                        value={edu.year_from}
                        placeholder='Year From'
                        onChange={(e) => handleExperienceChange(idx, 'year_from', e.target.value)}
                      />
                    </CCol>
                    <CCol md={2}>
                      <CFormInput
                        value={edu.year_to}
                        placeholder='Year To'
                        onChange={(e) => handleExperienceChange(idx, 'year_to', e.target.value)}
                      />
                    </CCol>
                    <CCol md={2}>
                      <CFormInput
                        value={edu.reason}
                        placeholder='Reason'
                        onChange={(e) => handleExperienceChange(idx, 'reason', e.target.value)}
                      />
                    </CCol>
                    <CCol md={1}>
                      <CButton color="danger"
                        shape="rounded-pill"
                        className='text-white'
                        size="sm" onClick={() => removeExperienceRow(idx)}>
                        <CIcon icon={cilTrash} />
                      </CButton>
                    </CCol>
                  </CRow>
                ))}


                <br></br>
                <CRow>
                  <CCol md={9}><h4>Employment Reference:</h4></CCol>
                </CRow>

                <CRow>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Name</label>
                      <CFormInput
                        placeholder="Name of Reference "
                        value={ReferenceName}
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
                        onChange={(ev) => setReferenceRelationship(ev.target.value)}
                        className={errors.reference_relationship ? 'is-invalid' : ''}
                      />
                      {errors.reference_relationship && <ErrorMessage messages={errors.reference_relationship} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Mobile No</label>
                      <PhoneInput
                        placeholder="Enter Reference Mobile no."
                        value={ReferenceMobileNo}
                        onChange={(ev) => setReferenceMobileNo(ev.target.value)}
                        className={errors.reference_mobile_no ? 'is-invalid' : ''}
                      />
                      {errors.reference_mobile_no && <ErrorMessage messages={errors.reference_mobile_no} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Email</label>
                      <CFormInput
                        placeholder="Enter Reference Email"
                        type="email"
                        value={ReferenceEmail}
                        onChange={(ev) => setReferenceEmail(ev.target.value)}
                        className={errors.reference_email ? 'is-invalid' : ''}
                      />
                      {errors.reference_email && <ErrorMessage messages={errors.reference_email} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Designation</label>
                      <CFormInput
                        placeholder="Designation "
                        value={ReferenceDesignation}
                        onChange={(ev) => setReferenceDesignation(ev.target.value)}
                        className={errors.reference_relationship ? 'is-invalid' : ''}
                      />
                      {errors.reference_relationship && <ErrorMessage messages={errors.reference_relationship} />}
                    </div>
                  </CCol>

                  <CCol md={4}>
                    <div className="form-group">
                      <label>Company Name</label>
                      <CFormInput
                        placeholder="Company Name "
                        value={ReferenceCompany}
                        onChange={(ev) => setReferenceCompany(ev.target.value)}
                        className={errors.reference_company_name ? 'is-invalid' : ''}
                      />
                      {errors.reference_company_name && <ErrorMessage messages={errors.reference_company_name} />}
                    </div>
                  </CCol>


                  <CCol md={4}>
                    <div className="form-group">
                      <label>Reference Name #2</label>
                      <CFormInput
                        placeholder="Name of Reference #2"
                        value={ReferenceName2}
                        onChange={(ev) => setReferenceName2(ev.target.value)}
                        className={errors.reference_name2 ? 'is-invalid' : ''}
                      />
                      {errors.reference_name2 && <ErrorMessage messages={errors.reference_name2} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Relationship</label>
                      <CFormInput
                        placeholder="Relationship"
                        value={ReferenceRelationship2}
                        onChange={(ev) => setReferenceRelationship2(ev.target.value)}
                        className={errors.reference_relationship2 ? 'is-invalid' : ''}
                      />
                      {errors.reference_relationship2 && <ErrorMessage messages={errors.reference_relationship2} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Mobile No</label>
                      <PhoneInput
                        placeholder="Enter Reference Mobile no."
                        value={ReferenceMobileNo2}
                        onChange={(ev) => setReferenceMobileNo2(ev.target.value)}
                        className={errors.reference_mobile_no2 ? 'is-invalid' : ''}
                      />
                      {errors.reference_mobile_no2 && <ErrorMessage messages={errors.reference_mobile_no2} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Email</label>
                      <CFormInput
                        placeholder="Enter Reference Email"
                        type="email"
                        value={ReferenceEmail2}
                        onChange={(ev) => setReferenceEmail2(ev.target.value)}
                        className={errors.reference_email2 ? 'is-invalid' : ''}
                      />
                      {errors.reference_email2 && <ErrorMessage messages={errors.reference_email2} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Designation</label>
                      <CFormInput
                        placeholder="Designation "
                        value={ReferenceDesignation2}
                        onChange={(ev) => setReferenceDesignation2(ev.target.value)}
                        className={errors.reference_designation2 ? 'is-invalid' : ''}
                      />
                      {errors.reference_designation2 && <ErrorMessage messages={errors.reference_designation2} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Company Name </label>
                      <CFormInput
                        placeholder="Company Name "
                        value={ReferenceCompany2}
                        onChange={(ev) => setReferenceCompany2(ev.target.value)}
                        className={errors.reference_company_name2 ? 'is-invalid' : ''}
                      />
                      {errors.reference_company_name2 && <ErrorMessage messages={errors.reference_company_name2} />}
                    </div>
                  </CCol>
                </CRow>

                <br></br>
                <CRow>
                  <CCol md={9}><h4>Emergency Contact:</h4></CCol>
                </CRow>
                <CRow>

                  <CCol md={4}>
                    <div className="form-group">
                      <label>Emergency Contact Name</label>
                      <CFormInput
                        placeholder="Emergency Contact Name "
                        value={EmergencyContactName}
                        onChange={(ev) => setEmergencyContactName(ev.target.value)}
                        className={errors.emergency_contact_name ? 'is-invalid' : ''}
                      />
                      {errors.emergency_contact_name && <ErrorMessage messages={errors.emergency_contact_name} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Relationship</label>
                      <CFormInput
                        placeholder="Emergency Relationship"
                        value={EmergencyRelationship}
                        onChange={(ev) => setEmergencyRelationship(ev.target.value)}
                        className={errors.emergency_relationship ? 'is-invalid' : ''}
                      />
                      {errors.emergency_relationship && <ErrorMessage messages={errors.emergency_relationship} />}
                    </div>
                  </CCol>
                  <CCol md={4}>
                    <div className="form-group">
                      <label>Emergency Phone No.</label>
                      <PhoneInput
                        placeholder="Enter Emergency Phone no."
                        value={EmergencyPhoneNo}
                        onChange={(ev) => setEmergencyPhoneNo(ev.target.value)}
                        className={errors.emergency_phone_no ? 'is-invalid' : ''}
                      />
                      {errors.emergency_phone_no && <ErrorMessage messages={errors.emergency_phone_no} />}
                    </div>
                  </CCol>
                </CRow>

              </CForm>
              <br />
              <br /><br />
              <br /><br />
              <br />
              <CButton color="primary" style={{ float: 'right' }} onClick={() => save()} >
                Submit
              </CButton>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
