import { Card, Col, Row } from 'antd'
import React, { useState } from 'react'
import CIcon from '@coreui/icons-react'
import { cilPencil } from '@coreui/icons'
import EducationTimeline from 'src/widgets/Timeline/educationTimeline'
import WorkExperienceTimeline from 'src/widgets/Timeline/WorkExperienceTimeline'
import EditPersonalDetails from './EditPersonalDetails'
import EditContactDetails from './EditContactDetails'
import EmployeeShifts from '../EmployeeShifts/EmployeeShifts'
import EmployeeBankAccount from '../EmployeeBankAccount/EmployeeBankAccount'
import { wtGetMonthNameDateYearFormat } from 'src/helpers/commons/moment'
import BaseListing from 'src/BaseListings'

export default function Basic({ employee, getData }) {
  const Base = new BaseListing()
  const [isPersonalModalVisible, setIsPersonalModalVisible] = useState(false)
  const [isContactModalVisible, setIsContactModalVisible] = useState(false)

  const handleEditPersonalInfo = (updatedInfo) => {
    setIsPersonalModalVisible(false)
    getData()
  }

  const handleEmergencyContact = (updatedInfo) => {
    setIsContactModalVisible(false)
    getData()
  }
  return (
    <div id="emp_profile" className="pro-overview tab-pane fade active show" role="tabpanel">
      <Row gutter={20}>
        {/* Personal Information */}
        <Col xs={24} sm={24} md={12} lg={12} xl={12} className="d-flex">
          <Card className="profile-box flex-fill">
            <div className="card-body">
              <h5 className="card-title">
                Personal Information{' '}
                {Base.hasRights('Edit Employees') && (
                  <a
                    href="javascript:;"
                    className="edit-icon"
                    data-bs-toggle="modal"
                    data-bs-target="#personal_info_modal"
                    style={{ float: 'right' }}
                  >
                    <CIcon icon={cilPencil} onClick={() => setIsPersonalModalVisible(true)} />
                  </a>
                )}
              </h5>
              <hr />
              <Row>
                <Col span={24}>
                  <Row>
                    <Col span={7}>
                      <h6>Gender: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.gender}
                      </label>
                    </Col>
                  </Row>
                  {/* <Row>
                    <Col span={6}>
                      <h6>Date Of Joining: </h6>
                    </Col>
                    <Col span={18}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {moment(employee.date_of_joining).format('MMMM DD, YYYY')}
                      </label>
                    </Col>
                  </Row> */}
                  {/* <Row>
                    <Col span={6}>
                      <h6>Working Since: </h6>
                    </Col>
                    <Col span={18}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.duration}
                      </label>
                    </Col>
                  </Row> */}
                  <Row>
                    <Col span={7}>
                      <h6>Personal Email: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.personal_email}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>CNIC: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.cnic}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>CNIC Issue Date: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.cnic_issue_date
                          ? wtGetMonthNameDateYearFormat(employee.cnic_issue_date)
                          : '-'}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>CNIC Expiry Date: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.cnic_expiry_date
                          ? wtGetMonthNameDateYearFormat(employee.cnic_expiry_date)
                          : '-'}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>Domicile: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.domicile}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>Resident Address: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.resident_address}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>Permanent Address: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.permanent_address}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>Driving License: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.driving_license}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>License Issue Date: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.driving_license_issue_date
                          ? wtGetMonthNameDateYearFormat(employee.driving_license_issue_date)
                          : '-'}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>License Expiry Date: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.driving_license_expiry_date
                          ? wtGetMonthNameDateYearFormat(employee.driving_license_expiry_date)
                          : '-'}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>Passport No: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.passport_no}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>Passport Issue Date: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.passport_issue_date
                          ? wtGetMonthNameDateYearFormat(employee.passport_issue_date)
                          : '-'}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={7}>
                      <h6>Passport Expiry Date: </h6>
                    </Col>
                    <Col span={15}>
                      <label className="" style={{ fontWeight: 'bold', color: '#218ADF' }}>
                        {employee.passport_expiry_date
                          ? wtGetMonthNameDateYearFormat(employee.passport_expiry_date)
                          : '-'}
                      </label>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>

        {/* Extra Space */}
        {/* <Col span={1}></Col> */}

        {/* Emergency Contact */}
        <Col xs={24} sm={24} md={12} lg={12} xl={12} className="  d-flex">
          <Card className="profile-box flex-fill">
            <div className="card-body">
              <h5 className="card-title">
                Emergency Contact{' '}
                {Base.hasRights('Edit Employees') && (
                  <a
                    href="javascript:;"
                    className="edit-icon"
                    data-bs-toggle="modal"
                    data-bs-target="#personal_info_modal"
                    style={{ float: 'right' }}
                  >
                    <CIcon icon={cilPencil} onClick={() => setIsContactModalVisible(true)} />
                  </a>
                )}
              </h5>
              <hr />
              <Row>
                <Col span={24}>
                  <Row>
                    <Col span={10}>
                      <h6>Name: </h6>
                    </Col>
                    <Col span={14}>
                      <label className="" style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.emergency_contact_name}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Relationship: </h6>
                    </Col>
                    <Col span={14}>
                      <label className="" style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.relationship_with_employee}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Phone No: </h6>
                    </Col>
                    <Col span={14}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.emergency_phone_no}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Email: </h6>
                    </Col>
                    <Col span={14}>
                      <label className="" style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.emergency_email}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Resident Address: </h6>
                    </Col>
                    <Col span={14}>
                      <label className="" style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.emergency_resident_address}
                      </label>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>
      </Row>
      <br />
      <Row gutter={20}>
        {/* Education Details */}
        {Base.hasRights('List Employee Education Details') && (
          <Col xs={24} sm={24} md={12} lg={12} xl={12}>
            <Card className="profile-box flex-fill">
              <div className="card-body">
                <EducationTimeline items={employee.education} />
              </div>
            </Card>
          </Col>
        )}
        {/* Extra Space */}

        {Base.hasRights('List Work Experiences') && (
          <Col xs={24} sm={24} md={12} lg={12} xl={12} className="d-flex">
            <Card className="profile-box flex-fill">
              <div className="card-body">
                {/* <h5 className="card-title">
                Work Experience Details {' '}
                <a
                  href="javascript:;"
                  className="edit-icon"
                  data-bs-toggle="modal"
                  data-bs-target="#personal_info_modal"
                  style={{ float: 'right' }}
                >
                  <CIcon icon={cilPencil} />
                </a>
              </h5>
              <hr /> */}
                <WorkExperienceTimeline items={employee.employee_experience} />
              </div>
            </Card>
          </Col>
        )}
      </Row>
      <br />
      {Base.hasRights('List Employee Shift') && (
        <>
          <Row>
            <Col span={24}>
              <EmployeeShifts employeeId={employee.id} />
            </Col>
          </Row>
          <br />
        </>
      )}
      {Base.hasRights('List Employee Bank Details') && (
        <Row>
          <Col span={24}>
            <EmployeeBankAccount employeeId={employee.id} />
          </Col>
        </Row>
      )}
      {/* Modals */}
      <EditPersonalDetails
        visible={isPersonalModalVisible}
        onCancel={() => setIsPersonalModalVisible(false)}
        employee={employee}
        onClose={handleEditPersonalInfo}
      />
      <EditContactDetails
        visible={isContactModalVisible}
        onCancel={() => setIsContactModalVisible(false)}
        employee={employee}
        onClose={handleEmergencyContact}
      />
    </div>
  )
}
