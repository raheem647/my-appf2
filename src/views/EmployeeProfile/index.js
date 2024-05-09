import { Card, Avatar, Tabs, Row, Col, Divider, Modal, Button, Dropdown, Menu } from 'antd'
import {
  UserOutlined,
  TeamOutlined,
  HomeOutlined,
  LaptopOutlined,
  BookOutlined,
  FileTextOutlined,
  ClockCircleOutlined,
  CheckCircleOutlined,
  FilePdfOutlined,
  LockOutlined,
} from '@ant-design/icons'
import { useNavigate } from 'react-router-dom'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { useSearchParams } from 'react-router-dom'
import Loading from '../../helpers/commons/loader'
import {
  cilCamera,
  cilCheck,
  cilFile,
  cilOptions,
  cilPencil,
  cilArrowThickFromLeft,
} from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import BaseListing from 'src/BaseListings'
import { wtGetMonthNameDateYearFormat } from 'src/helpers/commons/moment'
import Basic from './Basic'
import FamilyParticulars from '../FamilyParticulars/FamilyParticulars'
import NextOfKins from '../NextOfKins/NextOfKins'
import WorkExperiences from '../WorkExperiences/WorkExperiences'
import EmployeeEducationDetails from '../EmployeeEducationDetails/EmployeeEducationDetails'
import EmployeeReferenceDetails from '../EmployeeReferenceDetails/EmployeeReferenceDetails'
import EmployedRelatives from '../EmployedRelatives/EmployedRelatives'
import EmployeeDocuments from '../EmployeeDocuments/EmployeeDocuments'
import EmployeeLeaves from '../EmployeeLeaves/EmployeeLeaves'
import EmployeeSalaries from '../EmployeeSalaries/EmployeeSalaries'
import EmployeeDailyAttendances from '../EmployeeDailyAttendances/EmployeeDailyAttendances'
import WidgetMediaUploader from 'src/widgets/Uploaders/WidgetMediaUploader'
import BranchEditForm from '../EmployeeBranchTracking/BranchEditForm'
import DepartmentEditForm from '../EmployeeDepartmentTracking/DepartmentEditForm'
import DesignationEditForm from '../EmployeeDesignationTracking/DesignationEditForm'
import { EmployeeForm } from '../../PDF/EmployeeForm'
import SecurityClearanceForm from '../../PDF/SecurityClearanceForm'
import EmployeeResignations from '../EmployeeResignations/EmployeeResignations'
import ProbationEvaluationForm from '../EmployeeProbationEvaluations/Form'
import EmployeeExtensionForm from '../EmployeeExtension/Form'
import moment from 'moment'
import EmployeePerformanceEvaluations from '../EmployeePerformanceEvaluation/EmployeePerformanceEvaluations'
import EditFileStatus from './EditFileStatus'
import EmployeePermissions from '../EmployeePermissions/EmployeePermissions'
import EmployeeLogs from '../EmployeeLogs/EmployeeLogs'
import AddUserAccount from '../AddUserAccount/Form'
import EmployeePermissionSummaries from '../EmployeePermissionSummaries/EmployeePermissionSummaries'
import EditReportingTo from './EditReportingTo'
import EditGrade from './EditGrade'
import EditEvaluationForm from './EditEvaluationForm'
import EditAttendanceChangeLimit from './EditAttendanceChangeLimit'
import EditManualAttendance from './EditManualAttendance'
import EmployeeLetters from '../EmployeeLetters/EmployeeLetters'
import EditJobType from './EditJobType'
import EditPlNumber from './EditPlNumber'

const EmployeeProfile = () => {
  const Base = new BaseListing()
  const [searchParams] = useSearchParams()
  const id = searchParams.get('id')
  const tab = searchParams.get('tab')
  const [isLoading, setIsLoading] = useState(true)
  const [employee, setEmployee] = useState([])
  const [isUploadPicture, setIsUploadPicture] = useState(false)
  const [activeTabKey, setActiveTabKey] = useState(tab ? tab : 'emp_profile')
  const [attachments, setAttachments] = useState([])
  const [isDisabled, setIsDisabled] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isBranchEdit, setIsBranchEdit] = useState(false)
  const [isDepartmentEdit, setIsDepartmentEdit] = useState(false)
  const [isDesignationEdit, setIsDesignationEdit] = useState(false)
  const [Resignation, setResignation] = useState(false)
  const [ActivateEmployee, setActivateEmployee] = useState(false)
  const [isProbationFormVisible, setIsProbationFormVisible] = useState(false)
  const [isEmployeeExtensionFormVisible, setIsEmployeeExtensionFormVisible] = useState(false)
  const [isAddUserAccountVisible, setIsAddUserAccountVisible] = useState(false)

  const navigate = useNavigate()

  const [isFileStatusModalVisible, setIsFileStatusModalVisible] = useState(false)
  const [isPlNumberModalVisible, setIsPlNumberModalVisible] = useState(false)
  const [isEvaluationFormModalVisible, setIsEvaluationFormModalVisible] = useState(false)
  const [isReportingToModalVisible, setIsReportingToModalVisible] = useState(false)
  const [isGradeModalVisible, setIsGradeModalVisible] = useState(false)
  const [isAttendanceChangeLimitModalVisible, setIsAttendanceChangeLimitModalVisible] =
    useState(false)
  const [isManualAttendanceModalVisible, setIsManualAttendanceModalVisible] = useState(false)
  const [isJobTypeModalVisible, setIsJobTypeModalVisible] = useState(false)

  const handleEditFileStatus = (updatedInfo) => {
    setIsFileStatusModalVisible(false)
    getData()
  }

  const handleEditPlNumber = (updatedInfo) => {
    setIsPlNumberModalVisible(false)
    getData()
  }

  const handleEditJobType = (updatedInfo) => {
    setIsJobTypeModalVisible(false)
    getData()
  }

  const handleEditAttendanceChangeLimit = (updatedInfo) => {
    setIsAttendanceChangeLimitModalVisible(false)
    getData()
  }

  const handleEditManualAttendance = (updatedInfo) => {
    setIsManualAttendanceModalVisible(false)
    getData()
  }

  const handleEditEvaluationForm = (updatedInfo) => {
    setIsEvaluationFormModalVisible(false)
    getData()
  }

  const handleEditReportingTo = () => {
    setIsReportingToModalVisible(false)
    getData()
  }
  const handleEditGrade = (updatedInfo) => {
    setIsGradeModalVisible(false)
    getData()
  }

  const handleMenuClick = (e) => {
    if (e.key === 'Employee Activation') {
    } else if (e.key === 'Employee Resignation') {
      setIsVisible(true)
      setResignation(true)
    } else if (e.key === 'Probation Evaluation Form') {
      setIsProbationFormVisible(true)
    } else if (e.key === 'Employee Extension Form') {
      setIsEmployeeExtensionFormVisible(true)
    } else if (e.key === 'Add User Account Form') {
      setIsAddUserAccountVisible(true)
      getData()
    }
  }

  const menu = (
    <Menu onClick={handleMenuClick}>
      {Base.hasRights('Activate Employees') && employee.job_status === 'Inactive' && (
        <Menu.Item
          key="Employee Activation"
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
        >
          <CIcon style={{ color: 'green' }} icon={cilCheck} />
          &nbsp; Employee Activation
        </Menu.Item>
      )}

      {Base.hasRights('Edit Employee Resignations') && (
        <Menu.Item key="Employee Resignation">
          {' '}
          <CIcon style={{ color: 'red' }} icon={cilArrowThickFromLeft} />
          &nbsp; Employee Resignation
        </Menu.Item>
      )}

      {
        <Menu.Item>
          {' '}
          <CIcon style={{ color: 'blue', cursor: 'pointer' }} icon={cilFile} />{' '}
          <label
            onClick={() => SecurityClearanceForm(employee)}
            style={{ color: 'black', cursor: 'pointer' }}
            className="text-center"
          >
            &nbsp; Security Clearance Form
          </label>
        </Menu.Item>
      }

      {/* {(
        <Menu.Item >
          {' '}
          <CIcon  style={{ color: 'blue', cursor: 'pointer' }} icon={cilFile} /> <label
                   onClick={() => MedicalFormPDF(employee)}
                  style={{ color: 'black', cursor: 'pointer' }}
                  className="text-center"
                >
                  &nbsp; Medical Form
                </label>
        </Menu.Item>
      )} */}
      <Menu.Item key="Probation Evaluation Form">
        <CIcon style={{ color: 'blue' }} icon={cilFile} />
        &nbsp; Probation Evaluation Form
      </Menu.Item>

      {Base.hasRights('Create User Account') && (
        <Menu.Item key="Add User Account Form">
          <CIcon style={{ color: 'blue' }} icon={cilFile} />
          &nbsp; Add User Account
        </Menu.Item>
      )}

      {/* <Menu.Item key="Employee Extension Form">
        <CIcon style={{ color: 'blue' }} icon={cilFile} />
        &nbsp; Employee Extension Form
      </Menu.Item> */}
    </Menu>
  )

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
    setResignation(false)
    setActivateEmployee(false)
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

  const handleTabChange = (key) => {
    setActiveTabKey(key)
    navigate(`/employee-profile?id=${id}&tab=${key}`)
  }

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

  const tabItems = [
    { key: 'emp_profile', label: 'Basic', icon: <UserOutlined /> },
    Base.hasRights('List Family Particulars') && {
      key: 'emp_family',
      label: 'Family',
      icon: <HomeOutlined />,
    },
    // { key: 'emp_next_of_kin', label: 'Next Of Kin', icon: <TeamOutlined /> },
    Base.hasRights('List Work Experiences') && {
      key: 'emp_work',
      label: 'Experience',
      icon: <LaptopOutlined />,
    },

    Base.hasRights('List Employee Education Details') && {
      key: 'emp_education',
      label: 'Education',
      icon: <BookOutlined />,
    },

    Base.hasRights('List Employee Attendances') && {
      key: 'emp_attendance',
      label: 'Attendance',
      icon: <ClockCircleOutlined />,
    },

    Base.hasRights('List Employee Documents') && {
      key: 'emp_documents',
      label: 'Documents',
      icon: <FilePdfOutlined />,
    },

    Base.hasRights('List Employee Leaves') && {
      key: 'emp_leave',
      label: 'Leaves',
      icon: <ClockCircleOutlined />,
    },

    Base.hasRights('List Performance Evaluations') && {
      key: 'emp_evaluation',
      label: 'Evaluations',
      icon: <CheckCircleOutlined />,
    },
    Base.hasRights('List Employee Reference Details') && {
      key: 'emp_reference',
      label: 'References',
      icon: <FileTextOutlined />,
    },

    Base.hasRights('List Employee Relatives') && {
      key: 'emp_relative',
      label: 'Relatives',
      icon: <TeamOutlined />,
    },
    Base.hasRights('List Employee Permission Summary') && {
      key: 'emp_permission',
      label: 'Permissions',
      icon: <LockOutlined />,
    },

    Base.hasRights('View Employee Logs') && {
      key: 'emp_log',
      label: 'Logs',
      icon: <LockOutlined />,
    },

    // Base.hasRights('List Employee Letters') &&
    {
      key: 'emp_letters',
      label: 'Letters',
      icon: <BookOutlined />,
    },

    // { key: 'emp_salary', label: 'Salaries', icon: <LaptopOutlined /> },
  ]

  if (isLoading) {
    return Loading
  }

  return (
    <React.Fragment>
      <Card className="mb-0" bodyStyle={{ padding: '20px' }}>
        <Row gutter={10}>
          <Col className="">
            <Row>
              <Col span={24}>
                <Avatar
                  size={{ xs: 50, sm: 102, md: 34, lg: 54, xl: 120, xxl: 140 }}
                  src={employee.profile_picture ? employee.profile_picture : '/avatar.png'}
                />
              </Col>
            </Row>
            <Row>
              <Col className="text-center">
                {Base.hasRights('Edit Employees') && (
                  <label
                    onClick={() => setIsUploadPicture(!isUploadPicture)}
                    style={{ color: 'blue', cursor: 'pointer' }}
                    className="text-center"
                  >
                    <CIcon icon={cilCamera} /> Set Picture
                  </label>
                )}
              </Col>
            </Row>
            {Base.hasRights('Print Employee Form') && (
              <Row>
                <Col>
                  <label
                    onClick={() => EmployeeForm(employee)}
                    style={{ color: 'blue', cursor: 'pointer' }}
                    className="text-center"
                  >
                    <CIcon icon={cilFile} /> Employee Form
                  </label>
                </Col>
              </Row>
            )}
            {/* <Row>
              <Col span={24}>
                <label
                  onClick={() => SecurityClearanceForm(employee)}
                  style={{ color: 'blue', cursor: 'pointer' }}
                  className="text-center"
                >
                  <CIcon icon={cilFile} /> Security Cleare Form
                </label>
              </Col>
            </Row> */}

            {/* <Row>
            <Col span={24}>
            <label
                  onClick={() => MedicalFormPDF(employee)}
                  style={{ color: 'blue', cursor: 'pointer' }}
                  className="text-center"
                >
                  <CIcon icon={cilFile} /> Medical Form
                </label>
            </Col>

            </Row>  */}
          </Col>

          <Col className="col-md-4">
            <Dropdown overlay={menu} placement="bottomRight">
              <a href="javascript:;" className="action-icon" style={{ float: 'right' }}>
                <CIcon icon={cilOptions} />
              </a>
            </Dropdown>
            <Row>
              <Col className="col-md-12 col-sm-6">
                <div className="profile-info-left">
                  <h3 className="user-name m-t-0 mb-0" style={{ color: '#343548' }}>
                    {employee.id}-{employee.first_name || 'Employee Name'}{' '}
                    {employee.last_name || ''}
                  </h3>

                  {/* <h6 className="text-muted">
                    <b>{employee.department.name}</b>
                  </h6> */}
                  <div className=""></div>
                  <Row>
                    <Col span={24}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        ({employee.designation.name})
                      </label>
                    </Col>
                    <Col span={10}></Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Employee No: </h6>
                    </Col>
                    <Col span={10}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.personal_file_no}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Pl Number: </h6>
                    </Col>
                    <Col span={10}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.pl_number}
                      </label>
                    </Col>
                    <Col span={1} offset={1}></Col>
                    &nbsp; &nbsp;
                    <Col span={1}>
                      <CIcon
                        icon={cilPencil}
                        onClick={() => setIsPlNumberModalVisible(true)}
                        style={{ cursor: 'pointer', color: 'blue' }}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Date of Join: </h6>
                    </Col>
                    <Col span={10}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {moment(employee.date_of_joining).format('MMMM DD, YYYY')}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Working Since: </h6>
                    </Col>
                    <Col span={10}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.duration}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Grade: </h6>
                    </Col>
                    <Col span={10}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.grade}
                      </label>
                    </Col>
                    <Col span={1} offset={1}></Col>
                    &nbsp; &nbsp;
                    <Col span={1}>
                      <CIcon
                        icon={cilPencil}
                        onClick={() => setIsGradeModalVisible(true)}
                        style={{ cursor: 'pointer', color: 'blue' }}
                      />
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Date Of Birth: </h6>
                    </Col>
                    <Col span={10}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.date_of_birth
                          ? wtGetMonthNameDateYearFormat(employee.date_of_birth)
                          : ''}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Age: </h6>
                    </Col>
                    <Col span={10}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold', color: 'green' }}>
                        {employee.age}
                      </label>
                    </Col>
                  </Row>
                  <Row>
                    <Col span={10}>
                      <h6>Job Type: </h6>
                    </Col>
                    <Col span={10}>
                      <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                        {employee.job_status}
                      </label>
                    </Col>
                    <Col span={4}>
                      {Base.hasRights('Edit Employees') && (
                        <label
                          onClick={() => setIsJobTypeModalVisible(true)}
                          style={{ color: 'blue', float: 'right', cursor: 'pointer' }}
                          className="text-center"
                          title="Employee Extension Form"
                        >
                          <CIcon icon={cilPencil} />
                        </label>
                      )}
                    </Col>
                  </Row>
                  <Row>
                    {(employee.job_status === 'Contractual' ||
                      employee.job_status === 'Deputationist' ||
                      employee.job_status === 'Daily Wager') && (
                      <>
                        <Col span={10}>
                          <h6>Expiry Date:</h6>
                        </Col>
                        <Col span={10}>
                          <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                            {employee.expiry_date
                              ? wtGetMonthNameDateYearFormat(employee.expiry_date)
                              : ''}
                          </label>
                        </Col>
                        <Col span={4}>
                          {Base.hasRights('Add Employee Extension') && (
                            <label
                              onClick={() => setIsEmployeeExtensionFormVisible(true)}
                              style={{ color: 'blue', float: 'right', cursor: 'pointer' }}
                              className="text-center"
                              title="Employee Extension Form"
                            >
                              <CIcon icon={cilPencil} />
                            </label>
                          )}
                        </Col>
                      </>
                    )}

                    {employee.job_status === 'Regular' && (
                      <>
                        <Col span={10}>
                          <h6>Retirement Date:</h6>
                        </Col>
                        <Col span={10}>
                          <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                            {employee.expiry_date
                              ? wtGetMonthNameDateYearFormat(employee.expiry_date)
                              : ''}
                          </label>
                        </Col>
                        <Col span={4}>
                          {Base.hasRights('Add Employee Extension') && (
                            <label
                              onClick={() => setIsEmployeeExtensionFormVisible(true)}
                              style={{ color: 'blue', float: 'right', cursor: 'pointer' }}
                              className="text-center"
                              title="Employee Extension Form"
                            >
                              <CIcon icon={cilPencil} />
                            </label>
                          )}
                        </Col>
                      </>
                    )}
                  </Row>
                </div>
              </Col>
            </Row>
          </Col>
          <Col span={1}>
            <Divider
              type="vertical"
              style={{
                height: '100%',
                backgroundColor: 'transparent',
                borderStyle: 'dashed',
                borderWidth: 1,
                borderColor: '#CBCBCB',
              }}
            />
          </Col>

          <Col className=" col-sm-12 col-md-5">
            <Row>
              <Col span={7}>
                <h6>Phone: </h6>
              </Col>
              <Col span={6}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>{employee.phone_no}</label>
              </Col>
            </Row>
            <Row>
              <Col span={7}>
                <h6>Mobile: </h6>
              </Col>
              <Col span={6}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>{employee.mobile_no}</label>
              </Col>
            </Row>
            <Row>
              <Col span={7}>
                <h6>Offical Email: </h6>
              </Col>
              <Col span={6}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.official_email}
                </label>
              </Col>
            </Row>
            {/* <Row>
              <Col span={6}>
                <h6>Cnic: </h6>
              </Col>
              <Col span={6}>
                <label className="text-muted" style={{ fontWeight: 'bold' }}>
                  {employee.cnic}
                </label>
              </Col>
            </Row> */}
            <Row>
              <Col span={7}>
                <h6>Company: </h6>
              </Col>
              <Col span={13}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.company.name}
                </label>
              </Col>
            </Row>
            <Row align="middle">
              <Col span={7}>
                <h6>Branch: </h6>
              </Col>
              <Col span={13}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.branch.name}
                </label>
              </Col>
              <Col span={1} offset={1}>
                <a
                  href="javascript:;"
                  className="branch_detail"
                  data-bs-toggle="modal"
                  data-bs-target="#branch_detail"
                  style={{ float: 'right' }}
                  onClick={() =>
                    navigate({
                      pathname: '/employee-branch-trackings',
                      search: `?employee_id=${employee.id}`,
                    })
                  }
                >
                  Details
                </a>
              </Col>
              &nbsp;
              <Col span={1}>
                {Base.hasRights('Edit Employee Branch') && (
                  <CIcon
                    icon={cilPencil}
                    onClick={() => editBranch()}
                    style={{ cursor: 'pointer', color: 'blue' }}
                  />
                )}
              </Col>
            </Row>
            <Row align="middle">
              <Col span={7}>
                <h6>Department: </h6>
              </Col>
              <Col span={13}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.department.name}
                </label>
              </Col>
              <Col span={1} offset={1}>
                <a
                  href="javascript:;"
                  className="department_detail"
                  data-bs-toggle="modal"
                  data-bs-target="#department_detail"
                  style={{ float: 'right' }}
                  onClick={() =>
                    navigate({
                      pathname: '/employee-department-trackings',
                      search: `?employee_id=${employee.id}`,
                    })
                  }
                >
                  Details
                </a>
              </Col>
              &nbsp;
              <Col span={1}>
                {Base.hasRights('Edit Employee Department') && (
                  <CIcon
                    icon={cilPencil}
                    onClick={() => editDepartment()}
                    style={{ cursor: 'pointer', color: 'blue' }}
                  />
                )}
              </Col>
            </Row>
            <Row align="middle">
              <Col span={7}>
                <h6>Designation: </h6>
              </Col>
              <Col span={13}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.designation.name}
                </label>
              </Col>
              <Col span={1} offset={1}>
                <a
                  href="javascript:;"
                  className="designation_detail"
                  data-bs-toggle="modal"
                  data-bs-target="#designation_detail"
                  style={{ float: 'right' }}
                  onClick={() =>
                    navigate({
                      pathname: '/employee-designation-trackings',
                      search: `?employee_id=${employee.id}`,
                    })
                  }
                >
                  Details
                </a>
              </Col>
              &nbsp;
              <Col span={1}>
                {Base.hasRights('Edit Employee Designation') && (
                  <CIcon
                    icon={cilPencil}
                    onClick={() => editDesignation()}
                    style={{ cursor: 'pointer', color: 'blue' }}
                  />
                )}
              </Col>
            </Row>
            <Row align="middle">
              <Col span={7}>
                <h6>Reporting To: </h6>
              </Col>
              <Col span={13}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.reporting_to_name}
                </label>
              </Col>
              <Col span={1} offset={1}></Col>
              &nbsp;
              <Col span={1}>
                {Base.hasRights('Edit Employees') && (
                  <CIcon
                    icon={cilPencil}
                    onClick={() => setIsReportingToModalVisible(true)}
                    style={{ cursor: 'pointer', color: 'blue' }}
                  />
                )}
              </Col>
            </Row>
            <Row align="middle">
              <Col span={7}>
                <h6>Form Status: </h6>
              </Col>
              <Col span={13}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.file_status === 0
                    ? 'Pending'
                    : employee.file_status === 1
                    ? 'Received'
                    : employee.file_status === 2
                    ? 'Validated'
                    : ''}
                </label>
              </Col>
              <Col span={1} offset={1}></Col>
              &nbsp;
              <Col span={1}>
                {Base.hasRights('Edit Employees') && (
                  <CIcon
                    icon={cilPencil}
                    onClick={() => setIsFileStatusModalVisible(true)}
                    style={{ cursor: 'pointer', color: 'blue' }}
                  />
                )}
              </Col>
            </Row>
            <Row align="middle">
              <Col span={7}>
                <h6>Evaluation Form: </h6>
              </Col>
              <Col span={13}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.performance_evaluation_template === 'salesTemplate'
                    ? 'Sales Template Form'
                    : employee.performance_evaluation_template === 'staffTemplate'
                    ? 'Staff Template Form'
                    : employee.performance_evaluation_template === 'staffV2Template'
                    ? 'Staff V2 Template Form'
                    : employee.performance_evaluation_template === 'staffOutletTemplate'
                    ? 'Staff Outlet Template Form'
                    : employee.performance_evaluation_template === 'cafeteriaStaffTemplate'
                    ? 'Cafeteria Staff Template Form'
                    : employee.performance_evaluation_template === 'cafeteriaStaffV2Template'
                    ? 'Cafeteria Staff V2 Template Form'
                    : employee.performance_evaluation_template === 'officerTemplate'
                    ? 'Officer Template Form'
                    : employee.performance_evaluation_template === 'outletLabTemplate'
                    ? 'Outlet Lab Template Form'
                    : ''}
                </label>
              </Col>
              <Col span={1} offset={1}></Col>
              &nbsp;
              <Col span={1}>
                {Base.hasRights('Edit Employees') && (
                  <CIcon
                    icon={cilPencil}
                    onClick={() => setIsEvaluationFormModalVisible(true)}
                    style={{ cursor: 'pointer', color: 'blue' }}
                  />
                )}
              </Col>
            </Row>
            <Row align="middle">
              <Col span={7}>
                <h6>Attendance Change Limit: </h6>
              </Col>
              <Col span={13}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.attendance_change_monthly_limit}
                </label>
              </Col>
              <Col span={1} offset={1}></Col>
              &nbsp;
              <Col span={1}>
                {Base.hasRights('Edit Employees') && (
                  <CIcon
                    icon={cilPencil}
                    onClick={() => setIsAttendanceChangeLimitModalVisible(true)}
                    style={{ cursor: 'pointer', color: 'blue' }}
                  />
                )}
              </Col>
            </Row>
            <Row align="middle">
              <Col span={7}>
                <h6>Manual Attendance: </h6>
              </Col>
              <Col span={13}>
                <label style={{ color: '#218ADF', fontWeight: 'bold' }}>
                  {employee.manual_attendance === 1
                    ? 'Yes'
                    : employee.manual_attendance === 2
                    ? 'No'
                    : ''}
                </label>
              </Col>
              <Col span={1} offset={1}></Col>
              &nbsp;
              <Col span={1}>
                {Base.hasRights('Add Manual Attendance') && (
                  <CIcon
                    icon={cilPencil}
                    onClick={() => setIsManualAttendanceModalVisible(true)}
                    style={{ cursor: 'pointer', color: 'blue' }}
                  />
                )}
              </Col>
            </Row>
          </Col>
        </Row>
      </Card>

      <Card style={{ height: 100 }}>
        <Row>
          <Col span={24}>
            <Tabs
              className="nav-tabs nav-tabs-bottom pt-0"
              defaultActiveKey={activeTabKey}
              activeKey={activeTabKey}
              onChange={handleTabChange}
              items={tabItems}
            ></Tabs>
          </Col>
        </Row>
      </Card>

      <br />

      {activeTabKey === 'emp_profile' && <Basic employee={employee} getData={() => getData()} />}
      {activeTabKey === 'emp_family' && <FamilyParticulars employee_id={employee.id} />}
      {activeTabKey === 'emp_next_of_kin' && <NextOfKins employee_id={employee.id} />}
      {activeTabKey === 'emp_work' && <WorkExperiences employee_id={employee.id} />}
      {activeTabKey === 'emp_education' && <EmployeeEducationDetails employee_id={employee.id} />}
      {activeTabKey === 'emp_reference' && <EmployeeReferenceDetails employee_id={employee.id} />}
      {activeTabKey === 'emp_relative' && <EmployedRelatives employee_id={employee.id} />}
      {activeTabKey === 'emp_documents' && <EmployeeDocuments employee_id={employee.id} />}
      {activeTabKey === 'emp_salary' && <EmployeeSalaries employee_id={employee.id} />}
      {activeTabKey === 'emp_leave' && <EmployeeLeaves employee_id={employee.id} />}
      {activeTabKey === 'emp_letters' && <EmployeeLetters employee_id={employee.id} />}
      {activeTabKey === 'emp_attendance' && <EmployeeDailyAttendances employee_id={employee.id} />}
      {activeTabKey === 'emp_evaluation' && (
        <EmployeePerformanceEvaluations
          employee_id={employee.id}
          template={employee.performance_evaluation_template}
        />
      )}
      {activeTabKey === 'emp_permission' && (
        <EmployeePermissionSummaries employee_id={employee.id} />
      )}

      {activeTabKey === 'emp_log' && <EmployeeLogs employee_id={employee.id} />}

      {isBranchEdit && (
        <BranchEditForm visible={isBranchEdit} onClose={() => closeModal()} employeeId={id} />
      )}
      {isDepartmentEdit && (
        <DepartmentEditForm
          visible={isDepartmentEdit}
          onClose={() => closeModal()}
          employeeId={id}
          branchId={employee.branch_id}
        />
      )}
      {isDesignationEdit && (
        <DesignationEditForm
          visible={isDesignationEdit}
          onClose={() => closeModal()}
          employeeId={id}
        />
      )}

      {/* Modals */}
      <EditFileStatus
        visible={isFileStatusModalVisible}
        onCancel={() => setIsFileStatusModalVisible(false)}
        employee={employee}
        onClose={handleEditFileStatus}
      />

      <EditPlNumber
        visible={isPlNumberModalVisible}
        onCancel={() => setIsPlNumberModalVisible(false)}
        employee={employee}
        onClose={handleEditPlNumber}
      />

      <EditJobType
        visible={isJobTypeModalVisible}
        onCancel={() => setIsJobTypeModalVisible(false)}
        employee={employee}
        onClose={handleEditJobType}
      />

      <EditAttendanceChangeLimit
        visible={isAttendanceChangeLimitModalVisible}
        onCancel={() => setIsAttendanceChangeLimitModalVisible(false)}
        employee={employee}
        onClose={handleEditAttendanceChangeLimit}
      />

      <EditManualAttendance
        visible={isManualAttendanceModalVisible}
        onCancel={() => setIsManualAttendanceModalVisible(false)}
        employee={employee}
        onClose={handleEditManualAttendance}
      />

      <EditEvaluationForm
        visible={isEvaluationFormModalVisible}
        onCancel={() => setIsEvaluationFormModalVisible(false)}
        employee={employee}
        onClose={handleEditEvaluationForm}
      />

      <EditReportingTo
        visible={isReportingToModalVisible}
        onCancel={() => setIsReportingToModalVisible(false)}
        employee={employee}
        onClose={handleEditReportingTo}
      />

      <EditGrade
        visible={isGradeModalVisible}
        onCancel={() => setIsGradeModalVisible(false)}
        employee={employee}
        onClose={handleEditGrade}
      />

      <Modal
        title="Upload Picture"
        open={isUploadPicture}
        onCancel={() => closeModal()}
        footer={[
          <Button key="save" type="primary" onClick={uploadPicture} disabled={isDisabled}>
            Save
          </Button>,
          <Button key="close" onClick={() => closeModal()}>
            Close
          </Button>,
        ]}
      >
        <WidgetMediaUploader onChange={(e) => onChange(e)} attachments={attachments} />
      </Modal>
      <EmployeeResignations visible={Resignation} onClose={() => closeModal()} employeeId={id} />

      {isProbationFormVisible && (
        <ProbationEvaluationForm
          visible={isProbationFormVisible}
          onClose={() => setIsProbationFormVisible(false)}
          employeeData={employee}
        />
      )}
      {isEmployeeExtensionFormVisible && (
        <EmployeeExtensionForm
          visible={isEmployeeExtensionFormVisible}
          onClose={() => setIsEmployeeExtensionFormVisible(false)}
          employeeData={employee}
          reloadData={getData}
        />
      )}
      {isAddUserAccountVisible && (
        <AddUserAccount
          visible={isAddUserAccountVisible}
          onClose={() => setIsAddUserAccountVisible(false)}
          employeeData={employee}
        />
      )}
    </React.Fragment>
  )
}

export default EmployeeProfile
