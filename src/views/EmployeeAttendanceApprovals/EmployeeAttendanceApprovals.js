import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import BaseListing from 'src/BaseListings'
import { cilTrash } from '@coreui/icons'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import EmployeeAttendanceTabs from 'src/widgets/tabs/EmployeeAttendanceTabs'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import { Link, useNavigate } from 'react-router-dom'

export default function EmployeeAttendanceApprovals() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState([])
  const [filterFromDate, setFilterFromDate] = useState('')
  const [filterToDate, setFilterToDate] = useState('')
  const [branches, setBranches] = useState([])
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [employees, setEmployees] = useState([])
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [filterAttendanceDate, setFilterAttendanceDate] = useState('')
  const [filterType, setFilterType] = useState('')
  const [filterCheckIn, setFilterCheckIn] = useState('')
  const [filterCheckOut, setFilterCheckOut] = useState('')
  const [filterWorkingHours, setFilterWorkingHours] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const navigate = useNavigate()
  const [filterID, setFilterID] = useState('')

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }

    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
  }

  //handling pagination and sorting
  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_attendance_approvals',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        branch_id: filterBranchId,
        employee_id: filterEmployeeId,
        attendance_date: filterAttendanceDate,
        type: filterType,
        check_in: filterCheckIn,
        check_out: filterCheckOut,
        working_hours: filterWorkingHours,
        id: filterID,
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

  // data Table columns
  const columns = [
    {
      key: 'id',
      title: () => {
        return (
          <div>
            ID
            {filterID && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterID}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <Link to={`/employee-profile`} state={{ id: record.id }}>
          {text}
        </Link>
      ),
      ...getColumnSearchProps('id', filterID, setFilterID, getData),
    },

    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <Link to={`/employee-profile`} state={{ id: record.id }}>
          {record.employee.name}
        </Link>
      ),
      ...getDropdownSearchProps('employee_id', employees, changeValues, 'Select Employee', getData),
    },
    {
      key: 'branch_id',
      title: () => {
        return (
          <div>
            Branch
            {filterBranchName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBranchName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.branch.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('branch_id', branches, changeValues, 'Select Branch', getData),
    },

    {
      key: 'attendance_date',
      title: () => {
        return (
          <div>
            Attendance Date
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
      dataIndex: 'attendance_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'attendance_date',
        filterAttendanceDate,
        setFilterAttendanceDate,
        getData,
      ),
    },

    {
      key: 'check_in',
      title: () => {
        return (
          <div>
            Check In
            {filterCheckIn && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCheckIn}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'check_in',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('check_in', filterCheckIn, setFilterCheckIn, getData),
    },

    {
      key: 'check_out',
      title: () => {
        return (
          <div>
            Check Out
            {filterCheckOut && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCheckOut}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'check_out',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('check_out', filterCheckOut, setFilterCheckOut, getData),
    },

    {
      key: 'type',
      title: () => {
        return (
          <div>
            Type
            {filterType && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterType}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'type',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('type', filterType, setFilterType, getData),
    },

    {
      key: 'working_hours',
      title: () => {
        return (
          <div>
            Working Hours
            {filterWorkingHours && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterWorkingHours}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'working_hours',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('working_hours', filterWorkingHours, setFilterWorkingHours, getData),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('Delete Employee Attendance Approvals') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_attendance_approvals', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData('branches,employees', {}, [setBranches, setEmployees], 1)
  }, [])

  return (
    <>
      <EmployeeAttendanceTabs tab_id={2} />
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Attendance Approval Details</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md={2}>
                  <WidgetDatePicker value={filterFromDate} setDate={setFilterFromDate} />
                </CCol>
                <CCol md={2}>
                  <WidgetDatePicker value={filterToDate} setDate={setFilterToDate} />
                </CCol>
                <CCol md={2}>
                  <CButton color="primary" onClick={() => getData()} style={{ marginLeft: '1%' }}>
                    Search
                  </CButton>
                </CCol>
              </CRow>
              <br />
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
    </>
  )
}
