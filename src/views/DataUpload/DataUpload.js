import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useParams } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import Form from './Form'


export default function DataUplad() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('dataupload', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterEmployeeId, setFilterEmployeeId] = useState('')
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [filterEmployeeDesignationId, setFilterEmployeeDesignationId] = useState('')
  const [filterEmployeeDepartmentId, setFilterEmployeeDepartmentId] = useState('')
  const [filterEmployeeDesignationName, setFilterEmployeeDesignationName] = useState('')
  const [filterEmployeeDepartmentName, setFilterEmployeeDepartmentName] = useState('')
  const [filterAttendanceAllowance, setFilterAttendanceAllowance] = useState('')
  const [filterIncentives, setFilterIncentives] = useState('')
  const [filterExtraIncentives, setFilterExtraIncentives] = useState('')
  const [filterArrearsAmount, setFilterArrearsAmount] = useState('')

  const [filterFromDate, setFilterFromDate] = useState('')
  const [filterToDate, setFilterToDate] = useState('')
  const [filterHoliday, setFilterHoliday] = useState('')
  // const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const [employees, setEmployees] = useState([])
  const [departments , setDepartment] = useState([])
  const [designations , setDesignation] = useState([])
  

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }


  //handling pagination and sorting
  const onTableChange = (pagination, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }
  const changeValues = (key, val) => {
    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'department_id') {
      setFilterEmployeeDepartmentId(val.value)
      setFilterEmployeeDepartmentName(val.label)
    }
    if (key === 'designation_id') {
      setFilterEmployeeDesignationId(val.value)
      setFilterEmployeeDesignationName(val.label)
    }
  }
  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_attendance_upload',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        
        from_date: filterFromDate,
        to_date: filterToDate,
        holiday: filterHoliday,
        employee_id: filterEmployeeId,
        employee_name: filterEmployeeId,
        department_id: filterEmployeeDepartmentId,
        designation_id: filterEmployeeDesignationId,
        attendance_allowance: filterAttendanceAllowance,
        incentives: filterIncentives,
        extra_incentives: filterExtraIncentives,
        arrears_amount: filterArrearsAmount,
        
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
    // {
    //   key: 'id',
    //   title: () => {
    //     return (
    //       <div>
    //         ID
    //         {filterEmployeeId && (
    //           <>
    //             <br></br>
    //             <span style={{ color: 'blue' }}>
    //               Filtering:<span style={{ color: 'green' }}>"{filterEmployeeId}"</span>
    //             </span>
    //           </>
    //         )}
    //       </div>
    //     )
    //   },
    //   dataIndex: 'id',
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    //   width: '5%',
    //   ...getColumnSearchProps('id', filterEmployeeId, setFilterEmployeeId, getData),
    // },
    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee ID
            {filterEmployeeId && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeId}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'employee_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      width: '15%',
      ...getColumnSearchProps('employee_id', filterEmployeeId, setFilterEmployeeId, getData),
    },
    {
      key: 'employee_name',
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
        // <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_attendance`}>
        <span>
          {record.employee.first_name} {record.employee.last_name}
          </span>
        // </Link>
      ),
      width: '15%',
      ...getDropdownSearchProps('employee_id', employees, changeValues, 'Select Employee', getData),
    },
    {
      key: 'department',
      title: () => {
        return (
          <div>
            Department
            {filterEmployeeDepartmentName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeDepartmentName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.employee.department.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('department_id', departments, changeValues, 'Select Department', getData),
    },
    {
      key: 'designation',
      title: () => {
        return (
          <div>
            Designation
            {filterEmployeeDesignationName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeDesignationName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.employee.designation.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('designation_id', designations, changeValues, 'Select Designation', getData),
    },
    {
      key: 'from_date',
      title: () => {
        return (
          <div>
            From Date
            {filterFromDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterFromDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'from_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('from_date', filterFromDate, setFilterFromDate, getData),
      render: (text) => {
        return <span style={{ color: '' }}>{wtGetDateMonthYearFormat(text)}</span>
      },
    },

    {
      key: 'to_date',
      title: () => {
        return (
          <div>
            To Date
            {filterToDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterToDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'to_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('to_date', filterToDate, setFilterToDate, getData),
      render: (text) => {
        return <span style={{ color: '' }}>{wtGetDateMonthYearFormat(text)}</span>
      },
    },

    
    {
      key: 'attendance_allowance',
      title: () => {
        return (
          <div>
            Attendance Allowance
            {filterAttendanceAllowance && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterAttendanceAllowance}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'attendance_allowance',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('attendance_allowance', filterAttendanceAllowance, setFilterAttendanceAllowance, getData),
    },

    {
      key: 'incentives',
      title: () => {
        return (
          <div>
            Incentives
            {filterIncentives && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIncentives}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'incentives',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('incentives', filterIncentives, setFilterIncentives, getData),
    },

    {
      key: 'extra_incentives',
      title: () => {
        return (
          <div>
            Extra Incentives
            {filterExtraIncentives && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterExtraIncentives}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'extra_incentives',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('extra_incentives', filterExtraIncentives, setFilterExtraIncentives, getData),
    },

    {
      key: 'arrears_amount',
      title: () => {
        return (
          <div>
            Arrears Amount
            {filterArrearsAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterArrearsAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'arrears_amount',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('arrears_amount', filterArrearsAmount, setFilterArrearsAmount, getData),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {/* {Base.hasRights('Delete Employee Shift') && ( */}
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_attendance_upload', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            {/* )} */}
          </>
        )
      },
    },
  ]
  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData('employees,departments,designations', {}, [ setEmployees, setDepartment, setDesignation], 1)
    getData()
  }, [])

  const { isAdding, editId, viewId } = params

  return (
    <>
      {isAdding && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}

      {editId > 0 && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}
      {viewId > 0 && <Form onClose={() => onClose()} editId={viewId} viewOnly={viewId} />}

      {!isAdding && editId === 0 && viewId === 0 && (
        <>
          <CRow>
            <CCol md="12">
              <CCard className="card-dark">
                <CCardBody>
                  <h4>Data Upload</h4>
                  <CRow>
                  <CCol md={12}>
                    {/* {Base.hasRights('Add Internships') && ( */}
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() =>
                          Base.setHashAction({ add: 1 }, (value) =>
                            setParams((prev) => ({ ...prev, ...value })),
                          )
                        }
                      >
                        Upload
                      </CButton>
                    {/* )} */}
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
