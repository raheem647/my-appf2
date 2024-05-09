import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useLocation } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilList, cilPencil, cilPlus, cilTrash, cilX } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import UpdateLeaveType from './UpdateLeaveType'
import { ApprovalStatusOptions } from 'src/helpers/commons/dropdownOptions'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import EditEnableOption from './EditEnableOption'

export default function EmployeeLeaves({ employee_id }) {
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
  const [Users, setUsers] = useState([])
  const [filterUserId, setFilterUserId] = useState(0)
  const [filterUserName, setFilterUserName] = useState('')
  const [filterApprovalStatus, setApprovalStatus] = useState(0)
  const [isModalVisible, setIsModalVisible] = useState(false)
  const [filterCounterApproved, setCounterApproved] = useState(0)
  const [showEnableModal, setShowEnableModal] = useState(false)
  const openModal = () => {
    setIsModalVisible(!isModalVisible)
  }


  const changeValues = (key, val) => {
    if (key === 'leave_type_id') {
      setFilterLeaveTypeId(val.value)
      setFilterLeaveTypeName(val.label)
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

  const onClose = () => {
    setIsAdding(false)
    setShowEnableModal(false)
    setViewOnly(false)
    setEditId(0)
    getData()
  }

  const onEdit = (editId) => {
    setEditId(editId)
    setIsAdding(true)
  }

  const onView = (editId) => {
    setEditId(editId)
    setIsAdding(true)
    setViewOnly(true)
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
        employee_id: employee_id,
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
        return <span>{wtGetDateMonthYearFormat(text)}</span>
      },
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
        return <span>{wtGetDateMonthYearFormat(text)}</span>
      },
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
                  Filtering:<span style={{ color: 'green' }}>{filterEndDate}</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_days',
      sortDirections: ['ascend', 'descend'],

      render: (text, record) => {
        const startDate = new Date(record.start_date)
        const endDate = new Date(record.end_date)
        const totalDays = Math.floor((endDate - startDate) / (1000 * 60 * 60 * 24)) + 1
        return <span>{totalDays} Days</span>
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
      key: 'created_by',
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

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Employee Leaves') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Employee Leaves') && record.approval_status === 0 && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Employee Leaves') && record.approval_status === 0 && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_leaves', record.id, getData)}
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
    Base.dropdownData('leave_types,users', {}, [setLeaveTypes, setUsers], 1)
    getData('', '', { order: 'descend', columnKey: 'id' })
  }, [])
  // if (isLoading) {
  //   return Loading
  // }
  return (
    <>
      {showEnableModal && (
        <EditEnableOption
          visible={showEnableModal}
          onClose={(values) => onClose(values)}
          editId={editId}
        />
      )}
      {isAdding ? (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          employee_id={employee_id}
        />
      ) : (
        <>
          <CRow>
            <CCol md="12">
              <CCard className="card-dark">
                <CCardBody>
                  <h4>
                    Employee Leave Status
                    {Base.hasRights('Assign Employee Leaves') && (
                      <CButton
                        className="text-white btn-sm"
                        color="success"
                        shape="rounded-pill"
                        style={{ float: 'right' }}
                        onClick={openModal}
                      >
                        <CIcon icon={cilPlus} />
                      </CButton>
                    )}
                  </h4>

                  {isModalVisible && (
                    <UpdateLeaveType
                      onClose={openModal}
                      visible={isModalVisible}
                      employee_id={employee_id}
                      getData={getData}
                    />
                  )}

                  <div className="table-responsive">
                    <table className="table">
                      <thead>
                        <tr>
                          <th>Leave Type</th>
                          <th>Total Leaves</th>
                          <th>Leaves Consumed</th>
                          <th>Remaining</th>
                          <th>Enabled</th>
                          <th>Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {leaveStatus.length > 0 ? (
                          <>
                            {leaveStatus.map((item, index) => (
                              <tr key={item}>
                                <td>{item.leave_type.name}</td>
                                <td style={{ color: 'blue' }}>{item.assigned_leaves}</td>
                                <td style={{ color: 'red' }}>{item.leaves_consumed}</td>
                                <td style={{ color: 'green' }}>
                                  {item.assigned_leaves - item.leaves_consumed}
                                </td>
                                <td
                                  style={{
                                    color:
                                      item.is_enabled === 1
                                        ? 'green'
                                        : item.is_enabled === 2
                                          ? 'red'
                                          : '',
                                  }}
                                >
                                  {item.is_enabled === 1
                                    ? 'Enabled'
                                    : item.is_enabled === 2
                                      ? 'Disabled'
                                      : ''}
                                </td>
                                <td>
                                  {Base.hasRights("Update Assigned Leaves") && (
                                    <CButton
                                      className="text-white btn-sm"
                                      color="primary"
                                      shape="rounded-pill"
                                      onClick={() => { setShowEnableModal(true); setEditId(item.id); }}
                                    >
                                      <CIcon icon={cilPencil} />
                                    </CButton>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </>
                        ) : (
                          <>
                            <tr>
                              <td colSpan={4} style={{ textAlign: 'center' }}>
                                <span style={{ color: 'red' }}>No Record Found</span>
                              </td>
                            </tr>
                          </>
                        )}
                      </tbody>
                    </table>
                  </div>
                </CCardBody>
              </CCard>
            </CCol>
          </CRow>
          <br />
          <CRow>
            <CCol md="12">
              <CCard className="card-dark">
                <CCardBody>
                  <h4>Employee Leave Details</h4>
                  <CRow>
                    <CCol md={12}>
                      {Base.hasRights('Add Employee Leaves') && (
                        <CButton
                          color="success"
                          className="text-white"
                          style={{ float: 'right' }}
                          onClick={() => setIsAdding(true)}
                        >
                          Add New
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
      )}
    </>
  )
}
