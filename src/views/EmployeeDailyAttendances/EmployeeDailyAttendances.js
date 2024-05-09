import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import BaseListing from 'src/BaseListings'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import moment from 'moment'
import { wtConvertHourValue } from 'src/helpers/commons/moment'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import EditModel from './EditModel'
import { wtRoundNumberToSpecifedDigits } from 'src/helpers/commons/utils'
export default function EmployeeDailyAttendances({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState([])
  const [filterFromDate, setFilterFromDate] = useState(
    moment().subtract(1, 'month').format('YYYY-MM-DD'),
  )
  const [filterToDate, setFilterToDate] = useState(moment().format('YYYY-MM-DD'))
  const [filterAttendanceDate, setFilterAttendanceDate] = useState('')
  const [filterDay, setFilterDay] = useState('')
  const [filterCheckIn, setFilterCheckIn] = useState('')
  const [filterCheckOut, setFilterCheckOut] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterLateComing, setFilterLateComing] = useState('')
  const [filterEarlyGoing, setFilterEarlyGoing] = useState('')
  const [filterOvertimeHours, setFilterOvertimeHours] = useState('')
  const [isAttendanceModelVisiable, setIsAttendanceModelVisiable] = useState(false)
  const [editId, setEditId] = useState(0)





  //handling pagination and sorting
  const onTableChange = (pagination, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const onEdit = (editId) => {
    // console.log(editId)
    setEditId(editId)
    setIsAttendanceModelVisiable(true)
  }

  const handleEditModel = (updatedInfo) => {
    setIsAttendanceModelVisiable(false)
    getData()
  }
  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'daily_attendances',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        attendance_date: filterAttendanceDate,
        day: filterDay,
        check_in: filterCheckIn,
        check_out: filterCheckOut,
        from_date: filterFromDate,
        to_date: filterToDate,
        late_coming: filterLateComing,
        early_going: filterEarlyGoing,
        overtime_hours: filterOvertimeHours,
        employee_id: employee_id,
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
      key: 'attendance_date',
      title: () => {
        return <div>Date</div>
      },
      dataIndex: 'attendance_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text) => {
        return <span style={{ color: '' }}>{wtGetDateMonthYearFormat(text)}</span>
      }
    },
    {
      key: 'shift_name',
      title: () => {
        return <div>Shift Name</div>
      },
      dataIndex: 'shift_name',
      render: (text, record) => {
        if (record.employee_shift_id !== null) {
          return <span style={{ color: 'blue' }}> {record.employee_shift.shift.name}</span >
        }
      },
      width: '10%'
    },
    {
      key: 'day',
      title: () => {
        return <div>Day</div>
      },
      dataIndex: 'day',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => {
        const formattedDate = moment(record.attendance_date).format('dddd')
        return formattedDate
      },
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

    {
      key: 'check_in',
      title: () => {
        return <div>Check In</div>
      },
      dataIndex: 'check_in',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (item, record, index) => (
        <span style={{ color: 'blue' }} >{record.is_updated ? record.updated_check_in : record.check_in}</span>
      ),
    },

    {
      key: 'check_out',
      title: () => {
        return <div>Check Out</div>
      },
      dataIndex: 'check_out',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (item, record, index) => (
        <span style={{ color: 'blue' }} >{record.is_updated ? record.updated_check_out : record.check_out}</span>
      ),
    },

    {
      key: 'working_hours',
      title: () => {
        return <div>Working Hours</div>;
      },
      dataIndex: 'working_hours',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <span style={{ color: 'blue' }}>{wtConvertHourValue(record.is_updated ? record.updated_working_hours : record.working_hours)}</span>
      ),
    },
    {
      key: 'late_coming',
      title: () => {
        return <div>Late Coming</div>;
      },
      dataIndex: 'late_coming',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <span style={{ color: 'red' }}>{record.is_updated ? wtRoundNumberToSpecifedDigits(record.updated_late_coming) + " min" : wtRoundNumberToSpecifedDigits(record.late_coming) ? wtRoundNumberToSpecifedDigits(record.late_coming) + " min" : ""}</span>
      ),
    },
    {
      key: 'early_going',
      title: () => {
        return <div>Early Going</div>;
      },
      dataIndex: 'easly_gonig',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <span style={{ color: 'red' }}>{record.is_updated ? wtRoundNumberToSpecifedDigits(record.updated_early_going) + " min" : wtRoundNumberToSpecifedDigits(record.early_going) ? wtRoundNumberToSpecifedDigits(record.early_going) + " min" : ""}</span>
      ),
    },
    {
      key: 'overtime_hours',
      title: () => {
        return <div>Overtime Hours</div>;
      },
      dataIndex: 'overtime_hours',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <span style={{ color: 'blue' }}>{wtConvertHourValue(record.overtime_hours ? record.overtime_hours : '-')}</span>
      ),
    },
    {
      key: 'updated_overtime_hours',
      title: () => {
        return <div>Approved Overtime</div>;
      },
      dataIndex: 'updated_overtime_hours',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <span style={{ color: 'green' }}>{wtConvertHourValue(record.is_overtime_approved ? record.updated_overtime_hours : '')}</span>
      ),
    },


    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('Edit Employee Attendances') && (

              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}


              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}

          </>
        )
      },
    },
  ]

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Attendance Report</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md={3}>
                  <WidgetDatePicker value={filterFromDate} setDate={setFilterFromDate} />
                </CCol>
                <CCol md={3}>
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


              {isAttendanceModelVisiable && (

                <EditModel
                  visible={isAttendanceModelVisiable}
                  onCancel={() => setIsAttendanceModelVisiable(false)}
                  EditId={editId}
                  employeeId={employee_id}
                  onClose={handleEditModel}
                />
              )}

            </CCardBody>
          </CCard>
        </CCol>
      </CRow>


    </>
  )
}
