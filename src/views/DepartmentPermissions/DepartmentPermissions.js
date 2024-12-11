import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CFormInput,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps, getCheckboxFilterProps } from 'src/widgets/Filters/ColumnSearch'
import { DepartmentPermissionModel, DEPARTMENT_TYPE_DROPDOWN_OPTIONS, DEPARTMENT_TYPE_VIEW_IR, DEPARTMENT_TYPE_ADD_IR, DEPARTMENT_TYPE_APPROVE_IR, DEPARTMENT_TYPE_NAME } from 'src/models/department-permission'

export default function BranchPermissions() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('branch_permissions', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [companies, setCompanies] = useState([])
  const [departments, setdepartments] = useState([])

  const [filterCompanyId, setFilterCompanyId] = useState('')
  const [filterCompanyName, setFilterCompanyName] = useState('')
  const [users, setUsers] = useState([])
  const [filterUserId, setFilterUserId] = useState(0)
  const [filterUserName, setFilterUserName] = useState('')
  const [branches, setBranches] = useState([])
  const [FilterDepartmentId, setFilterDepartmentId] = useState(0)
  const [FilterDepartmentName, setFilterDepartmentName] = useState('')
  const [FilterType, setFilterType] = useState('')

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
    if (key === 'company_id') {
      setFilterCompanyId(val.value)
      setFilterCompanyName(val.label)
      Base.dropdownData('users', { company_id: val.value }, [setUsers], 1)
      Base.dropdownData('branches', { company_id: val.value }, [setBranches], 1)
    }
    if (key === 'user_id') {
      setFilterUserId(val.value)
      setFilterUserName(val.label)
    }
    if (key === 'department_id') {
      setFilterDepartmentId(val.value)
      setFilterDepartmentName(val.label)
    }
    if (key === 'type') {
      setFilterType(val)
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
      'department_permissions',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        company_id: filterCompanyId,
        user_id: filterUserId,
        department_id:FilterDepartmentId,
        type:FilterType,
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
      key: 'company_id',
      title: () => {
        return (
          <div>
            Company Name
            {filterCompanyName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCompanyName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.company.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('company_id', companies, changeValues, 'Select Company', getData),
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
      ...getDropdownSearchProps('user_id', users, changeValues, 'Select User', getData),
    },

    {
      key: 'department_id',
      title: () => {
        return (
          <div>
            Department
            {FilterDepartmentName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterDepartmentName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.department.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('department_id', departments, changeValues, 'Select Department', getData),
    },

    {
      key: 'type',
      title: () => {
        return (
          <div>
            Type
            {FilterType.length > 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "{FilterType.map((item) =>DEPARTMENT_TYPE_NAME[item] + ',')}"
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
    
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render:(title,record)=>(DEPARTMENT_TYPE_NAME[record.type]),
      ...getCheckboxFilterProps(
        'type',
        DEPARTMENT_TYPE_DROPDOWN_OPTIONS,
        FilterType,
        changeValues,
        getData,
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Department Permissions') && (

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
            {Base.hasRights('Edit Department Permissions') && (

            <CButton
              className="text-white btn-sm"
              color="primary"
              shape="rounded-pill"
              onClick={() =>
                Base.setHashAction({ edit: record.id }, (value) =>
                  setParams((prev) => ({ ...prev, ...value })),
                )
              }
            >
              <CIcon icon={cilPencil} />
            </CButton>
            )}
            {Base.hasRights('Delete Department Permissions') && (

            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="danger"
              onClick={() => Base.deleteData('department_permissions', record.id, getData)}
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
    Base.dropdownData('companies', {}, [setCompanies], 1)
    Base.dropdownData('users', {}, [setUsers], 1)
    Base.dropdownData('departments', {}, [setdepartments], 1)

    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}

      {editId > 0 && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}
      {viewId > 0 && <Form onClose={() => onClose()} editId={viewId} viewOnly={viewId} />}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard>
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Department Permissions</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                  {Base.hasRights('Add Department Permissions') && (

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
