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
  import React, { useEffect, useState } from 'react'
  import { wtApiCall } from '../../helpers/commons/ApiWrapper'
  import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
  } from '../../helpers/commons/notifications'
  import { useSearchParams } from 'react-router-dom'
  import Loading from '../../helpers/commons/loader'
  import EmployeeTabs from '../../widgets/tabs/EmployeeTabs'
  import BranchEditForm from '../EmployeeBranchTracking/BranchEditForm'
  import DepartmentEditForm from '../EmployeeDepartmentTracking/DepartmentEditForm'
  import DesignationEditForm from '../EmployeeDesignationTracking/DesignationEditForm'
  import WidgetMediaUploader from '../../widgets/Uploaders/WidgetMediaUploader'
  import { cilArrowThickFromLeft, cilCamera, cilCheck, cilFile, cilPencil } from '@coreui/icons'
  import CIcon from '@coreui/icons-react'
  import BaseListing from 'src/BaseListings'
  import ProfileData from './ProfileData'
  import FamilyParticulars from '../FamilyParticulars/FamilyParticulars'
  import NextOfKins from '../NextOfKins/NextOfKins'
  import WorkExperiences from '../WorkExperiences/WorkExperiences'
  import EmployeeEducationDetails from '../EmployeeEducationDetails/EmployeeEducationDetails'
  import EmployeeReferenceDetails from '../EmployeeReferenceDetails/EmployeeReferenceDetails'
  import EmployedRelatives from '../EmployedRelatives/EmployedRelatives'
  import EmployeeDocuments from '../EmployeeDocuments/EmployeeDocuments'
  import EmployeeSalaries from '../EmployeeSalaries/EmployeeSalaries'
  import EmployeeLeaves from '../EmployeeLeaves/EmployeeLeaves'
  import EducationTimeline from 'src/widgets/Timeline/educationTimeline'
  import WorkExperienceTimeline from 'src/widgets/Timeline/WorkExperienceTimeline'
  import EmployeeDailyAttendances from '../EmployeeDailyAttendances/EmployeeDailyAttendances'
  import ProbationEvaluationForm from '../EmployeeProbationEvaluations/Form'
  import EmployeeResignations from '../EmployeeResignations/EmployeeResignations'
  import {generatePDF} from '../Employees/generatePDF'

  export default function EmployeeProfile(props) {
    const Base = new BaseListing()
    const [currentTab, setCurrentTab] = useState(1)
    const [isDisabled, setIsDisabled] = useState(false)
    const [isLoading, setIsLoading] = useState(true)
    const [employee, setEmployee] = useState([])
    const [isVisible, setIsVisible] = useState(false)
    const [isBranchEdit, setIsBranchEdit] = useState(false)
    const [isDepartmentEdit, setIsDepartmentEdit] = useState(false)
    const [isDesignationEdit, setIsDesignationEdit] = useState(false)
    const [Resignation, setResignation] = useState(false)
    const [ActivateEmployee, setActivateEmployee] = useState(false)
    const [isUploadPicture, setIsUploadPicture] = useState(false)
    const [attachments, setAttachments] = useState([])
    const [isProbationFormVisible, setIsProbationFormVisible] = useState(false)
    const [searchParams] = useSearchParams();
    const id=searchParams.get('id')


    const getData = () => {
      wtApiCall(
        'employees/' + id,
        {},
        'get',
        (response) => {
          setEmployee(response.data)
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }

    useEffect(() => {
      getData()
    }, [])


    const EmployeeResignation = () => {
      setIsVisible(true)
      setResignation(true)
    }

    const closeModal = () => {
      setIsVisible(false)
      setIsBranchEdit(false)
      setIsDepartmentEdit(false)
      setIsDesignationEdit(false)
      setResignation(false)
      setActivateEmployee(false)
      setIsUploadPicture(false)
      getData()
    }

    const onChange = (e) => {
      setAttachments(e)
    }

    const uploadPicture = () => {
      setIsDisabled(true)

      const formdata = new FormData()
      formdata.append('employee_id', employee.id)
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
    if (isLoading) {
      return Loading
    }
    return (
      <>
        <CRow>
          <CCol md={12}>
            <CRow>
              <CCol md={4}>
                <CCard>
                  <CCardBody className="text-center">
                    <img
                      src={employee.profile_picture ? employee.profile_picture : '/avatar.png'}
                      className="img-fluid rounded-circle mb-2"
                      style={{
                        borderRadius: '50%',
                        width: '130px',
                        height: '130px',
                      }}
                    />
                    <div className="text-center" style={{ width: '100%' }}>
                      <label
                        onClick={() => setIsUploadPicture(!isUploadPicture)}
                        style={{ color: 'blue', cursor: 'pointer' }}
                        className="text-center"
                      >
                        <CIcon icon={cilCamera} /> Set Picture
                      </label>
                      <br></br>
                      <label
                        onClick={() =>generatePDF(employee)}
                        style={{ color: 'blue', cursor: 'pointer' }}
                        className="text-center"
                      >
                        <CIcon icon={cilFile} /> Employee Form
                      </label>
                    </div>
                    <br />
                    <h4 className="text-center">
                      #{employee.personal_file_no} - {employee.first_name || 'Employee Name'}{' '}
                      {employee.last_name || ''}
                    </h4>
                    <h5 className="text-center">{employee.designation.name}</h5>
                  </CCardBody>
                  {/* <CCardBody>
                    <div className="row">
                      <div className="col-md-5">
                        <label className="title">
                          <strong>Gender:</strong>
                        </label>
                      </div>
                      <div className="col-md-7">{employee.gender}</div>
                    </div>
                    <div className="row">
                      <div className="col-md-5">
                        <label className="title">
                          <strong>Date of Joining:</strong>
                        </label>
                      </div>
                      <div className="col-md-7">{employee.date_of_joining}</div>
                    </div>
                    <div className="row">
                      <div className="col-md-5">
                        <label className="title">
                          <strong>Working Since::</strong>
                        </label>
                      </div>
                      <div className="col-md-7" style={{ color: '#046ecc' }}>
                        {employee.duration}
                      </div>
                    </div>
                    <div className="row">
                      <div className="col-md-5">
                        <label className="title">
                          <strong>Email:</strong>
                        </label>
                      </div>
                      <div className="col-md-7">{employee.official_email}</div>
                    </div>
                    <div className="row">
                      <div className="col-md-5">
                        <label className="title">
                          <strong>CNIC:</strong>
                        </label>
                      </div>
                      <div className="col-md-7">{employee.cnic}</div>
                    </div>
                  </CCardBody> */}
                  <div className="tabs">
                    <div className="box">
                      <EmployeeTabs
                        currentTab={currentTab}
                        setCurrentTab={(value) => setCurrentTab(value)}
                      />
                    </div>
                  </div>
                </CCard>
                <br />
                {/* <CRow>
                  <CCol md="12">
                    <CCard className="card-dark">
                      <CCardBody>
                        <h4>Company Details</h4>
                        <div className="row">
                          <div className="col-md-3">
                            <label className="title">
                              <strong>Company:</strong>
                            </label>
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-md-7">{employee.company.name}</div>
                        </div>
                        <div className="row">
                          <div className="col-md-3">
                            <label>
                              <strong>Branch:</strong>
                            </label>
                          </div>
                        </div>
                        <div className="row">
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
                        </div>
                        <div className="row">
                          <div className="col-md-3">
                            <label>
                              <strong>Department:</strong>
                            </label>
                          </div>
                        </div>
                        <div className="row">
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
                        </div>
                        <div className="row">
                          <div className="col-md-3">
                            <label>
                              <strong>Designation:</strong>
                            </label>
                          </div>
                        </div>
                        <div className="row">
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
                        </div>
                      </CCardBody>
                    </CCard>
                  </CCol>
                </CRow>  */}
                <br />
                <CRow>
                  <CCol md="12">
                    <CCard className="card-dark">
                      <CCardBody>
                        <h4>Others Action</h4>
                        <div className="row">
                          <div className="col-md-12">
                            {/* Use an onClick event to trigger the opening of the ProbationEvaluationForm */}
                            <div
                              onClick={() => setIsProbationFormVisible(true)}
                              style={{ cursor: 'pointer', color: 'blue' }}
                              title="Probation Evaluation Form"
                            >
                              <CIcon style={{ color: 'green' }} icon={cilFile} />
                              &nbsp; Probation Evaluation Form
                            </div>
                            {/* Render ProbationEvaluationForm conditionally */}
                            {isProbationFormVisible && (
                              <ProbationEvaluationForm
                                visible={isProbationFormVisible}
                                onClose={() => setIsProbationFormVisible(false)}
                                employeeData={employee}
                              />
                            )}
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-md-12">
                            {Base.hasRights('Edit Employee Resignations') && (
                              <div
                                onClick={() => EmployeeResignation(true)}
                                style={{ cursor: 'pointer', color: 'blue' }}
                              >
                                <CIcon style={{ color: 'red' }} icon={cilArrowThickFromLeft} />
                                &nbsp; Employee Resignation
                              </div>
                            )}
                            <EmployeeResignations
                              visible={Resignation}
                              onClose={() => closeModal()}
                              employeeId={id}
                            />
                          </div>
                        </div>
                        <div className="row">
                          <div className="col-md-12">
                            {Base.hasRights('Activate Employees') &&
                              employee.job_status === 'Inactive' && (
                                <div
                                  onClick={() =>
                                    navigate('/employee-activations', {
                                      state: {
                                        id: employee.id,
                                        full_name: employee.full_name,
                                        date_of_joining: employee.date_of_joining,
                                        job_status: employee.job_status,
                                      },
                                    })
                                  }
                                  style={{ cursor: 'pointer', color: 'blue' }}
                                >
                                  <CIcon style={{ color: 'green' }} icon={cilCheck} />
                                  &nbsp; Employee Activation
                                </div>
                              )}
                            {/* <EmployeeActivations
                              visible={ActivateEmployee}
                              onClose={() => closeModal()}
                              employeeId={id}
                            /> */}
                          </div>
                        </div>
                      </CCardBody>
                    </CCard>
                  </CCol>
                </CRow>

                <br />
                {employee.employee_experience && (
                  <CRow>
                    <CCol md="12">
                      <CCard className="card-dark">
                        <CCardBody>
                          <WorkExperienceTimeline items={employee.employee_experience} />
                        </CCardBody>
                      </CCard>
                    </CCol>
                  </CRow>
                )}
                <br />
                {employee.education && (
                  <CRow>
                    <CCol md="12">
                      <CCard className="card-dark">
                        <CCardBody>
                          <EducationTimeline items={employee.education} />
                        </CCardBody>
                      </CCard>
                    </CCol>
                  </CRow>
                )}
              </CCol>
              <CCol md={8}>
                {currentTab === 1 && <ProfileData employee={employee} employee_id={employee.id} />}
                {currentTab === 2 && (
                  <>
                    <FamilyParticulars employee_id={id} />
                  </>
                )}
                {currentTab === 3 && (
                  <>
                    <NextOfKins employee_id={id} />
                  </>
                )}
                {currentTab === 4 && (
                  <>
                    <WorkExperiences employee_id={employee.id} />
                  </>
                )}
                {currentTab === 5 && (
                  <>
                    <EmployeeEducationDetails employee_id={employee.id} />
                  </>
                )}
                {currentTab === 6 && (
                  <>
                    <EmployeeReferenceDetails employee_id={employee.id} />
                    <br />
                    <EmployedRelatives employee_id={employee.id} />
                  </>
                )}
                {currentTab === 7 && <EmployeeDocuments employee_id={employee.id} />}
                {currentTab === 8 && <EmployeeSalaries employee_id={employee.id} />}
                {currentTab === 9 && <EmployeeLeaves employee_id={employee.id} />}
                {currentTab === 10 && <EmployeeDailyAttendances employee_id={employee.id} />}
              </CCol>
            </CRow>
          </CCol>
        </CRow>
        <br />

        <BranchEditForm visible={isBranchEdit} onClose={() => closeModal()} employeeId={employee.id} />

        <DepartmentEditForm
          visible={isDepartmentEdit}
          onClose={() => closeModal()}
          employeeId={employee.id}
          branchId={employee.branch_id}
        />

        <DesignationEditForm
          visible={isDesignationEdit}
          onClose={() => closeModal()}
          employeeId={employee.id}
        />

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
