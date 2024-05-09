import { CButton, CCard, CCardBody, CCol, CRow, CCardHeader, CCardTitle } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useLocation } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilList, cilPencil, cilPlus, cilTrash, cilX } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import { getDropdownSearchProps } from './../../widgets/Filters/ColumnSearch'
import { Link } from 'react-router-dom'
import { ApprovalStatusOptions } from 'src/helpers/commons/dropdownOptions'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'

export default function EmployeeLeaveSummaries() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [leaveStatus, setLeaveStatus] = useState([])
  const [filterStartDate, setFilterStartDate] = useState('')
  const [filterEndDate, setFilterEndDate] = useState('')
  const [filterPaidType, setFilterPaidType] = useState('')
  const [LeaveTypes, setLeaveTypes] = useState([])
  const [filterLeaveTypeId, setFilterLeaveTypeId] = useState(0)
  const [filterLeaveTypeName, setFilterLeaveTypeName] = useState('')
  const [filterDayType, setFilterDayType] = useState('')
  const [filterRemarks, setFilterRemarks] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewOnly, setViewOnly] = useState(false)
  const { state } = useLocation()
  const [employees, setEmployees] = useState([])
  const [designations, setDesignations] = useState([])
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [filterDesignationName, setFilterDesignationName] = useState('')
  const [filterDesignationId, setFilterDesignationId] = useState(0)
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [filterID, setFilterID] = useState('')
  const [Users, setUsers] = useState([])
  const [filterUserId, setFilterUserId] = useState(0)
  const [filterUserName, setFilterUserName] = useState('')
  const [filterApprovalStatus, setApprovalStatus] = useState(0)
  const [filterCounterApproved, setCounterApproved] = useState(0)

  const [isModalVisible, setIsModalVisible] = useState(false)
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  const changeValues = (key, val) => {
    if (key === 'leave_type_id') {
      setFilterLeaveTypeId(val.value)
      setFilterLeaveTypeName(val.label)
    }
    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'designation_id') {
      setFilterDesignationId(val.value)
      setFilterDesignationName(val.label)
    }
    if (key === 'approval_status') {
      setApprovalStatus(val.value)
    }
    if (key === 'counter_approved') {
      setCounterApproved(val.value)
    }
    if (key === 'created_by') {
      setFilterUserId(val.value)
      setFilterUserName(val.label)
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
      'employee_leaves',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        start_date: filterStartDate,
        end_date: filterEndDate,
        paid_type: filterPaidType,
        leave_type_id: filterLeaveTypeId,
        day_type: filterDayType,
        remarks: filterRemarks,
        employee_id: filterEmployeeId,
        designation_id: filterDesignationId,
        id: filterID,
        created_by: filterUserId,
        approval_status: filterApprovalStatus,
        counter_approved: filterCounterApproved,
      },
      'get',
      (response) => {
        setData(response.data.employee_leave.data)
        setLeaveStatus(
          response.data.employee_leave_status ? response.data.employee_leave_status : {},
        )
        setTotalRecords(response.data.employee_leave.total)
        setDisplayFromCount(response.data.employee_leave.from)
        setDisplayToCount(response.data.employee_leave.to)
        setApprovalStatus(response.data.approval_status)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const approve = (id, action, level) => {
    wtApiCall(
      'approve_leave/' + id,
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

  // data Table columns
  const columns = [
    {
      key: 'employee_id',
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
        <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_leave`}>
          {record.employee_id}
        </Link>
      ),
      width: '5%',
      ...getColumnSearchProps('employee_id', filterID, setFilterID, getData),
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
        <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_leave`}>
          {record.employee.name}
        </Link>
      ),
      width: '13%',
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.employee.designation.name,
      width: '13%',
      ...getDropdownSearchProps(
        'designation_id',
        designations,
        changeValues,
        'Select Designations',
        getData,
      ),
    },
    {
      key: 'start_date',
      title: () => {
        return (
          <div>
            Start Date
            {filterStartDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterStartDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'start_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('start_date', filterStartDate, setFilterStartDate, getData),
      render: (text) => {
        return <span >{wtGetDateMonthYearFormat(text)}</span>
      },
      width:'8%',

    },

    {
      key: 'end_date',
      title: () => {
        return (
          <div>
            End Date
            {filterEndDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEndDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'end_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('end_date', filterEndDate, setFilterEndDate, getData),
      render: (text) => {
        return <span >{wtGetDateMonthYearFormat(text)}</span>
      },
      width:'8%',
    },
    {
      key: 'total_days',
      title: () => {
        return (
          <div>
            Total Days
            {filterEndDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}></span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_days',
      render: (text, record) => {
        const startDate = new Date(record.start_date);
        const endDate = new Date(record.end_date);
        const totalDays = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1; 
        return <span>{totalDays} Days</span>;
      },
      width: '8%',
    },

    {
      key: 'paid_type',
      title: () => {
        return (
          <div>
            Paid Type
            {filterPaidType && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterPaidType}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'paid_type',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, item) => {
        return <span style={{ color: item.paid_type === 'Paid' ? 'green' : 'red' }}>{text}</span>
      },
      ...getColumnSearchProps('paid_type', filterPaidType, setFilterPaidType, getData),
    },

    {
      key: 'leave_type_id',
      title: () => {
        return (
          <div>
            Leave Type
            {filterLeaveTypeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterLeaveTypeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.leave_type.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'leave_type_id',
        LeaveTypes,
        changeValues,
        'Select Leave Type',
        getData,
      ),
    },

    {
      key: 'day_type',
      title: () => {
        return (
          <div>
            Day Type
            {filterDayType && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDayType}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'day_type',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('day_type', filterDayType, setFilterDayType, getData),
    },

    {
      key: 'remarks',
      title: 'Remarks',
      dataIndex: 'remarks',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'created_by_id',
      title: () => {
        return (
          <div>
            Applied By
            {filterUserName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterUserName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.created_by.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('created_by', Users, changeValues, 'Select User', getData),
    },

    {
      key: 'approval_status',
      title: () => {
        return (
          <div>
            Approval Status
            {filterApprovalStatus && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "
                    {filterApprovalStatus === 1
                      ? 'Approved By'
                      : filterApprovalStatus === 2
                      ? 'Rejected By'
                      : filterApprovalStatus === 3
                      ? 'Pending'
                      : ''}
                    "
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      defaultSortOrder: 'ascend',
      ...getDropdownSearchProps(
        'approval_status',
        ApprovalStatusOptions,
        changeValues,
        'Select Status',
        getData,
      ),
      render: (record) => {
        return (
          <>
            {record.approval_status === 1 && (
              <span style={{ color: 'green' }}>Approved By {record.approved_by.name}</span>
            )}
            {record.approval_status === 2 && (
              <span style={{ color: 'red' }}>Rejected By {record.approved_by.name}</span>
            )}
            {record.approval_status === 0 && Base.hasRights('Approve Employee Leaves') && (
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
    },

    {
      key: 'counter_approved',
      title: () => {
        return (
          <div>
            Counter Approved
            {filterCounterApproved !== 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "
                    {filterCounterApproved === 1
                      ? 'Approved By'
                      : filterCounterApproved === 2
                      ? 'Rejected By'
                      : filterCounterApproved === 3
                      ? 'Pending'
                      : ''}
                    "
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'counter_approved',
        ApprovalStatusOptions,
        changeValues,
        'Select Status',
        getData,
      ),
      render: (record) => {
        return (
          <>
            {record.counter_approved === 1 && (
              <span style={{ color: 'green' }}>Approved By {record.counter_approved_by.name}</span>
            )}
            {record.counter_approved === 2 && (
              <span style={{ color: 'red' }}>Rejected By {record.counter_approved_by.name}</span>
            )}
            {record.counter_approved === 0 &&
              record.approval_status === 1 &&
              Base.hasRights('Counter Approve Employee Leaves') && (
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
  ]


  const handleEmployeeLeaveAction = (id, action, data = null) => {
    wtApiCall(
      'employee_leaves/' + id,
      {
        action: action,
        data: data
        
      },
      'PUT',
      (response) => {
        lzNotifySuccessMessage(response.data)
        getData()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }


  useEffect(() => {
    Base.dropdownData(
      'leave_types,employees,designations,users',
      {},
      [setLeaveTypes, setEmployees, setDesignations, setUsers],
      1,
    )
    getData('', '', { order: 'ascend', columnKey: 'approval_status' })
  }, [])


  // const onSelectChange = (newSelectedRowKeys) => {
  //   console.log('selectedRowKeys changed: ', newSelectedRowKeys);
  //   setSelectedRowKeys(newSelectedRowKeys);
  // };

  

  // const rowSelection = {
  //   selectedRowKeys,
  //   onChange: onSelectChange,
  //   getCheckboxProps: (record) => {
  //     if (record==null) {
  //       return { disabled: true };
  //     }
  //   }
  // };

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Leaves</CCardTitle>
            </CCardHeader>
            <CCardBody>
            {/* <CRow>
            <CCol md={12}>
                    {Base.hasRights("Approve Performance Evaluations") && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() => handleEmployeeLeaveAction(1, "approveSelected", selectedRowKeys)}
                      >
                        Approve Selected
                      </CButton>
                    )}


                  </CCol>
                </CRow> */}
              <br />
              <DataTable
                data={data}
                columns={columns}
                pageSize={pageSize}
                totalRecords={totalRecords}
                onTableChange={onTableChange}
                isLoading={isLoading}
                currentPage={currentPage}
                // rowSelection={rowSelection}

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
