import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import { Link, useNavigate } from 'react-router-dom'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilPlus, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

export default function EmployeeEnrollments() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterID, setFilterID] = useState('')
  const [departments, setDepartments] = useState([])
  const [filterDepartmentId, setFilterDepartmentId] = useState(0)
  const [filterDepartmentName, setFilterDepartmentName] = useState('')
  const [designations, setDesignations] = useState([])
  const [filterDesignationId, setFilterDesignationId] = useState(0)
  const [filterDesignationName, setFilterDesignationName] = useState('')
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [filterIsEnrolled, setFilterIsEnrolled] = useState('')
  const [EmployeeId, setEmployeeId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [isVisible, setIsVisible] = useState(false)
  const navigate = useNavigate()

  const closeModal = () => {
    setIsAdding(false)
    setIsVisible(false)
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
      getDepartmentDropdown(val.value)
    }

    if (key === 'department_id') {
      setFilterDepartmentId(val.value)
      setFilterDepartmentName(val.label)
    }
    if (key === 'designation_id') {
      setFilterDesignationId(val.value)
      setFilterDesignationName(val.label)
    }
  }

  const getDepartmentDropdown = (branch_id) => {
    if (branch_id) {
      wtApiCall(
        'dropdown',
        {
          dropdown_names: 'departments',
          branch_id: branch_id,
        },
        'get',
        (result) => {
          if (result !== null) {
            if (result.data.length > 0) {
              setDepartments(result.data[0]['departments']) // as I am calling only department dropdown I have mentioned it explicitly
            }
          }
        },
        (result) => {
          lzNotifyErrorMessageFromResult(result)
        },
      )
    }
  }

  const onEmployee = (EmployeeId) => {
    setEmployeeId(EmployeeId)
    setIsVisible(true)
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
      'employee_enrollments',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        employee_name: filterEmployeeName,
        branch_id: filterBranchId,
        department_id: filterDepartmentId,
        designation_id: filterDesignationId,
        is_attendance_machine: filterIsEnrolled,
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
      key: 'full_name',
      title: () => {
        return (
          <div>
            Full Name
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
      dataIndex: 'full_name',
      render: (text, record) => (
        <Link to={`/employee-profile`} state={{ id: record.id }}>
          {text}
        </Link>
      ),
      ...getColumnSearchProps('full_name', filterEmployeeName, setFilterEmployeeName, getData),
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
      key: 'department_id',
      title: () => {
        return (
          <div>
            Department
            {filterDepartmentName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDepartmentName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.department.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'department_id',
        departments,
        changeValues,
        'Select Department',
        getData,
      ),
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
      render: (record) => record.designation.name,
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
      key: 'is_attendance_machine',
      title: () => {
        return (
          <div>
            Is Enrolled
            {filterIsEnrolled && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIsEnrolled}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'is_attendance_machine',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'is_attendance_machine',
        filterIsEnrolled,
        setFilterIsEnrolled,
        getData,
      ),
      render: (value, color) => {
        if (value === 0) {
          color = 'red'
        } else if (value === 1) {
          color = 'green'
        }
        return <span style={{ color }}>{value === 0 ? 'No' : value === 1 ? 'Yes' : ''}</span>
      },
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        if (record.is_attendance_machine === 0) {
          return (
            <>
              {Base.hasRights('Add Employee Enrollments') && (
                <CButton
                  className="text-white btn-sm"
                  color="success"
                  shape="rounded-pill"
                  onClick={() => onEmployee(record.id)}
                >
                  <CIcon icon={cilPlus} />
                </CButton>
              )}
            </>
          )
        }
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData('branches,designations', {}, [setBranches, setDesignations], 1)
    getData()
  }, [])

  return (
    <>
      {isVisible && (
        <Form
          onClose={() => closeModal()}
          visible={isVisible}
          EmployeeId={EmployeeId}
          branches={branches}
          departments={departments}
          designations={designations}
        />
      )}
      <>
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Employee Enrollment Details</CCardTitle>
              </CCardHeader>
              <CCardBody>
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
    </>
  )
}
