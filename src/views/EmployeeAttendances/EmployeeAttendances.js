import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import BaseListing from 'src/BaseListings'
import { cilTrash } from '@coreui/icons'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { EmployeeAttendanceTypeOptions } from 'src/helpers/commons/dropdownOptions'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import EmployeeAttendanceTabs from 'src/widgets/tabs/EmployeeAttendanceTabs'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import moment from 'moment'
import { Link, useNavigate } from 'react-router-dom'
import { wtConvertHourValue } from 'src/helpers/commons/moment'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { wtRoundNumberToSpecifedDigits } from 'src/helpers/commons/utils'

export default function EmployeeAttendances() {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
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
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterID, setFilterID] = useState('')
  const navigate = useNavigate()

  const handleApprove = () => {
    const selectedRows = data.filter((row) => row.selected)
    if (selectedRows.length === 0) {
      return
    }
    wtApiCall(
      'employee_attendances',
      {
        data: selectedRows,
      },
      'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        getData()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
      },
    )
  }

  const calculateMinuteDifference = (checkIn, checkOut) => {
    const startDateTime = new Date(checkIn)
    const endDateTime = new Date(checkOut)

    // Calculate the difference in milliseconds
    const differenceInMilliseconds = endDateTime - startDateTime

    // Convert milliseconds to minutes
    const differenceInMinutes = differenceInMilliseconds / (1000 * 60)

    const differenceInHours = differenceInMinutes / 60
    return differenceInHours.toFixed(2)
  }

  const onCheckInChange = (newValue, index) => {
    const record = [...data]
    const check_out = record[index].check_out;
    if (record[index].check_out && record[index].check_out_datetime) {
      const check_in_datetime = record[index].attendance_date + " " + newValue
      const check_out_datetime = record[index].check_out_datetime

      record[index].check_in = newValue
      record[index].check_in_datetime = check_out_datetime

      const working_hours = calculateMinuteDifference(check_in_datetime, check_out_datetime)
      record[index].working_hours = working_hours

      if (record[index].employee_shift !== null) {
        const shift_time = record[index].employee_shift.shift.time;
        const shift_out = record[index].employee_shift.shift.to;
        if (working_hours > shift_time && check_out >= shift_out) {
          let overtime_hours = working_hours - shift_time
          record[index].overtime_hours = overtime_hours.toFixed(2)
        }
      }
    }
    else {
      const check_in_datetime = record[index].attendance_date + ' ' + newValue;
      const check_out_datetime = record[index].check_out_datetime

      // const working_hours = calculateMinuteDifference(check_in_datetime, check_out_datetime)

      record[index].check_in = newValue;
      record[index].check_in_datetime = check_in_datetime;
      // record[index].working_hours = working_hours;
    }

    setData(record)

  }

  const onCheckOutChange = (newValue, index) => {
    const record = [...data]
    const check_out = record[index].check_out;
    if (record[index].check_in && record[index].check_in_datetime) {
      const check_out_datetime = record[index].attendance_date + " " + newValue
      const check_in_datetime = record[index].check_in_datetime
      record[index].check_out = newValue
      record[index].check_out_datetime = check_out_datetime

      const working_hours = calculateMinuteDifference(check_in_datetime, check_out_datetime)
      record[index].working_hours = working_hours

      if (record[index].employee_shift !== null) {
        const shift_time = record[index].employee_shift.shift.time;
        const shift_out = record[index].employee_shift.shift.to;
        if (working_hours > shift_time && check_out >= shift_out) {
          let overtime_hours = working_hours - shift_time
          record[index].overtime_hours = overtime_hours.toFixed(2)
        }
      }
    }
    else {
      const check_out_datetime = record[index].attendance_date + ' ' + newValue;
      const check_in_datetime = record[index].check_in_datetime

      // const working_hours = calculateMinuteDifference(check_in_datetime, check_out_datetime)

      record[index].check_out = newValue;
      record[index].check_out_datetime = check_out_datetime;
      // record[index].working_hours = working_hours;
    }

    setData(record)
  }

  const onTypeChange = (newValue, index) => {
    let record = [...data];
    record[index].type = newValue
    setData(record)
  }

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
      'employee_attendances',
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
        from_date: filterFromDate,
        to_date: filterToDate,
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
        <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_attendance`}>
          {record.employee_id}
        </Link>
      ),
      width: '5%',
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
        <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_attendance`}>
          {record.employee.name}
        </Link>
      ),
      width: '15%',
      ...getDropdownSearchProps('employee_id', employees, changeValues, 'Select Employee', getData),
    },
    {
      key: 'shift_name',
      title: () => {
        return <div>Shift Name</div>
      },
      dataIndex: 'shift_name',
      render: (text, record) => {
        if (record.employee_shift_id !== null) {
          return <span style={{ color: 'blue' }}>{record.employee_shift.shift.name}</span>
        }
      }
      ,
      width: '10%'
    },
    // {
    //   key: 'branch_id',
    //   title: () => {
    //     return (
    //       <div>
    //         Branch
    //         {filterBranchName && (
    //           <>
    //             <br></br>
    //             <span style={{ color: 'blue' }}>
    //               Filtering:<span style={{ color: 'green' }}>"{filterBranchName}"</span>
    //             </span>
    //           </>
    //         )}
    //       </div>
    //     )
    //   },
    //   render: (record) => record.employee.branch.name,
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    //   width: '10%',
    //   ...getDropdownSearchProps('branch_id', branches, changeValues, 'Select Branch', getData),
    // },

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
      render: (text) => {
        return <span >{wtGetDateMonthYearFormat(text)}</span>
      },
      width: '10%',
    },

    {
      key: 'check_in',
      title: () => {
        return (
          <div>
            Check In
            {filterCheckIn && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}> "{filterCheckIn}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (item, record, index) => (
        <span style={{ color: 'blue' }} >{record.is_updated ? record.updated_check_in : record.check_in}</span>
      ),
      width: '5%'
    },
    {
      key: 'check_out',
      title: () => {
        return (
          <div>
            Check Out
            {filterCheckOut && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}> "{filterCheckOut}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (item, record, index) => (
        <span style={{ color: 'blue' }} >{record.is_updated ? record.updated_check_out : record.check_out}</span>
      ),
      width: '5%',
    },

    {
      key: 'working_hours',
      title: () => {
        return <div>Working Hours</div>
      },
      dataIndex: 'working_hours',
      render: (text, record) => (
        <span style={{ color: 'blue' }}>{wtConvertHourValue(record.is_updated ? record.updated_working_hours : record.working_hours)}</span>
      ),
      width: '10%'
    },
    {
      key: 'late_coming',
      title: () => {
        return <div>Late Coming</div>
      },
      dataIndex: 'late_coming',
      render: (text, record) => (
        <span style={{ color: 'red' }}>{record.is_updated ? wtRoundNumberToSpecifedDigits(record.updated_late_coming) + " min" : wtRoundNumberToSpecifedDigits(record.late_coming) ? wtRoundNumberToSpecifedDigits(record.late_coming) + " min" : ""}</span>
      ),
      width: '10%'
    },
    {
      key: 'early_going',
      title: () => {
        return <div>Early Going</div>
      },
      dataIndex: 'early_going',
      render: (text, record) => (
        <span style={{ color: 'red' }}>{record.is_updated ? wtRoundNumberToSpecifedDigits(record.updated_early_going) + " min" : wtRoundNumberToSpecifedDigits(record.early_going) ? wtRoundNumberToSpecifedDigits(record.early_going) + " min" : ""}</span>
      ),
      width: '10%'
    },
    {
      key: 'overtime_hours',
      title: () => {
        return <div>Overtime Hours</div>
      },
      dataIndex: 'overtime_hours',
      render: (text, record) => (
        <span style={{ color: 'blue' }}>{wtConvertHourValue(record.is_updated ? record.updated_overtime_hours : record.overtime_hours)}</span>
      ),
      width: '5%'
    },

    {
      key: 'type',
      title: 'Type',
      render: (text, record, index) => {
        if (record.type === 'Public Holiday') {
          return (
            <span style={{ color: 'blue' }}>{record.remarks}</span>
          )
        }
        else if (record.leave_approve_pending > 0) {
          return (
            <span style={{ color: 'red' }}>Leave Approval Pending</span>
          )
        }
        else {
          return (
            <span style={{ color: 'green' }}>{record.is_updated ? record.updated_type : record.type}</span>
          )
        }
      },
      width: '10%',
    },

    // {
    //   key: 'action',
    //   title: 'Action',
    //   render: (record) => {
    //     return (
    //       <>
    //         {/* {Base.hasRights('View Employee Attendances') && (
    //           <CButton
    //             className="text-white btn-sm"
    //             color="success"
    //             shape="rounded-pill"
    //             onClick={() => onView(record.id)}
    //           >
    //             <CIcon icon={cilList} />
    //           </CButton>
    //         )}
    //         {Base.hasRights('Edit Employee Attendances') && (
    //           <CButton
    //             className="text-white btn-sm"
    //             color="primary"
    //             shape="rounded-pill"
    //             onClick={() => onEdit(record.id)}
    //           >
    //             <CIcon icon={cilPencil} />
    //           </CButton>
    //         )} */}
    //         {Base.hasRights('Delete Employee Attendances') && (
    //           <CButton
    //             className="text-white btn-sm"
    //             shape="rounded-pill"
    //             color="danger"
    //             onClick={() => Base.deleteData('employee_attendances', record.id, getData)}
    //           >
    //             <CIcon icon={cilTrash} />
    //           </CButton>
    //         )}
    //       </>
    //     )
    //   },
    //   width:'5%'
    // },
  ]

  useEffect(() => {
    Base.dropdownData('branches,employees', {}, [setBranches, setEmployees], 1)
    getData()
  }, [])

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Attendance Details</CCardTitle>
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
