import { Card, Col, Row } from 'antd'
import React from 'react'
import { wtmydateformat } from 'src/helpers/commons/moment'

export default function Family({ employee }) {
  return (
    <div id="emp_family" className="pro-overview tab-pane fade active show" role="tabpanel">
      <Row>
        {/* Family Details */}
        <Col span={12} className="d-flex">
          <Card className="profile-box flex-fill">
            <div className="card-body">
              <h5 className="card-title">
                Family Details{' '}
                <a
                  href="javascript:;"
                  className="edit-icon"
                  data-bs-toggle="modal"
                  data-bs-target="#personal_info_modal"
                  style={{ float: 'right' }}
                >
                  <cilPencil />
                </a>
              </h5>
              <hr />
              <Row>
                <Col span={24}>
                  <Row>
                    <Col span={6}>
                      <h6>Gender: </h6>
                    </Col>
                    <Col span={18}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {employee.gender}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={6}>
                      <h6>Date Of Joining: </h6>
                    </Col>
                    <Col span={18}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {wtmydateformat(employee.date_of_joining)}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={6}>
                      <h6>Working Since: </h6>
                    </Col>
                    <Col span={18}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.duration}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={6}>
                      <h6>Personal Email: </h6>
                    </Col>
                    <Col span={18}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {employee.personal_email}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={6}>
                      <h6>Cnic: </h6>
                    </Col>
                    <Col span={18}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {employee.cnic}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={6}>
                      <h6>Domicile: </h6>
                    </Col>
                    <Col span={18}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {employee.domicile}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={6}>
                      <h6>Address: </h6>
                    </Col>
                    <Col span={6}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {employee.permanent_address}
                      </label>
                    </Col>
                  </Row>
                </Col>
              </Row>
            </div>
          </Card>
        </Col>

        {/* Extra Space */}
        <Col span={1}></Col>

        {/* Emergency Contact */}
        <Col span={11} className="d-flex">
          <Card className="profile-box flex-fill">
            <div className="card-body">
              <h5 className="card-title">
                Emergency Contact{' '}
                <a
                  href="javascript:;"
                  className="edit-icon"
                  data-bs-toggle="modal"
                  data-bs-target="#personal_info_modal"
                  style={{ float: 'right' }}
                >
                  <cilPencil />
                </a>
              </h5>
              <hr />
              <Row>
                <Col span={24}>
                  <Row>
                    <Col span={8}>
                      <h6>Name: </h6>
                    </Col>
                    <Col span={14}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {employee.emergency_contact_name}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={8}>
                      <h6>Relationship: </h6>
                    </Col>
                    <Col span={14}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {employee.relationship_with_employee}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={8}>
                      <h6>Phone No: </h6>
                    </Col>
                    <Col span={14}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.emergency_phone_no}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={8}>
                      <h6>Email: </h6>
                    </Col>
                    <Col span={14}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
                        {employee.emergency_email}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={8}>
                      <h6>Resident Address: </h6>
                    </Col>
                    <Col span={14}>
                      <label className="text-muted" style={{ fontWeight: 'bold' }}>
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
    </div>
  )
}
