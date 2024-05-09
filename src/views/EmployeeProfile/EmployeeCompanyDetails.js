import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CModal,
  CModalBody,
  CModalFooter,
  CModalHeader,
  CModalTitle,
  CRow,
} from '@coreui/react'
import React, { useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { Link, useLocation } from 'react-router-dom'
import BranchEditForm from '../EmployeeBranchTracking/BranchEditForm'
import DepartmentEditForm from '../EmployeeDepartmentTracking/DepartmentEditForm'
import DesignationEditForm from '../EmployeeDesignationTracking/DesignationEditForm'
import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
import { cilPencil } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import BaseListing from 'src/BaseListings'
export default function EmployeeProfile({ employee }) {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isBranchEdit, setIsBranchEdit] = useState(false)
  const [isDepartmentEdit, setIsDepartmentEdit] = useState(false)
  const [isDesignationEdit, setIsDesignationEdit] = useState(false)
  const [isUploadPicture, setIsUploadPicture] = useState(false)
  const [attachments, setAttachments] = useState([])
  const { state } = useLocation()
  const { id } = employee
  const editBranch = () => {
    setIsVisible(true)
    setIsBranchEdit(true)
  }
  const editDepartment = () => {
    setIsVisible(true)
    setIsDepartmentEdit(true)
  }
  const editDesignation = () => {
    setIsVisible(true)
    setIsDesignationEdit(true)
  }

  const closeModal = () => {
    setIsVisible(false)
    setIsBranchEdit(false)
    setIsDepartmentEdit(false)
    setIsDesignationEdit(false)
    setIsUploadPicture(false)
  }

  const onChange = (e) => {
    setAttachments(e)
  }

  const uploadPicture = () => {
    setIsDisabled(true)

    const formdata = new FormData()
    formdata.append('employee_id', id)
    attachments.map((item) => formdata.append('attachments[]', item))

    wtApiCall(
      '/upload-employee-picture',
      formdata,
      'post',
      (response) => {
        lzNotifySuccessMessage(response.data)
        setIsDisabled(false)
        closeModal()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
    setIsDisabled(false)
  }

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardBody>
              <h4>Company Details</h4>
              <div className="row">
                <div className="col-md-6">
                  <div className="row">
                    <div className="col-md-3">
                      <label className="title">
                        <strong>Company:</strong>
                        <div className="">{employee.company.name}</div>
                      </label>
                    </div>
                  </div>
                </div>
                <div className="col-md-6">
                  <div className="row">
                    <div className="col-md-12">
                      <label className="title">
                        <strong>Branch:</strong>
                      </label>
                      <div className="row">
                        <div className="col-md-8 ">{employee.branch.name}</div>
                        <div className="col-md-2 ">
                          <Link
                            to={`/employee-branch-trackings`}
                            style={{ float: 'right' }}
                            title="Detail"
                            state={{ employee_id: employee.id }}
                          >
                            {' '}
                            Details
                          </Link>
                        </div>
                        <div className="col-md-2">
                          {Base.hasRights('Edit Employee Branch') && (
                            <CIcon
                              icon={cilPencil}
                              onClick={() => editBranch()}
                              style={{ cursor: 'pointer' }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="row">
                    <div className="col-md-12">
                      <label className="title">
                        <strong>Department:</strong>
                      </label>
                      <div className="row">
                        <div className="col-md-8 ">
                          {employee.department.parent_department.name} (
                          <span style={{ color: '#046ecc' }}>{employee.department.name}</span>)
                        </div>
                        <div className="col-md-2 ">
                          <Link
                            to={`/employee-department-trackings`}
                            style={{ float: 'right' }}
                            title="Detail"
                            state={{ employee_id: employee.id }}
                          >
                            {' '}
                            Details
                          </Link>
                        </div>
                        <div className="col-md-2">
                          {Base.hasRights('Edit Employee Department') && (
                            <CIcon
                              icon={cilPencil}
                              onClick={() => editDepartment()}
                              style={{ cursor: 'pointer' }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="col-md-6">
                  <div className="row">
                    <div className="col-md-12">
                      <label className="title">
                        <strong>Designation:</strong>
                      </label>
                      <div className="row">
                        <div className="col-md-8 ">{employee.designation.name}</div>
                        <div className="col-md-2 ">
                          <Link
                            to={`/employee-designation-trackings`}
                            style={{ float: 'right' }}
                            title="Detail"
                            state={{ employee_id: employee.id }}
                          >
                            {' '}
                            Details
                          </Link>
                        </div>
                        <div className="col-md-2">
                          {Base.hasRights('Edit Employee Designation') && (
                            <CIcon
                              icon={cilPencil}
                              onClick={() => editDesignation()}
                              style={{ cursor: 'pointer' }}
                            />
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="row">
                <div className="col-md-6">
                  <div className="row">
                    <div className="col-md-3">
                      <label className="title">
                        <strong>Grade:</strong>
                        <div className="">{employee.grade}</div>
                      </label>
                    </div>
                  </div>
                </div>

              </div>

              {/* <div className="row">
                          <div className="col-md-3">
                            <label className="title">
                              <strong>Company:</strong>
                              <div className="">{employee.company.name}</div>
                            </label>
                          </div>
                        </div> */}
              {/* <div className="row">
                          <div className="col-md-7">{employee.company.name}</div>
                        </div> */}
              {/* <div className="row">
                          <div className="col-md-3">
                            <label>
                              <strong>Branch:</strong>
                            </label>
                          </div>
                        </div> */}
              {/* <div className="row">
                          <div className="col-md-11">
                            {employee.branch.name}

                            <Link
                              to={`/employee-branch-trackings`}
                              style={{ float: 'right' }}
                              title="Detail"
                              state={{ employee_id: employee.id }}
                            >
                              {' '}
                              Details
                            </Link>
                          </div>
                          <div className="col-md-1">
                            {Base.hasRights('Edit Employee Branch') && (
                              <CIcon
                                icon={cilPencil}
                                onClick={() => editBranch()}
                                style={{ cursor: 'pointer' }}
                              />
                            )}
                          </div>
                        </div> */}
              {/* <div className="row">
                          <div className="col-md-3">
                            <label>
                              <strong>Department:</strong>
                            </label>
                          </div>
                        </div> */}
              {/* <div className="row">
                          <div className="col-md-11">
                            {employee.department.parent_department.name} (
                            <span style={{ color: '#046ecc' }}>{employee.department.name}</span>)
                            <Link
                              to={`/employee-department-trackings`}
                              style={{ float: 'right' }}
                              title="Detail"
                              state={{ employee_id: employee.id }}
                            >
                              {' '}
                              Details
                            </Link>
                          </div>
                          <div className="col-md-1">
                            {Base.hasRights('Edit Employee Department') && (
                              <CIcon
                                icon={cilPencil}
                                onClick={() => editDepartment()}
                                style={{ cursor: 'pointer' }}
                              />
                            )}
                          </div>
                        </div> */}
              {/* <div className="row">
                          <div className="col-md-3">
                            <label>
                              <strong>Designation:</strong>
                            </label>
                          </div>
                        </div> */}
              {/* <div className="row">
                          <div className="col-md-11">
                            {employee.designation.name}

                            <Link
                              to={`/employee-designation-trackings`}
                              style={{ float: 'right' }}
                              title="Detail"
                              state={{ employee_id: employee.id }}
                            >
                              {' '}
                              Details
                            </Link>
                          </div>
                          <div className="col-md-1">
                            {Base.hasRights('Edit Employee Designation') && (
                              <CIcon
                                icon={cilPencil}
                                onClick={() => editDesignation()}
                                style={{ cursor: 'pointer' }}
                              />
                            )}
                          </div>
                        </div> */}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      <br />

      <BranchEditForm visible={isBranchEdit} onClose={() => closeModal()} employeeId={id} />

      <DepartmentEditForm
        visible={isDepartmentEdit}
        onClose={() => closeModal()}
        employeeId={id}
        branchId={employee.branch_id}
      />

      <DesignationEditForm
        visible={isDesignationEdit}
        onClose={() => closeModal()}
        employeeId={id}
      />

      {/* <EmployeeResignations visible={Resignation} onClose={() => closeModal()} employeeId={id} /> */}

      <CModal backdrop="static" visible={isUploadPicture} onClose={() => closeModal()} size="lg">
        <CModalHeader>
          <CModalTitle>Upload Picture</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <WidgetMediaUploader onChange={(e) => onChange(e)} attachments={attachments} />
        </CModalBody>
        <CModalFooter>
          <CButton color="primary" onClick={() => uploadPicture()} disabled={isDisabled}>
            Save
          </CButton>
          <CButton color="secondary" onClick={() => closeModal()}>
            Close
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
