import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useLocation } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import { getDropdownSearchProps } from './../../widgets/Filters/ColumnSearch'

export default function EmployeeEducationDetails({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterSchoolUniversity, setFilterSchoolUniversity] = useState('')
  const [EmployeeDegrees, setEmployeeDegrees] = useState([])
  const [filterEmployeeDegreeId, setFilterEmployeeDegreeId] = useState(0)
  const [filterEmployeeDegreeName, setFilterEmployeeDegreeName] = useState('')
  const [filterMajorSpecialization, setFilterMajorSpecialization] = useState('')
  const [filterCompletionYear, setFilterCompletionYear] = useState('')
  const [filterGradeCgpa, setFilterGradeCgpa] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [isMore, setIsMore] = useState(false)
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
    if (key === 'employee_degree_id') {
      setFilterEmployeeDegreeId(val.value)
      setFilterEmployeeDegreeName(val.label)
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
      'employee_education_details',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        school_university: filterSchoolUniversity,
        employee_degree_id: filterEmployeeDegreeId,
        major_specialization: filterMajorSpecialization,
        completion_year: filterCompletionYear,
        grade_cgpa: filterGradeCgpa,
        employee_id: employee_id,
      },
      'get',
      (response) => {
        // console.log(response)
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
      key: 'school_university',
      title: () => {
        return (
          <div>
            School/University
            {filterSchoolUniversity && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterSchoolUniversity}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'school_university',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'school_university',
        filterSchoolUniversity,
        setFilterSchoolUniversity,
        getData,
      ),
    },

    {
      key: 'employee_degree_id',
      title: () => {
        return (
          <div>
            Degree
            {filterEmployeeDegreeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeDegreeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.employee_degree.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'employee_degree_id',
        EmployeeDegrees,
        changeValues,
        'Select Degrees',
        getData,
      ),
    },

    {
      key: 'major_specialization',
      title: () => {
        return (
          <div>
            Major Specialization
            {filterMajorSpecialization && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterMajorSpecialization}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'major_specialization',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'major_specialization',
        filterMajorSpecialization,
        setFilterMajorSpecialization,
        getData,
      ),
    },

    {
      key: 'completion_year',
      title: 'Completion Year',
      title: () => {
        return (
          <div>
            Completion Year
            {filterCompletionYear && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCompletionYear}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'completion_year',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'completion_year',
        filterCompletionYear,
        setFilterCompletionYear,
        getData,
      ),
    },

    {
      key: 'grade_cgpa',
      title: () => {
        return (
          <div>
            Grade/Cgpa
            {filterGradeCgpa && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterGradeCgpa}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'grade_cgpa',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('grade_cgpa', filterGradeCgpa, setFilterGradeCgpa, getData),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Employee Education Details') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Employee Education Details') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Employee Education Details') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_education_details', record.id, getData)}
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
    Base.dropdownData('employee_degrees', {}, [setEmployeeDegrees], 1)
    getData()
  }, [])

  return (
    <>
      {isAdding ? (
        <Form
          employee_degrees={EmployeeDegrees}
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          employee_id={employee_id}
        />
      ) : (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardBody>
                <h4>Employee Education Details</h4>
                <CRow>
                  {/* <CCol md={3}>
                    <CFormInput
                      placeholder="Search School University"
                      value={filterSchoolUniversity}
                      onChange={(ev) => setFilterSchoolUniversity(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={2}>
                    <CFormInput
                      placeholder="Search Degree"
                      value={filterDegree}
                      onChange={(ev) => setFilterDegree(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={3}>
                    <CFormInput
                      placeholder="Search Major Specialization"
                      value={filterMajorSpecialization}
                      onChange={(ev) => setFilterMajorSpecialization(ev.target.value)}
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
                    {Base.hasRights('Add Employee Education Details') && (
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
                          placeholder="Search Completion year"
                          value={filterCompletionYear}
                          onChange={(ev) => setFilterCompletionYear(ev.target.value)}
                        />
                      </CCol>
                      <CCol md={2}>
                        <CFormInput
                          placeholder="Search Grade Cgpa"
                          value={filterGradeCgpa}
                          onChange={(ev) => setFilterGradeCgpa(ev.target.value)}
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
