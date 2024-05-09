import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilFile, cilList, cilPencil, cilTrash, cilX } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtHrefHashGetVars } from 'src/helpers/commons/HrefHash'
import EmployeeAttendanceTabs from 'src/widgets/tabs/EmployeeAttendanceTabs'
import { ATTENDANCE_CHANGE_APPROVAL_STATUS_APPROVED, ATTENDANCE_CHANGE_APPROVAL_STATUS_DROPDOWN_OPTIONS, ATTENDANCE_CHANGE_APPROVAL_STATUS_NAMES, ATTENDANCE_CHANGE_APPROVAL_STATUS_PENDING, ATTENDANCE_CHANGE_APPROVAL_STATUS_REJECTED } from 'src/models/attendanceChanges'
export default function Employees() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('employees', params)
  const { state } = useLocation()
  const hash = wtHrefHashGetVars()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [filterAttendanceDate, setFilterAttendanceDate] = useState('')
  const [reasonfilter, setReasonfilter] = useState('')
  const [filterApprovalStatus, setFilterApprovalStatus] = useState(state ? state.approvalStatus : 0)

  const [filterApprovalStatusName, setFilterApprovalStatusName] = useState(state ? ATTENDANCE_CHANGE_APPROVAL_STATUS_NAMES[state.approvalStatus] : '')
  const [employees, setEmployees] = useState([])

  const [newCheckoutfilter, setNewCheckoutfilter] = useState('')
  const [OrignalCheckIn, setOrignalCheckIn] = useState('')
  const [OrignalCheckOut, setOrignalCheckOut] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const navigate = useNavigate()

  //handling pagination and sorting
  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const approve = (id, action, level) => {
    wtApiCall(
      'employee_attendance_change/' + id,
      {
        action: action,
        level: level,
      },
      'post',
      (response) => {
        lzNotifySuccessMessage(response.data)
        getData()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const changeValues = (key, val) => {
    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'approval_status') {
      setFilterApprovalStatus(val.value)
      setFilterApprovalStatusName(val.label)
    }
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_attendance_change',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        employee_id: filterEmployeeId,
        attendance_date: filterAttendanceDate,
        approval_status: filterApprovalStatus
      },
      'get',
      (response) => {
        setData(response.data.data)
        setTotalRecords(response.data.total)
        setDisplayFromCount(response.data.from)
        setDisplayToCount(response.data.to)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }
  const columns = [
    {
      key: 'attendance_date',
      title: () => {
        return (
          <div>
            Date
            {filterAttendanceDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterAttendanceDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.employee_attendances.attendance_date,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('date', filterAttendanceDate, setFilterAttendanceDate, getData),
    },
    {
      key: 'name',
      title: () => {
        return (
          <div>
            Employee Name
            {filterEmployeeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => (
        <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_attendance`}>
          {record.employee.full_name}
        </Link>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('employee_id', employees, changeValues, 'Select Employee', getData),
    },

    {
      key: 'orignal_check_id',
      title: () => {
        return (
          <div>
            Orignal Check In
            {OrignalCheckIn && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{OrignalCheckIn}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) =>
        record.employee_attendances.check_in ? record.employee_attendances.check_in : '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'new_check_in',
      title: () => {
        return <div>New Check In</div>
      },

      render: (record) => {
        let color = record.employee_attendances.check_in === record.check_in ? '' : 'blue'

        return <span style={{ color }}>{record.check_in}</span>
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'orignal_check_out',
      title: () => {
        return (
          <div>
            Orignal Check Out
            {OrignalCheckOut && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{OrignalCheckOut}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) =>
        record.employee_attendances.check_out ? record.employee_attendances.check_out : '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'check_out',
      title: () => {
        return (
          <div>
            New Check Out
            {newCheckoutfilter && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{newCheckoutfilter}"</span>
                </span>
              </>
            )}
          </div>
        )
      },

      render: (record) => {
        let color = record.employee_attendances.check_out === record.check_out ? '' : 'blue'

        return <span style={{ color }}>{record.check_out}</span>
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'reason',
      title: () => {
        return (
          <div>
            Reason
            {reasonfilter && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{reasonfilter}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.reason,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'approval_status',
      title: () => {
        return (
          <div>
            Approval Status
            {filterApprovalStatusName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterApprovalStatusName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => {
        return (
          <>
            {record.approval_status === ATTENDANCE_CHANGE_APPROVAL_STATUS_APPROVED && <span style={{ color: 'green' }}>Approved</span>}
            {record.approval_status === ATTENDANCE_CHANGE_APPROVAL_STATUS_REJECTED && <span style={{ color: 'red' }}>Rejected </span>}
            {record.approval_status === ATTENDANCE_CHANGE_APPROVAL_STATUS_PENDING &&
              !Base.hasRights('Approve Employee Attendance Changes') && (
                <span style={{ color: 'blue' }}>Pending</span>
              )}
            {record.approval_status === ATTENDANCE_CHANGE_APPROVAL_STATUS_PENDING &&
              Base.hasRights('Approve Employee Attendance Changes') && (
                <>
                  <CButton
                    className="text-white btn-sm"
                    shape="rounded-pill"
                    color="success"
                    onClick={() => approve(record.id, 'approve', 'first')}
                  >
                    <CIcon icon={cilCheck} />
                  </CButton>
                  <CButton
                    className="text-white btn-sm"
                    shape="rounded-pill"
                    color="danger"
                    onClick={() => approve(record.id, 'reject', 'first')}
                  >
                    <CIcon icon={cilX} />
                  </CButton>
                </>
              )}
          </>
        )
      },
      ...getDropdownSearchProps("approval_status",
        ATTENDANCE_CHANGE_APPROVAL_STATUS_DROPDOWN_OPTIONS,
        changeValues,
        "Select Status",
        getData)
    },

    {
      key: 'counter_approved',
      title: 'Counter Status',
      render: (record) => {
        return (
          <>
            {record.hr_approval_status === ATTENDANCE_CHANGE_APPROVAL_STATUS_APPROVED && <span style={{ color: 'green' }}>Approved </span>}
            {record.hr_approval_status === ATTENDANCE_CHANGE_APPROVAL_STATUS_REJECTED && <span style={{ color: 'red' }}>Rejected</span>}
            {record.hr_approval_status === ATTENDANCE_CHANGE_APPROVAL_STATUS_PENDING &&
              record.approval_status === ATTENDANCE_CHANGE_APPROVAL_STATUS_APPROVED &&
              Base.hasRights('Counter Approve Employee Attendance Changes') && (
                <>
                  <CButton
                    className="text-white btn-sm"
                    shape="rounded-pill"
                    color="success"
                    onClick={() => approve(record.id, 'approve', 'counter')}
                  >
                    <CIcon icon={cilCheck} />
                  </CButton>
                  <CButton
                    className="text-white btn-sm"
                    shape="rounded-pill"
                    color="danger"
                    onClick={() => approve(record.id, 'reject', 'counter')}
                  >
                    <CIcon icon={cilX} />
                  </CButton>
                </>
              )}
          </>
        )
      },
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {record.approval_status === 1 && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_attendance_change', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {/* {
              record.approval_status === 1  && (
                <CButton
                  className="text-white btn-sm"
                  color="success"
                  shape="rounded-pill"
                  onClick={() => handlePerformanceAction(record.id, 'copyRecommend')}
                  title="Recommend Evaluation"
                >
                  <CIcon icon={cilCheck} />
                </CButton>
              )} */}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData('employees', {}, [setEmployees], 1)
    getData()
  }, [])

  return (
    <>
      <EmployeeAttendanceTabs tab_id={1} />

      {!params.isAdding && params.editId == 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Employee Attendance Changes</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <DataTable
                  data={data}
                  columns={columns}
                  pageSize={pageSize}
                  totalRecords={totalRecords}
                  onTableChange={onTableChange}
                  isLoading={isLoading}
                  currentPage={currentPage}
                />
                <RowCount
                  displayFromCount={displayFromCount}
                  displayToCount={displayToCount}
                  totalRecords={totalRecords}
                />
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      )}
    </>
  )
}
