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
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { NatureOfDutyOptions } from 'src/helpers/commons/dropdownOptions'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'
import EmployeeInternationalMoveTab from 'src/widgets/tabs/EmployeeInternationalMoveTab'

export default function EmployeeInternationalMoves() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('employee_international_moves', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [Employees, setEmployees] = useState([])
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [filterFromDate, setFilterFromDate] = useState('')
  const [filterToDate, setFilterToDate] = useState('')
  const [filterOtherEmployee, setFilterOtherEmployee] = useState('')
  const [countries, setCountries] = useState([])
  const [filterCountryName, setFilterCountryName] = useState('')
  const [filterCountryId, setFilterCountryId] = useState('')
  const [filterNatureOfDuty, setFilterNatureOfDuty] = useState('')
  const [filterCountryOfVisit, setFilterCountryOfVisit] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const defaultBranch = wtGetFromLocalStorage('default_branch_id')

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'nature_of_duty') {
      setFilterNatureOfDuty(val.value)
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
      'employee_international_moves',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        other_employee: filterOtherEmployee,
        country_id: filterCountryId,
        from_date: filterFromDate,
        to_date: filterToDate,
        nature_of_duty: filterNatureOfDuty,
        country_of_visit: filterCountryOfVisit,
        employee_id: filterEmployeeId,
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
      key: 'other_employee',
      title: () => {
        return (
          <div>
            Other Employee
            {filterOtherEmployee && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterOtherEmployee}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'other_employee',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'other_employee',
        filterOtherEmployee,
        setFilterOtherEmployee,
        getData,
      ),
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
        return <span>{wtGetDateMonthYearFormat(text)}</span>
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
        return <span>{wtGetDateMonthYearFormat(text)}</span>
      },
    },

    {
      key: 'country_id',
      title: () => {
        return (
          <div>
            Country Of Visit
            {filterCountryName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCountryName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.country.name,
      dataIndex: 'country_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'country_id',
        countries,
        changeValues,
        'Select Country Of Visit',
        getData,
      ),
    },

    {
      key: 'nature_of_duty',
      title: () => {
        return (
          <div>
            Nature Of Duty
            {filterNatureOfDuty && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterNatureOfDuty}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'nature_of_duty',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('nature_of_duty', filterNatureOfDuty, setFilterNatureOfDuty, getData),
      ...getDropdownSearchProps(
        'nature_of_duty',
        NatureOfDutyOptions,
        changeValues,
        'Select Place Of Visit',
        getData,
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Employee International Moves') && (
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
            {Base.hasRights('Edit Employee International Moves') && (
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
            {Base.hasRights('Delete Employee International Moves') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_international_moves', record.id, getData)}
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
    Base.dropdownData('employees_designation,countries', {}, [setEmployees, setCountries], 1)
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      <EmployeeInternationalMoveTab tab_id={1} />

      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          Employees={Employees}
          countries={countries}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          Employees={Employees}
          countries={countries}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          viewOnly={viewId}
          Employees={Employees}
          countries={countries}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Employee International Moves</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Employee International Moves') && defaultBranch !== 0 && (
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
