import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useLocation } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import BaseListing from 'src/BaseListings'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

export default function EmployedRelatives({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [departments, setDepartments] = useState([])
  const [filterDepartmentId, setFilterDepartmentId] = useState(0)
  const [filterDepartmentName, setFilterDepartmentName] = useState('')
  const [designations, setDesignations] = useState([])
  const [filterDesignationId, setFilterDesignationId] = useState(0)
  const [filterDesignationName, setFilterDesignationName] = useState('')
  const [filterName, setFilterName] = useState('')
  const [filterRelationship, setFilterRelationship] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewOnly, setViewOnly] = useState(false)
  const { state } = useLocation()

  const onClose = () => {
    setIsAdding(false)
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

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
      getDepartments(val.value)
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

  const getDepartments = (branch_id) => {
    if (branch_id != 0) {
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
      'employed_relatives',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        branch_id: filterBranchId,
        department_id: filterDepartmentId,
        designation_id: filterDesignationId,
        name: filterName,
        relationship: filterRelationship,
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
      key: 'name',
      title: () => {
        return (
          <div>
            Name
            {filterName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', filterName, setFilterName, getData),
    },

    {
      key: 'relationship',
      title: () => {
        return (
          <div>
            Relationship
            {filterRelationship && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterRelationship}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'relationship',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('relationship', filterRelationship, setFilterRelationship, getData),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Employee Relatives') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Employee Relatives') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Employee Relatives') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employed_relatives', record.id, getData)}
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
    Base.dropdownData('branches,designations', {}, [setBranches, setDesignations], 1)
    getData()
  }, [])

  return (
    <>
      {isAdding ? (
        <Form
          onClose={() => onClose()}
          editId={editId}
          branches={branches}
          departments={departments}
          designations={designations}
          viewOnly={viewOnly}
          employee_id={employee_id}
        />
      ) : (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardBody>
                <h4>Employed Relative Details</h4>
                <CRow>
                  {/* <CCol md={3}>
                    <WidgetBranchSelector
                      branches={branches}
                      displayValue={filterBranchName}
                      value={filterBranchId}
                      placeholder="Select Branch"
                      onChange={(values) => changeValues('branch_id', values)}
                      reloadDropdownData={() => Base.dropdownData('branches', {}, [setBranches], 1)}
                    />
                  </CCol>
                  <CCol md={3}>
                    <WidgetDepartmentSelector
                      departments={departments}
                      displayValue={filterDepartmentName}
                      value={filterDepartmentId}
                      placeholder="Select Department"
                      onChange={(values) => changeValues('department_id', values)}
                      reloadDropdownData={() => getDepartments(filterBranchId)}
                    />
                  </CCol>
                  <CCol md={3}>
                    <WidgetDesignationSelector
                      designations={designations}
                      displayValue={filterDesignationName}
                      value={filterDesignationId}
                      placeholder="Select Designation"
                      onChange={(values) => changeValues('designation_id', values)}
                      reloadDropdownData={() => Base.dropdownData('designations', {}, [setDesignations], 1)}
                    />
                  </CCol> */}

                  <CCol md={12}>
                    {/* <CButton
                      color="warning"
                      className="text-white"
                      onClick={() => setIsMore(!isMore)}
                    >
                      More
                    </CButton>
                    <CButton color="primary" onClick={() => getData()} style={{ marginLeft: '1%' }}>
                      Search
                    </CButton> */}
                    {Base.hasRights('Add Employee Relatives') && (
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
                {/* {isMore && (
                  <>
                    <br />
                    <CRow>
                      <CCol md={2}>
                        <CFormInput
                          placeholder="Search Name"
                          value={filterName}
                          onChange={(ev) => setFilterName(ev.target.value)}
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          placeholder="Search Relationship"
                          value={filterRelationship}
                          onChange={(ev) => setFilterRelationship(ev.target.value)}
                        />
                      </CCol>
                    </CRow>
                  </>
                )} */}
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
