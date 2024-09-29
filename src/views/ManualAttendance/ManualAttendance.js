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
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { EmployeeAttendanceTypeOptions } from 'src/helpers/commons/dropdownOptions'
import MultipleSelection from './MultipleSelection'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import EmployeeAttendanceTabs from 'src/widgets/tabs/EmployeeAttendanceTabs'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import moment from 'moment'
import { Link, useNavigate } from 'react-router-dom'
import { wtConvertHourValue, wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { wtRoundNumberToSpecifedDigits } from 'src/helpers/commons/utils'
import { Checkbox, Select } from 'antd'

export default function ManualAttendance() {
  const Base = new BaseListing()
  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState([])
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
  const [designations, setDesignations] = useState([])
  const [filterDesignationId, setFilterDesignationId] = useState(0)
  const [filterDesignationName, setFilterDesignationName] = useState('')
  const navigate = useNavigate()
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [isModalVisible, setModalVisible] = useState(false) // Control modal visibility

  const handleApprove = () => {
    if (selectedRows.length === 0) {
      alert('Please Select atleast 1 record');
      return
    }
    wtApiCall(
      'manual_attendances',
      {
        data: JSON.stringify(selectedRows),
        selectedRowKeys: selectedRowKeys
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

  const handleCloseModal = () => {
    setModalVisible(false)
  }
  const handleMultiple = () => {

    if (selectedRows.length === 0) {
      alert('Please Select atleast 1 record');
      return
    }
    else {
      setModalVisible(true)

    }

  }

  const handleMultipleSelection = (checkIn, checkOut) => {
    selectedRows.map((row, index) => {
      if (row.type !== 'Leave' || row.type !== "Public Holiday" || row.type !== "Weekly Holiday") {
        onCheckInChange(checkIn, index)
        onCheckOutChange(checkOut, index)
      }
    })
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
    const is_day_changed = record[index].is_day_changed;
    const overtime_start_after = record[index].employee.designation.overtime_start_after;
    const type = record[index].type;
    if (record[index].check_out && record[index].check_out_datetime) {
      const check_in_datetime = record[index].attendance_date + " " + newValue
      const check_out_datetime = record[index].check_out_datetime

      record[index].check_in = newValue
      record[index].check_in_datetime = check_in_datetime

      let working_hours = calculateMinuteDifference(check_in_datetime, check_out_datetime)
      if (working_hours < 0 && record[index].is_day_changed) {
        working_hours = working_hours * (-1)
        working_hours = 24 - working_hours;
      }
      record[index].working_hours = working_hours

      if (record[index].employee_shift !== null) {
        const shift_time = record[index].employee_shift.shift.time;
        const shift_out = record[index].employee_shift.shift.to;
        if ((type === 'Weekly Holiday' || type === 'Public Holiday') && working_hours > 0) {
          record[index].overtime_hours = working_hours
        }
        else if (working_hours > shift_time && (working_hours - shift_time) > (overtime_start_after / 60)) {
          let overtime_hours = working_hours - shift_time
          record[index].overtime_hours = overtime_hours.toFixed(2) - (overtime_start_after / 60)
        }
        else {
          record[index].overtime_hours = 0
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

    record[index].type = 'Present';

    setData(record)

  }

  const onCheckOutChange = (newValue, index) => {
    const record = [...data]
    const check_out = record[index].check_out;
    const is_day_changed = record[index].is_day_changed;
    const overtime_start_after = record[index].employee.designation.overtime_start_after;
    const type = record[index].type;
    if (record[index].check_in && record[index].check_in_datetime) {
      const check_out_datetime = record[index].attendance_date + " " + newValue
      const check_in_datetime = record[index].check_in_datetime
      record[index].check_out = newValue
      record[index].check_out_datetime = check_out_datetime


      let working_hours = calculateMinuteDifference(check_in_datetime, check_out_datetime)
      if (working_hours < 0 && record[index].is_day_changed) {
        working_hours = working_hours * (-1)
        working_hours = 24 - working_hours;
      }
      record[index].working_hours = working_hours

      if (record[index].employee_shift !== null) {
        const shift_time = record[index].employee_shift.shift.time;
        const shift_out = record[index].employee_shift.shift.to;
        if ((type === 'Weekly Holiday' || type === 'Public Holiday') && working_hours > 0) {
          record[index].overtime_hours = working_hours
        }
        else if (working_hours > shift_time && (working_hours - shift_time) > (overtime_start_after / 60)) {
          let overtime_hours = working_hours - shift_time
          record[index].overtime_hours = overtime_hours.toFixed(2) - (overtime_start_after / 60)
        }
        else {
          record[index].overtime_hours = 0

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

    record[index].type = 'Present';

    setData(record)
  }

  const onTypeChange = (newValue, index) => {
    let record = [...data];
    const working_hours = record[index].working_hours;
    record[index].type = newValue

    if (newValue === 'Absent' || newValue === 'Leave' || newValue === 'On Move') {
      record[index].check_in = '';
      record[index].check_in_datetime = '';
      record[index].check_out = '';
      record[index].check_out_datetime = '';
      record[index].working_hours = 0;
      record[index].overtime_hours = 0;
    }

    if ((newValue === 'Weekly Holiday' || newValue === 'Public Holiday') && working_hours > 0) {
      let overtime_hours = working_hours;
      record[index].overtime_hours = overtime_hours;
    }

    setData(record)
  }

  const changeValues = (key, val) => {

    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'designation_id') {
      setFilterDesignationId(val.value)
      setFilterDesignationName(val.label)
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
      'manual_attendances',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        employee_id: filterEmployeeId,
        attendance_date: filterAttendanceDate,
        type: filterType,
        check_in: filterCheckIn,
        check_out: filterCheckOut,
        id: filterID,
        designation_id: filterDesignationId,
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

  const onChange = (value, index, key) => {
    setSelectedRows([])
    setSelectedRowKeys([])

    const record = [...data]
    if (value !== '') {
      record[index][key] = parseFloat(value)
    }
    else {
      record[index][key] = 0
    }
    setData(record)

  }

  const handleCheck = (check, index) => {
    const record = [...data]
    record[index].is_day_changed = check ? 1 : 0;
    setData(record)
    onCheckOutChange(record[index].check_out, index)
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
        <Link to={`/employee-profile?id=${record.employee_id}`} target='blank'>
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
        <Link to={`/employee-profile?id=${record.employee_id}`} target='blank'>
          {record.employee.name}
        </Link>
      ),
      ...getDropdownSearchProps('employee_id', employees, changeValues, 'Select Employee', getData),

    },

    {
      key: 'designation_id',
      title: () => {
        return (
          <div>
            Designation
            {filterDesignationName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDesignationName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.employee.designation.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'designation_id',
        designations,
        changeValues,
        'Select Designation',
        getData,
      ),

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
      },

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
      render: (text) => {
        return <span>{wtGetDateMonthYearFormat(text)}</span>
      },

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
        <input type="time" disabled={record.type === 'Leave' || record.type === 'On Move' || record.type === 'Absent'} value={record.check_in} className='form-control' onChange={(ev) => onCheckInChange(ev.target.value, index)} />
      ),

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
        <input type="time" value={record.check_out} disabled={record.type === 'Leave' || record.type === 'On Move' || record.type === 'Absent'} className='form-control' onChange={(ev) => onCheckOutChange(ev.target.value, index)} />
      ),

    },

    {
      key: 'check_out',
      title: () => {
        return ('Day Changed?')
      },
      render: (item, record, index) => (
        <Checkbox checked={record.is_day_changed} onChange={(ev) => handleCheck(ev.target.checked, index)} />
      ),

    },

    {
      key: 'working_hours',
      title: () => {
        return <div>Working Hours</div>
      },
      dataIndex: 'working_hours',
      render: (text, record) => (
        <span style={{ color: 'blue' }}>
          {wtRoundNumberToSpecifedDigits(record.working_hours)}
        </span>
      ),

    },
    {
      key: 'overtime_hours',
      title: () => {
        return <div>Overtime Hours</div>
      },
      dataIndex: 'overtime_hours',
      render: (text, record) => (
        <input type="number" step={0.00} disabled={record.type === 'Leave' || record.type === 'On Move' || record.type === 'Absent'} value={record.overtime_hours} className='form-control' max={24} />
      ),

    },
    {
      key: 'type',
      title: () => {
        return <div>Type</div>
      },
      dataIndex: 'type',
      render: (text, record, index) => {
        if (record.type !== 'Leave' && record.type !== 'On Move') {
          return (
            <Select
              options={EmployeeAttendanceTypeOptions.filter((item) => item.value !== 'Leave' && item.value !== 'On Move')}
              onChange={(value) => onTypeChange(value, index)}
              value={record.type}
            />
          )
        }
        else {
          return (
            <span style={{ color: 'blue' }} >{record.type}</span>
          )
        }
      },

    },
  ]
  const onSelectChange = (newSelectedRowKeys, selectedRows) => {
    setSelectedRowKeys(newSelectedRowKeys);
    setSelectedRows(selectedRows)
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };
  useEffect(() => {
    Base.dropdownData('designations,employees', {}, [setDesignations, setEmployees], 1)
    getData()
  }, [])

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Manual Attendance:</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md={12}>
                  {Base.hasRights('Add Manual Attendances') && (
                    <CButton
                      color="info"
                      className="text-white"
                      style={{ float: 'right' }}
                      onClick={handleApprove}
                      disabled={isDisabled}
                    >
                      Process
                    </CButton>

                  )}
                  <CButton
                    color="primary"
                    className="text-white "
                    style={{ float: 'right', margin: '0px 10px' }}
                    onClick={handleMultiple}
                    disabled={isDisabled}
                  >
                    Multiple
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
                rowSelection={rowSelection}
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
      <MultipleSelection
        visible={isModalVisible}
        onClose={handleCloseModal}
        handleMultipleSelection={handleMultipleSelection}
      />
    </>
  )
}
