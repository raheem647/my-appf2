import React, { useState } from 'react'
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CRow,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CFormTextarea,
  CCloseButton,
} from '@coreui/react'
import { wtFormatMoney } from 'src/helpers/commons/utils'
import CIcon from '@coreui/icons-react'
import { cilList, cilTrash } from '@coreui/icons'
import EmployeeSalaryChanges from './EmployeeSalaryChanges'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import BaseListing from 'src/BaseListings'

export default function index({ data, getData }) {
  const Base = new BaseListing()
  const [isVisible, setIsVisible] = useState(false)
  const [viewId, setViewId] = useState(0)
  const [RejectionId, setRejectionId] = useState(0)
  const [remarks, setRemarks] = useState('')
  const [isRejectionVisible, setIsRejectionVisible] = useState(false)

  const onView = (viewId) => {
    setViewId(viewId)
    setIsVisible(true)
  }
  const viewRejection = (id) => {
    setRejectionId(id)
    setIsRejectionVisible(true)
  }

  const closeModal = () => {
    setIsVisible(false)
    setIsRejectionVisible(false)
    setRejectionId(0)
    setViewId(0)
    getData()
  }

  const reject = () => {
    wtApiCall(
      'employee_salary_change/' + RejectionId,
      {
        action: 'reject',
        rejection_remarks: remarks,
      },
      'put',
      (response) => {
        lzNotifySuccessMessage(response.data)
        closeModal()
        getData()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const approve = (id) => {
    wtApiCall(
      'employee_salary_change/' + id,
      {
        action: 'approve',
      },
      'put',
      (response) => {
        lzNotifySuccessMessage(response.data)
        getData()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  return (
    <div>
      {data.employee_salary_change.length > 0 && (
        <>
          <br />
          <CRow>
            <CCol md="12">
              <CCard className="card-dark">
                {/* <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                  <CCardTitle className="text-white">Salary Change Details</CCardTitle>
                </CCardHeader> */}
                <CCardBody>
                  <h4>Salary Change Details</h4>
                  <br />
                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>S#</th>
                          <th>Current Salary</th>
                          <th>Propose Salary</th>
                          <th>Reason</th>
                          <th>Created By</th>
                          <th>Approval Status</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {data.employee_salary_change.map((salary_change, index) => (
                          <tr key={index}>
                            <td>{++index}</td>
                            <td style={{ color: 'blue' }}>
                              {wtFormatMoney(salary_change.total_old_salary, '', 0, 0)}
                            </td>
                            <td style={{ color: 'green' }}>
                              {wtFormatMoney(salary_change.total_new_salary, '', 0, 0)}
                            </td>
                            <td>{salary_change.remarks}</td>
                            <td>{salary_change.created_by.name}</td>
                            <td>
                              {salary_change.status === 0 && (
                                <>
                                  <CButton
                                    color="success"
                                    className="btn-sm text-white"
                                    onClick={() => approve(salary_change.id)}
                                  >
                                    Approve
                                  </CButton>
                                  <CButton
                                    className="btn-sm text-white"
                                    color="danger"
                                    onClick={() => viewRejection(salary_change.id)}
                                  >
                                    Reject
                                  </CButton>
                                </>
                              )}
                              {salary_change.status === 1 && (
                                <span style={{ color: 'green' }}>
                                  <i className="fa fa-check"></i> Approved By
                                  <br />
                                  {salary_change.approved_by.name}
                                </span>
                              )}
                              {salary_change.status === 2 && (
                                <span style={{ color: 'red' }}>
                                  <i className="fa fa-times"></i> Rejected By
                                  <br />
                                  {salary_change.approved_by.name}
                                </span>
                              )}
                            </td>
                            <td>
                              <>
                                {Base.hasRights('View Employee Salaries') && (
                                  <CButton
                                    className="text-white btn-sm"
                                    color="success"
                                    shape="rounded-pill"
                                    onClick={() => onView(salary_change.id)}
                                  >
                                    <CIcon icon={cilList} />
                                  </CButton>
                                )}
                                {Base.hasRights('Delete Employee Salaries') &&
                                  salary_change.status === 0 && (
                                    <CButton
                                      className="text-white btn-sm"
                                      shape="rounded-pill"
                                      color="danger"
                                      onClick={() =>
                                        Base.deleteData(
                                          'employee_salary_change',
                                          salary_change.id,
                                          getData,
                                        )
                                      }
                                    >
                                      <CIcon icon={cilTrash} />
                                    </CButton>
                                  )}
                              </>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <CRow></CRow>
                </CCardBody>
              </CCard>
            </CCol>
          </CRow>
          <CModal
            backdrop="static"
            visible={isRejectionVisible}
            onClose={() => closeModal()}
            size="lg"
          >
            <CModalHeader style={{ backgroundColor: '#3c4b64' }} closeButton={false}>
              <CModalTitle className="text-white">Reject Salary Change</CModalTitle>
              <CCloseButton white onClick={() => closeModal()} />
            </CModalHeader>
            <CModalBody>
              <div className="form-group">
                <label>Remarks</label>
                <CFormTextarea
                  placeholder="Enter Remarks"
                  value={remarks}
                  onChange={(ev) => setRemarks(ev.target.value)}
                />
              </div>
            </CModalBody>
            <CModalFooter>
              <CButton color="primary" onClick={() => reject()}>
                Save
              </CButton>
              <CButton color="secondary" onClick={() => closeModal()}>
                Close
              </CButton>
            </CModalFooter>
          </CModal>
          {isVisible && (
            <EmployeeSalaryChanges
              visible={isVisible}
              onClose={() => closeModal()}
              salaryChangeId={viewId}
            />
          )}
        </>
      )}
    </div>
  )
}
