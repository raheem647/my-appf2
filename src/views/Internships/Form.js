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
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import PhoneInput from '../../widgets/InputFields/PhoneInput'
import CnicInput from '../../widgets/InputFields/CnicInput'
import ImgCrop from 'antd-img-crop'
import { Upload } from 'antd'
import '../../../node_modules/font-awesome/css/font-awesome.min.css'

export default function Form(props) {
  const { onClose, editId, viewOnly } = props
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [FirstName, setFirstName] = useState('')
  const [LastName, setLastName] = useState('')
  const [Address, setAddress] = useState('')
  const [City, setCity] = useState('')
  const [State, setState] = useState('')
  const [ZipCode, setZipCode] = useState('')
  const [MobilePhone, setMobilePhone] = useState('')
  const [HomePhone, setHomePhone] = useState('')
  const [Email, setEmail] = useState('')
  const [Cnic, setCnic] = useState('')
  const [UniversityName, setUniversityName] = useState('')
  const [InternshipFacilitiedThrough, setInternshipFacilitiedThrough] = useState('')
  const [FatherName, setFatherName] = useState('')
  const [FatherEmployer, setFatherEmployer] = useState('')
  const [EmergencyFirstName, setEmergencyFirstName] = useState('')
  const [EmergencyLastName, setEmergencyLastName] = useState('')
  const [EmergencyAddress, setEmergencyAddress] = useState('')
  const [EmergencyCity, setEmergencyCity] = useState('')
  const [EmergencyState, setEmergencyState] = useState('')
  const [EmergencyZipCode, setEmergencyZipCode] = useState('')
  const [EmergencyPrimaryPhone, setEmergencyPrimaryPhone] = useState('')
  const [EmergencyAlternatePhone, setEmergencyAlternatePhone] = useState('')
  const [RelationshipWithEmployee, setRelationshipWithEmployee] = useState('')
  const [attachments, setAttachments] = useState([])
  const [errors, setErrors] = useState([])

  const save = () => {
    setIsDisabled(true)
    const formdata = new FormData()
    formdata.append('first_name', FirstName)
    formdata.append('last_name', LastName)
    formdata.append('address', Address)
    formdata.append('city', City)
    formdata.append('state', State)
    formdata.append('zip_code', ZipCode)
    formdata.append('mobile_phone', MobilePhone)
    formdata.append('home_phone', HomePhone)
    formdata.append('email', Email)
    formdata.append('cnic', Cnic)
    formdata.append('university_name', UniversityName)
    formdata.append('internship_facilitied_through', InternshipFacilitiedThrough)
    formdata.append('father_name', FatherName)
    formdata.append('father_employer', FatherEmployer)
    formdata.append('emergency_first_name', EmergencyFirstName)
    formdata.append('emergency_last_name', EmergencyLastName)
    formdata.append('emergency_address', EmergencyAddress)
    formdata.append('emergency_city', EmergencyCity)
    formdata.append('emergency_state', EmergencyState)
    formdata.append('emergency_zip_code', EmergencyZipCode)
    formdata.append('emergency_primary_phone', EmergencyPrimaryPhone)
    formdata.append('emergency_alternate_phone', EmergencyAlternatePhone)
    formdata.append('relationship_with_employee', RelationshipWithEmployee)

    attachments.map((item) => formdata.append('attachments[]', item))
    wtApiCall(
      'internships' + (editId > 0 ? '-update/' + editId : ''),
      formdata,
      'put',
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
        'internships/' + editId,
        {},
        'get',
        (response) => {
          setFirstName(response.data.first_name)
          setLastName(response.data.last_name)
          setAddress(response.data.address)
          setCity(response.data.city)
          setState(response.data.state)
          setZipCode(response.data.zip_code)
          setMobilePhone(response.data.mobile_phone)
          setHomePhone(response.data.home_phone)
          setEmail(response.data.email)
          setCnic(response.data.cnic)
          setUniversityName(response.data.university_name)
          setInternshipFacilitiedThrough(response.data.internship_facilitied_through)
          setFatherName(response.data.father_name)
          setFatherEmployer(response.data.father_employer)
          setEmergencyFirstName(response.data.emergency_first_name)
          setEmergencyLastName(response.data.emergency_last_name)
          setEmergencyAddress(response.data.emergency_address)
          setEmergencyCity(response.data.emergency_city)
          setEmergencyState(response.data.emergency_state)
          setEmergencyZipCode(response.data.emergency_zip_code)
          setEmergencyPrimaryPhone(response.data.emergency_primary_phone)
          setEmergencyAlternatePhone(response.data.emergency_alternate_phone)
          setRelationshipWithEmployee(response.data.relationship_with_employee)
          setAttachments(response.data.attachment)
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

  const onChange = (e) => {
    setAttachments(e)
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
            <CCardTitle className="text-white">
              {editId ? 'Edit' : 'Add New'} Internee Information
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>
            <br />
            <br />
            {/* <CRow>
              <CCol md={3}>
                <ImgCrop rotationSlider>
                  <Upload
                    beforeUpload={() => false}
                    listType="picture-circle"
                    fileList={attachments}
                    onChange={(ev) => onChangePicture(ev.fileList)}
                    onPreview={onPreview}
                    disabled={editId ? editId : false}
                  >
                    {attachments.length <= 0 && '+ Upload'}
                  </Upload>
                </ImgCrop>
              </CCol>
            </CRow>
            <hr />
            <br /> */}
            <CForm>
              <CRow>
                <h4>Personal Information:</h4>
                <CCol md={4}>
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label>First Name</label>
                    <CFormInput
                      placeholder="Enter first Name"
                      value={FirstName}
                      onChange={(ev) => setFirstName(ev.target.value)}
                      className={errors.first_name ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.first_name && <ErrorMessage messages={errors.first_name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Last Name</label>
                    <CFormInput
                      placeholder="Enter Last Name"
                      value={LastName}
                      onChange={(ev) => setLastName(ev.target.value)}
                      className={errors.last_name ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.last_name && <ErrorMessage messages={errors.last_name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Address</label>
                    <CFormInput
                      placeholder="Enter Address"
                      value={Address}
                      onChange={(ev) => setAddress(ev.target.value)}
                      className={errors.address ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.address && <ErrorMessage messages={errors.address} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>City</label>
                    <CFormInput
                      placeholder="Enter City"
                      value={City}
                      onChange={(ev) => setCity(ev.target.value)}
                      className={errors.city ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.city && <ErrorMessage messages={errors.city} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>State</label>
                    <CFormInput
                      placeholder="Enter State"
                      value={State}
                      onChange={(ev) => setState(ev.target.value)}
                      className={errors.state ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.state && <ErrorMessage messages={errors.state} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Zip Code</label>
                    <CFormInput
                      placeholder="Enter Zip Code"
                      type="number"
                      value={ZipCode}
                      onChange={(ev) => setZipCode(ev.target.value)}
                      className={errors.zip_code ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.zip_code && <ErrorMessage messages={errors.zip_code} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>CNIC</label>
                    <CnicInput
                      placeholder="Enter CNIC"
                      value={Cnic}
                      onChange={(ev) => setCnic(ev.target.value)}
                      className={errors.cnic ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.cnic && <ErrorMessage messages={errors.cnic} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label>Mobile Phone</label>
                    <PhoneInput
                      placeholder="Enter Mobile Phone"
                      value={MobilePhone}
                      onChange={(ev) => setMobilePhone(ev.target.value)}
                      className={errors.mobile_phone ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.mobile_phone && <ErrorMessage messages={errors.mobile_phone} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Home Phone</label>
                    <CFormInput
                      placeholder="Enter Home Phone"
                      value={HomePhone}
                      onChange={(ev) => setHomePhone(ev.target.value)}
                      className={errors.home_phone ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.home_phone && <ErrorMessage messages={errors.home_phone} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Email</label>
                    <CFormInput
                      placeholder="Enter Email"
                      type="email"
                      value={Email}
                      onChange={(ev) => setEmail(ev.target.value)}
                      className={errors.email ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.email && <ErrorMessage messages={errors.email} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>University Name</label>
                    <CFormInput
                      placeholder="Enter University Name"
                      value={UniversityName}
                      onChange={(ev) => setUniversityName(ev.target.value)}
                      className={errors.university_name ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.university_name && <ErrorMessage messages={errors.university_name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Internship Facilitied Through</label>
                    <CFormInput
                      placeholder="Enter Internship Facilitied Through"
                      value={InternshipFacilitiedThrough}
                      onChange={(ev) => setInternshipFacilitiedThrough(ev.target.value)}
                      className={errors.internship_facilitied_through ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.internship_facilitied_through && (
                      <ErrorMessage messages={errors.internship_facilitied_through} />
                    )}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Father's Name</label>
                    <CFormInput
                      placeholder="Enter Father's Name"
                      value={FatherName}
                      onChange={(ev) => setFatherName(ev.target.value)}
                      className={errors.father_name ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.father_name && <ErrorMessage messages={errors.father_name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Father's Employer</label>
                    <CFormInput
                      placeholder="Enter Father's Employer"
                      value={FatherEmployer}
                      onChange={(ev) => setFatherEmployer(ev.target.value)}
                      className={errors.father_employer ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.father_employer && <ErrorMessage messages={errors.father_employer} />}
                  </div>
                </CCol>
                <br />
                <br />
                <br />
                <br />
                <h4>Emergency Contact Information</h4>
                <CCol md={4}>
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label>First Name</label>
                    <CFormInput
                      placeholder="Enter first Name"
                      value={EmergencyFirstName}
                      onChange={(ev) => setEmergencyFirstName(ev.target.value)}
                      className={errors.first_name ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.first_name && <ErrorMessage messages={errors.first_name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Last Name</label>
                    <CFormInput
                      placeholder="Enter Last Name"
                      value={EmergencyLastName}
                      onChange={(ev) => setEmergencyLastName(ev.target.value)}
                      className={errors.last_name ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.last_name && <ErrorMessage messages={errors.last_name} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Address</label>
                    <CFormInput
                      placeholder="Enter Address"
                      value={EmergencyAddress}
                      onChange={(ev) => setEmergencyAddress(ev.target.value)}
                      className={errors.address ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.address && <ErrorMessage messages={errors.address} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>City</label>
                    <CFormInput
                      placeholder="Enter City"
                      value={EmergencyCity}
                      onChange={(ev) => setEmergencyCity(ev.target.value)}
                      className={errors.city ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.city && <ErrorMessage messages={errors.city} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>State</label>
                    <CFormInput
                      placeholder="Enter State"
                      value={EmergencyState}
                      onChange={(ev) => setEmergencyState(ev.target.value)}
                      className={errors.state ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.state && <ErrorMessage messages={errors.state} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Zip Code</label>
                    <CFormInput
                      placeholder="Enter Zip Code"
                      type="number"
                      value={EmergencyZipCode}
                      onChange={(ev) => setEmergencyZipCode(ev.target.value)}
                      className={errors.zip_code ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.zip_code && <ErrorMessage messages={errors.zip_code} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group" style={{ marginBottom: '20px' }}>
                    <label>Primary Phone</label>
                    <PhoneInput
                      placeholder="Enter Primary Phone"
                      value={EmergencyPrimaryPhone}
                      onChange={(ev) => setEmergencyPrimaryPhone(ev.target.value)}
                      className={errors.emergency_primary_phone ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.emergency_primary_phone && (
                      <ErrorMessage messages={errors.emergency_primary_phone} />
                    )}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Alternate Phone</label>
                    <CFormInput
                      placeholder="Enter Alternate Phone"
                      value={EmergencyAlternatePhone}
                      onChange={(ev) => setEmergencyAlternatePhone(ev.target.value)}
                      className={errors.emergency_alternate_phone ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.emergency_alternate_phone && (
                      <ErrorMessage messages={errors.emergency_alternate_phone} />
                    )}
                  </div>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Relationship with Employee</label>
                    <CFormInput
                      placeholder="Enter Relationship with Employee"
                      value={RelationshipWithEmployee}
                      onChange={(ev) => setRelationshipWithEmployee(ev.target.value)}
                      className={errors.relationship_with_employee ? 'is-invalid' : ''}
                      readOnly={viewOnly}
                    />
                    {errors.relationship_with_employee && (
                      <ErrorMessage messages={errors.relationship_with_employee} />
                    )}
                  </div>
                </CCol>
              </CRow>
              <CRow>
                <CCol md={12}>
                  <div className="form-group">
                    <label>Upload Id Card Here</label>
                    <WidgetMediaUploader
                      onChange={(e) => onChange(e)}
                      attachments={attachments}
                      viewOnly={viewOnly}
                    />
                    {errors.attachments && <ErrorMessage messages={errors.attachments} />}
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
