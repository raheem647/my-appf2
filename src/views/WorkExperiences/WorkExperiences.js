import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CRow,
} from '@coreui/react'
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
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'

export default function WorkExperiences({employee_id}) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterEmployerName, setFilterEmployerName] = useState('')
  const [filterLastJobTitle, setFilterLastJobTitle] = useState('')
  const [filterEmploymentFrom, setFilterEmploymentFrom] = useState('')
  const [filterEmploymentTo, setFilterEmploymentTo] = useState('')
  const [filterStartSalary, setFilterStartSalary] = useState('')
  const [filterLastSalary, setFilterLastSalary] = useState('')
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
      'work_experiences',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        employer_name: filterEmployerName,
        last_job_title: filterLastJobTitle,
        employment_from: filterEmploymentFrom,
        employment_to: filterEmploymentTo,
        start_salary: filterStartSalary,
        last_salary: filterLastSalary,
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
      key: 'employer_name',
      title: () => {
        return (
          <div>
            Employer Name
            {filterEmployerName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployerName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'employer_name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('employer_name', filterEmployerName, setFilterEmployerName, getData),
    },
    {
      key: 'last_job_title',
      title: () => {
        return (
          <div>
            Last Job Title
            {filterLastJobTitle && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterLastJobTitle}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'last_job_title',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('last_job_title', filterLastJobTitle, setFilterLastJobTitle, getData),
    },

    {
      key: 'employment_from',
      title: () => {
        return (
          <div>
            Employment From
            {filterEmploymentFrom && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmploymentFrom}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'employment_from',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'employment_from',
        filterEmploymentFrom,
        setFilterEmploymentFrom,
        getData,
      ),
      render: (text) => {
        return <span style={{ color: '' }}>{wtGetDateMonthYearFormat(text)}</span>
      }
    },

    {
      key: 'employment_to',
      title: () => {
        return (
          <div>
            Employment To
            {filterEmploymentTo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmploymentTo}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'employment_to',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('employment_to', filterEmploymentTo, setFilterEmploymentTo, getData),
      render: (text) => {
        return <span style={{ color: '' }}>{wtGetDateMonthYearFormat(text)}</span>
      }
    },

    {
      key: 'start_salary',
      title: () => {
        return (
          <div>
            Start Salary
            {filterStartSalary && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterStartSalary}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'start_salary',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('start_salary', filterStartSalary, setFilterStartSalary, getData),
    },

    {
      key: 'last_salary',
      title: () => {
        return (
          <div>
            Last Salary
            {filterLastSalary && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterLastSalary}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'last_salary',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('last_salary', filterLastSalary, setFilterLastSalary, getData),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Work Experiences') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Work Experiences') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Work Experiences') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('work_experiences', record.id, getData)}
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
    getData()
  }, [])

  return (
    <>
      {isAdding ? (
        <Form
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
              <h4>Work Experiences</h4>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Work Experiences') && (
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
      )}
    </>
  )
}
