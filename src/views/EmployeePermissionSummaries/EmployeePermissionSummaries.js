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
import { Spin, Table } from 'antd'

export default function EmployeePermissionSummaries({ employee_id = '' }) {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('employee_permissions', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [Branches, setBranches] = useState([])
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [Employees, setEmployees] = useState([])
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [Users, setUsers] = useState([])
  const [filterUserId, setFilterUserId] = useState(0)
  const [filterUserName, setFilterUserName] = useState('')
  const [EmployeePermissionTypes, setEmployeePermissionTypes] = useState([])
  const [filterEmployeePermissionTypeId, setFilterEmployeePermissionTypeId] = useState(0)
  const [filterEmployeePermissionTypeName, setFilterEmployeePermissionTypeName] = useState('')
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const changeValues = (key, val) => {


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
      'employee_permission_summaries',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        branch_id: filterBranchId,
        employee_id: employee_id ? employee_id : filterEmployeeId,
        user_id: filterUserId,
        employee_permission_type_id: filterEmployeePermissionTypeId,
      },
      'get',
      (response) => {
        setData(response.data)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const handleSelectAll = (event) => {
    if (event.checked) {
      data.map((item) => console.log(item.permission_type))
    }
    else {
      setSelectedItem([])
    }
  }

  // data Table columns
  const columns = [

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
      render: (record) => (record.users.toString(",")),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('user_id', Users, changeValues, 'Select User', getData),
    },

  ]

  useEffect(() => {
    Base.dropdownData(
      'branches,employees,users,employee_permission_types',
      {},
      [setBranches, setEmployees, setUsers, setEmployeePermissionTypes],
      1,
    )
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const onSelectChange = (newSelectedRowKeys, selectedRows) => {
    setSelectedRowKeys(newSelectedRowKeys);
    setSelectedRows(selectedRows)
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };


  const { isAdding, editId, viewId } = params
  return (
    <>
      {/* <EmployeePermissionTabs tab_id={2} /> */}
      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          branches={Branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          users={Users}
          reloadUsers={() => Base.dropdownData('users', {}, [setUsers], 1)}
          employees={Employees}
          reloadEmployees={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
          employee_permission_types={EmployeePermissionTypes}
          reloadEmployeePermissionTypes={() =>
            Base.dropdownData('employee_permission_types', {}, [setEmployeePermissionTypes], 1)
          }
          employee_id={employee_id}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          branches={Branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          users={Users}
          reloadUsers={() => Base.dropdownData('users', {}, [setUsers], 1)}
          employees={Employees}
          reloadEmployees={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
          employee_permission_types={EmployeePermissionTypes}
          reloadEmployeePermissionTypes={() =>
            Base.dropdownData('employee_permission_types', {}, [setEmployeePermissionTypes], 1)
          }
          employee_id={employee_id}
        />
      )}
      {viewId > 0 && <Form onClose={() => onClose()} editId={viewId} viewOnly={viewId} employee_id={employee_id} />}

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
                    {Base.hasRights('Add Employee Permission Summary') && (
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
                    {Base.hasRights('Delete Employee Permission Summary') && (
                      <CButton
                        color="danger"
                        className="text-white"
                        style={{ float: 'right', marginRight: '1%' }}
                        onClick={() => Base.deleteData('employee_permission_summaries', 1, getData, { employee_id: employee_id, is_bulk: true, selectedPermissions: JSON.stringify(selectedRows) })}
                      >
                        Delete
                      </CButton>
                    )}
                  </CCol>
                </CRow>
                <br />
                <Table rowKey={"id"} dataSource={data} columns={columns}
                  loading={{ indicator: <div><Spin /></div>, spinning: isLoading }}
                  size='small'
                  pagination={false}
                  rowSelection={rowSelection}
                />
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      )}
    </>
  )
}
