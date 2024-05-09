import React, { useState } from 'react'
import { Form, Input } from 'antd'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import { genderOptions } from 'src/helpers/commons/dropdownOptions'
import CnicInput from 'src/widgets/InputFields/CnicInput'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
import {
  CModal,
  CModalBody,
  CModalHeader,
  CModalTitle,
  CCloseButton,
  CButton,
  CModalFooter,
} from '@coreui/react'

const EditPersonalDetails = ({ visible, employee, onClose }) => {
  const [form] = Form.useForm()

  const {
    gender: initialGender,
    personal_email: initialPersonalEmail,
    cnic: initialCnic,
    cnic_issue_date: initialCnicIssueDate,
    cnic_expiry_date: initialCnicExpiryDate,
    domicile: initialDomicile,
    permanent_address: initialAddress,
    resident_address: initialResidentAddress,
    driving_license: initialDrivingLicense,
    driving_license_issue_date: initialDrivingLicenseIssueDate,
    driving_license_expiry_date: initialDrivingLicenseExpiryDate,
    passport_no: initialPassportNo,
    passport_issue_date: initialPassportIssueDate,
    passport_expiry_date: initialPassportExpiryDate,
  } = employee

  const [Gender, setGender] = useState(initialGender || '')
  const [PersonalEmail, setPersonalEmail] = useState(initialPersonalEmail || '')
  const [Cnic, setCnic] = useState(initialCnic || '')
  const [CnicIssueDate, setCnicIssueDate] = useState(initialCnicIssueDate || '')
  const [CnicExpiryDate, setCnicExpiryDate] = useState(initialCnicExpiryDate || '')
  const [Domicile, setDomicile] = useState(initialDomicile || '')
  const [Address, setAddress] = useState(initialAddress || '')
  const [ResidentAddress, setResidentAddress] = useState(initialResidentAddress || '')
  const [DrivingLicense, setDrivingLicense] = useState(initialDrivingLicense || '')
  const [DrivingLicenseIssueDate, setDrivingLicenseIssueDate] = useState(
    initialDrivingLicenseIssueDate || '',
  )
  const [DrivingLicenseExpiryDate, setDrivingLicenseExpiryDate] = useState(
    initialDrivingLicenseExpiryDate || '',
  )
  const [PassportNo, setPassportNo] = useState(initialPassportNo || '')
  const [PassportIssueDate, setPassportIssueDate] = useState(initialPassportIssueDate || '')
  const [PassportExpiryDate, setPassportExpiryDate] = useState(initialPassportExpiryDate || '')
  const [errors, setErrors] = useState([])

  const save = () => {
    wtApiCall(
      'employees/' + employee.id,
      {
        gender: Gender,
        personal_email: PersonalEmail,
        cnic: Cnic,
        cnic_issue_date: CnicIssueDate,
        cnic_expiry_date: CnicExpiryDate,
        domicile: Domicile,
        permanent_address: Address,
        resident_address: ResidentAddress,
        driving_license: DrivingLicense,
        driving_license_issue_date: DrivingLicenseIssueDate,
        driving_license_expiry_date: DrivingLicenseExpiryDate,
        passport_no: PassportNo,
        passport_issue_date: PassportIssueDate,
        passport_expiry_date: PassportExpiryDate,
        _action: 'personal_information',
      },
      'put',
      (response) => {
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  return (
    <CModal backdrop="static" visible={visible} onClose={() => onClose()}>
      <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
        <CModalTitle className="text-white">Edit Personal Information</CModalTitle>
        <CCloseButton white onClick={() => onClose()} />
      </CModalHeader>
      <CModalBody>
        <Form form={form} initialValues={employee}>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Gender:</label>
            <WidgetSelector
              options={genderOptions}
              placeHolder={'Please Select'}
              selectedValue={Gender}
              onChange={(values) => setGender(values.value)}
            />
            {errors.gender && <ErrorMessage messages={errors.gender} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Personal Email:</label>
            <Input
              placeholder="Enter Personal Email"
              value={PersonalEmail}
              onChange={(ev) => setPersonalEmail(ev.target.value)}
            />
            {errors.personal_email && <ErrorMessage messages={errors.personal_email} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>CNIC:</label>
            <CnicInput
              placeholder="Enter CNIC"
              value={Cnic}
              onChange={(ev) => setCnic(ev.target.value)}
              className={errors.cnic ? 'is-invalid' : ''}
            />
            {errors.cnic && <ErrorMessage messages={errors.cnic} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>CNIC Issue Date:</label>
            <WidgetDatePicker
              value={CnicIssueDate}
              setDate={setCnicIssueDate}
              className={errors.cnic_issue_date ? 'is-invalid' : ''}
            />
            {errors.cnic_issue_date && <ErrorMessage messages={errors.cnic_issue_date} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>CNIC Expiry Date:</label>
            <WidgetDatePicker
              value={CnicExpiryDate}
              setDate={setCnicExpiryDate}
              className={errors.cnic_expiry_date ? 'is-invalid' : ''}
            />
            {errors.cnic_expiry_date && <ErrorMessage messages={errors.cnic_expiry_date} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Domicile:</label>
            <Input
              placeholder="Enter Domicile"
              value={Domicile}
              onChange={(ev) => setDomicile(ev.target.value)}
            />
            {errors.domicile && <ErrorMessage messages={errors.domicile} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Present Address:</label>
            <Input
              placeholder="Enter Present Address"
              value={ResidentAddress}
              onChange={(ev) => setResidentAddress(ev.target.value)}
            />
            {errors.resident_address && <ErrorMessage messages={errors.resident_address} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Permanent Address:</label>
            <Input
              placeholder="Enter Permanent Address"
              value={Address}
              onChange={(ev) => setAddress(ev.target.value)}
            />
            {errors.permanent_address && <ErrorMessage messages={errors.permanent_address} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Driving License:</label>
            <Input
              placeholder="Enter Driving License"
              value={DrivingLicense}
              onChange={(ev) => setDrivingLicense(ev.target.value)}
              className={errors.driving_license ? 'is-invalid' : ''}
            />
            {errors.driving_license && <ErrorMessage messages={errors.driving_license} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Driving License Issue Date:</label>
            <WidgetDatePicker
              value={DrivingLicenseIssueDate}
              setDate={setDrivingLicenseIssueDate}
              className={errors.driving_license_issue_date ? 'is-invalid' : ''}
            />
            {errors.driving_license_issue_date && (
              <ErrorMessage messages={errors.driving_license_issue_date} />
            )}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Driving License Expiry Date:</label>
            <WidgetDatePicker
              value={DrivingLicenseExpiryDate}
              setDate={setDrivingLicenseExpiryDate}
              className={errors.driving_license_expiry_date ? 'is-invalid' : ''}
            />
            {errors.driving_license_expiry_date && (
              <ErrorMessage messages={errors.driving_license_expiry_date} />
            )}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Passport No:</label>
            <Input
              placeholder="Enter Passport No"
              value={PassportNo}
              onChange={(ev) => setPassportNo(ev.target.value)}
              className={errors.passport_no ? 'is-invalid' : ''}
            />
            {errors.passport_no && <ErrorMessage messages={errors.passport_no} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Passport Issue Date:</label>
            <WidgetDatePicker
              value={PassportIssueDate}
              setDate={setPassportIssueDate}
              className={errors.passport_issue_date ? 'is-invalid' : ''}
            />
            {errors.passport_issue_date && <ErrorMessage messages={errors.passport_issue_date} />}
          </div>
          <div className="form-group" style={{ marginBottom: '2%' }}>
            <label>Passport Expiry Date:</label>
            <WidgetDatePicker
              value={PassportExpiryDate}
              setDate={setPassportExpiryDate}
              className={errors.passport_expiry_date ? 'is-invalid' : ''}
            />
            {errors.passport_expiry_date && <ErrorMessage messages={errors.passport_expiry_date} />}
          </div>
        </Form>
      </CModalBody>
      <CModalFooter>
        <CButton color="primary" onClick={() => save()}>
          Save
        </CButton>
        <CButton color="secondary" onClick={() => onClose()}>
          Close
        </CButton>
      </CModalFooter>
    </CModal>
  )
}

export default EditPersonalDetails
