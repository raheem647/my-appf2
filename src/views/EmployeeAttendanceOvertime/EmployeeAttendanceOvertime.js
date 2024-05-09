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
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import EmployeeAttendanceTabs from 'src/widgets/tabs/EmployeeAttendanceTabs'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import moment from 'moment'
import { Link, useNavigate } from 'react-router-dom'
import { wtConvertHourValue, wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { wtRoundNumberToSpecifedDigits } from 'src/helpers/commons/utils'

export default function EmployeeAttendanceOvertime() {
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

  const handleApprove = () => {
    if (selectedRows.length === 0) {
      return
    }
    wtApiCall(
      'employee_attendance_overtime',
      {
        data: JSON.stringify(selectedRows),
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
      'employee_attendance_overtime',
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

  const onRemarksChange = (value, index, key) => {
    setSelectedRows([])
    setSelectedRowKeys([])
    const record = [...data]
    record[index][key] = value
    setData(record)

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

    // {
    //   key: 'shift_name',
    //   title: () => {
    //     return <div>Shift Name</div>
    //   },
    //   dataIndex: 'shift_name',
    //   render: (text, record) => {
    //     if (record.employee_shift_id !== null) {
    //       return <span style={{ color: 'blue' }}>{record.employee_shift.shift.name}</span>
    //     }
    //   },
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
        <span style={{ color: 'blue' }}>
          {record.updated_check_in ? record.updated_check_in : record.check_in}
        </span>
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
        <span style={{ color: 'blue' }}>
          {record.updated_check_out ? record.updated_check_out : record.check_out}
        </span>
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
          {wtConvertHourValue(
            record.updated_working_hours ? record.updated_working_hours : record.working_hours,
          )}
        </span>
      ),
    },
    {
      key: 'shift_duration',
      title: () => {
        return <div>Shift Duration</div>
      },
      dataIndex: 'shift_duration',
      render: (text, record) => (wtConvertHourValue(text)),
    },
    // {
    //   key: 'late_coming',
    //   title: () => {
    //     return <div>Late Coming</div>
    //   },
    //   dataIndex: 'late_coming',
    //   render: (text, record) => (<span style={{ color: 'red' }}>
    //       {record.is_updated ? record.updated_late_coming + ' min' : record.late_coming ? record.late_coming + ' min'
    //           : ''}
    //     </span>
    //   ),
    // },
    // {
    //   key: 'early_going',
    //   title: () => {
    //     return <div>Early Going</div>
    //   },
    //   dataIndex: 'early_going',
    //   render: (text, record) => (
    //     <span style={{ color: 'red' }}>
    //       {record.is_updated ? record.updated_early_going + ' min' : record.early_going ? record.early_going + ' min'
    //           : ''}
    //     </span>
    //   ),
    // },
    {
      key: 'overtime_hours',
      title: () => {
        return <div>Overtime Hours</div>
      },
      dataIndex: 'overtime_hours',
      render: (text, record, index) => (
        <input type="number" value={wtRoundNumberToSpecifedDigits(record.updated_overtime_hours !== null ? record.updated_overtime_hours : record.overtime_hours)} className='form-control' step={0.001} onChange={(ev) => onChange(ev.target.value, index, record.updated_overtime_hours !== null ? 'updated_overtime_hours' : 'overtime_hours')} />
      ),
    },
    {
      key: 'overtime_remarks',
      title: () => {
        return <div>Overtime Remarks</div>
      },
      dataIndex: 'overtime_remarks',
      render: (text, record, index) => (
        <textarea type="text" value={(record.overtime_remarks)} className='form-control' onChange={(ev) => onRemarksChange(ev.target.value, index,"overtime_remarks")} />
      ),
    },
  ]
  const onSelectChange = (newSelectedRowKeys, selectedRows) => {
    setSelectedRowKeys(newSelectedRowKeys);
    console.log(selectedRows)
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
      <EmployeeAttendanceTabs tab_id={2} />
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Overtime Approval</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md={12}>
                  {Base.hasRights('Approve Employee Attendance Overtime') && (
                    <CButton
                      color="info"
                      className="text-white"
                      style={{ float: 'right' }}
                      onClick={handleApprove}
                      disabled={isDisabled}
                    >
                      Approve
                    </CButton>
                  )}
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
    </>
  )
}
