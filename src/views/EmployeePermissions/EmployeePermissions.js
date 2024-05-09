import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { Link } from 'react-router-dom'

export default function EmployeePermissions({ employee_id = '' }) {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('employee_permissions', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [Employees, setEmployees] = useState([])
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [Users, setUsers] = useState([])
  const [filterUserId, setFilterUserId] = useState(0)
  const [filterUserName, setFilterUserName] = useState('')
  const [EmployeePermissionTypes, setEmployeePermissionTypes] = useState([])
  const [filterEmployeePermissionTypeId, setFilterEmployeePermissionTypeId] = useState(0)
  const [filterEmployeePermissionTypeName, setFilterEmployeePermissionTypeName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'user_id') {
      setFilterUserId(val.value)
      setFilterUserName(val.label)
    }
    if (key === 'permission_type') {
      setFilterEmployeePermissionTypeId(val.value)
      setFilterEmployeePermissionTypeName(val.label)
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
      'employee_permissions',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        employee_id: employee_id ? employee_id : filterEmployeeId,
        user_id: filterUserId,
        employee_permission_type_id: filterEmployeePermissionTypeId,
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
      dataIndex: 'full_name',
      render: (text, record) => (
        <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_permission`}>
          {record.employee.full_name}
        </Link>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('employee_id', Employees, changeValues, 'Select Employee', getData),
    },

    {
      key: 'user_id',
      title: () => {
        return (
          <div>
            User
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
      render: (record) => record.user.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('user_id', Users, changeValues, 'Select User', getData),
    },

    {
      key: 'permission_type',
      title: () => {
        return (
          <div>
            Employee Permission Type
            {filterEmployeePermissionTypeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>"{filterEmployeePermissionTypeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.permission_type_name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'permission_type',
        EmployeePermissionTypes,
        changeValues,
        'Select Permission Type',
        getData,
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Employee Permissions') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ view: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Employee Permissions') && (
              <CButton
                color="primary"
                shape="rounded-pill"
                className="text-white btn-sm"
                onClick={() =>
                  Base.setHashAction({ edit: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Employee Permissions') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_permissions', record.id, getData)}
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
    Base.dropdownData(
      'employees,users,employee_permission_types',
      {},
      [setEmployees, setUsers, setEmployeePermissionTypes],
      1,
    )
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {/* <EmployeePermissionTabs tab_id={2} /> */}
      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          users={Users}
          reloadUsers={() => Base.dropdownData('users', {}, [setUsers], 1)}
          employees={Employees}
          reloadEmployees={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
          employee_permission_types={EmployeePermissionTypes}
          reloadEmployeePermissionTypes={() =>
            Base.dropdownData('employee_permission_types', {}, [setEmployeePermissionTypes], 1)
          }
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          users={Users}
          reloadUsers={() => Base.dropdownData('users', {}, [setUsers], 1)}
          employees={Employees}
          reloadEmployees={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
          employee_permission_types={EmployeePermissionTypes}
          reloadEmployeePermissionTypes={() =>
            Base.dropdownData('employee_permission_types', {}, [setEmployeePermissionTypes], 1)
          }
        />
      )}
      {viewId > 0 && <Form onClose={() => onClose()} editId={viewId} viewOnly={viewId} />}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard>
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Employee Permissions</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Employee Permissions') && (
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
      )}
    </>
  )
}
