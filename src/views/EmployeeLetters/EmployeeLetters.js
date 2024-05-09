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
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

export default function EmployeeLetters({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [Employees, setEmployees] = useState([])
  const [filterIssuedById, setFilterIssuedById] = useState(0)
  const [filterIssuedByName, setFilterIssuedByName] = useState('')
  const [filterIssueDate, setFilterIssueDate] = useState('')
  const [filterLetterType, setFilterLetterType] = useState('')
  const [filterReason, setFilterReason] = useState('')
  const [filterIsResponse, setFilterIsResponse] = useState('')
  const [filterDueDate, setFilterDueDate] = useState('')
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

  const changeValues = (key, val) => {
    if (key === 'issued_by') {
      setFilterIssuedById(val.value)
      setFilterIssuedByName(val.label)
    }
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_letters',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        issue_date: filterIssueDate,
        letter_type: filterLetterType,
        reason: filterReason,
        is_response: filterIsResponse,
        due_date: filterDueDate,
        issued_by_id: filterIssuedById,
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
      key: 'issue_date',
      title: () => {
        return (
          <div>
            Issue Date
            {filterIssueDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIssueDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'issue_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('issue_date', filterIssueDate, setFilterIssueDate, getData),
    },

    {
      key: 'letter_type',
      title: () => {
        return (
          <div>
            Letter Type
            {filterLetterType && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterLetterType}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'letter_type',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('letter_type', filterLetterType, setFilterLetterType, getData),
    },

    {
      key: 'reason',
      title: () => {
        return (
          <div>
            Reason
            {filterReason && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterReason}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'reason',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('reason', filterReason, setFilterReason, getData),
    },

    {
      key: 'issued_by_id',
      title: () => {
        return (
          <div>
            Issued By
            {filterIssuedByName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIssuedByName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.issued_by.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'issued_by_id',
        Employees,
        changeValues,
        'Select Employee',
        getData,
      ),
    },

    {
      key: 'is_response',
      title: () => {
        return (
          <div>
            Is Response Required
            {filterIsResponse && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIsResponse}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'is_response',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('is_response', filterIsResponse, setFilterIsResponse, getData),
      render: (value, color) => {
        if (value === 2) {
          color = 'red'
        } else if (value === 1) {
          color = 'green'
        }
        return <span style={{ color }}>{value === 2 ? 'No' : value === 1 ? 'Yes' : ''}</span>
      },
    },

    {
      key: 'due_date',
      title: () => {
        return (
          <div>
            Due Date
            {filterDueDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDueDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'due_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('due_date', filterDueDate, setFilterDueDate, getData),
      render: (dueDate, record) => {
        if (record.is_response === 1) {
          return dueDate
        } else {
          return '-'
        }
      },
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
          
            {Base.hasRights('List Employee Permissions') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Employee Letters') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Employee Letters') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_letters', record.id, getData)}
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
    Base.dropdownData('employees', {}, [setEmployees], 1)
    getData()
  }, [])

  return (
    <>
      {isAdding ? (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          employees={Employees}
          reloadEmployees={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
          employee_id={employee_id}
        />
      ) : (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardBody>
                <h4>Employee Letters</h4>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Employee Letters') && (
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
