import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useParams } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { Link } from 'react-router-dom'
import AssignDesignation from './AssignDesignation'

export default function EmployeeShifts({ employeeId }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [shifts, setShifts] = useState([])
  const [filterShiftId, setFilterShiftId] = useState('')
  const [filterShiftName, setFilterShiftName] = useState('')
  const [Designations, setDesignations] = useState([])
  const [filterDesignationId, setFilterDesignationId] = useState('')
  const [filterDesignationName, setFilterDesignationName] = useState('')
  const [filterFromDate, setFilterFromDate] = useState('')
  const [filterToDate, setFilterToDate] = useState('')
  const [filterIsDefault, setFilterIsDefault] = useState('')
  const [filterHoliday, setFilterHoliday] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [isVisible, setIsVisible] = useState(false)
  const [Employees, setEmployees] = useState([])
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [filterID, setFilterID] = useState('')
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [errors, setErrors] = useState([])

  const params = useParams()

  const closeModal = () => {
    setIsAdding(false)
    setIsVisible(false)
    getData()
  }

  const onClose = () => {
    setIsAdding(false)
    getData()
  }

  const deleteAssignedShifts = (id) => {
        const serializedRows = JSON.stringify(selectedRows);
        if(selectedRows.length > 0){
          const confirmation = window.confirm("Are you sure you want to delete the selected shifts?");
          if (confirmation) {
          wtApiCall(
            'shift_assignment/' + id,
            {
              selectedRows:serializedRows,
            },
            'delete',
            (response) => {
              setSelectedRows(0)
              lzNotifySuccessMessage(response.data)
              getData()
            },
            (error) => {
              lzNotifyErrorMessageFromResult(error)
              if (error.hasOwnProperty('errors')) {
                setErrors(error.errors)
              }})
        }
        else{
          alert("Please Select at least one row.")
        }   
    }    
  }
  const changeValues = (key, val) => {
    if (key === 'shift_id') {
      setFilterShiftId(val.value)
      setFilterShiftName(val.label)
    }
    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'designation_id') {
      setFilterDesignationId(val.value)
      setFilterDesignationName(val.label)
    }
  }

  const dropdownData = (dropdownNames, extraCallParams = {}) => {
    Object.assign(extraCallParams, { dropdown_names: dropdownNames })

    wtApiCall(
      'dropdown',
      extraCallParams,
      'get',
      (result) => {
        if (result !== null) {
          if (result.data.length > 0) {
            let dropdowns = dropdownNames.split(',')
            for (let i = 0; i < result.data.length; i++) {
              let dropdownName = dropdowns[i]
              if (dropdownName === 'shifts') {
                setShifts(result.data[i][dropdownName])
              }
            }
          }
        }
      },
      (result) => {
        lzNotifyErrorMessageFromResult(result)
      },
    )
  }

  //handling pagination and sorting
  const onTableChange = (pagination, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_shifts',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        shift_id: filterShiftId,
        designation_id: filterDesignationId,
        from_date: filterFromDate,
        to_date: filterToDate,
        is_default: filterIsDefault,
        holiday: filterHoliday,
        id: filterID,
        employee_id: employeeId ? employeeId : filterEmployeeId,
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

  const onSelectChange = (newSelectedRowKeys, selectedRows) => {
    setSelectedRowKeys(newSelectedRowKeys);
    setSelectedRows(selectedRows)
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };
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
      width: '5%',
      ...getColumnSearchProps('id', filterID, setFilterID, getData),
    },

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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (record) => record.employee.name,
      ...getDropdownSearchProps('employee_id', Employees, changeValues, 'Select Employee', getData),
    },
    {
      key: 'shift_id',
      title: () => {
        return (
          <div>
            Shift
            {filterShiftName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterShiftName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.shift.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('shift_id', shifts, changeValues, 'Select Shift', getData),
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.employee.designation.name,
      width: '15%',
      ...getDropdownSearchProps(
        'designation_id',
        Designations,
        changeValues,
        'Select Designations',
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
      key: 'is_default',
      title: () => {
        return (
          <div>
            Is Default
            {filterIsDefault && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIsDefault}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'is_default',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('is_default', filterIsDefault, setFilterIsDefault, getData),
      render: (value) => {
        let color = 'blue'
        if (value === 1) {
          color = 'green'
        } else if (value === 2) {
          color = 'red'
        }
        return <span style={{ color }}>{value === 1 ? 'Yes' : value === 2 ? 'No' : 'N/A'}</span>
      },
    },

    {
      key: 'holiday',
      title: () => {
        return (
          <div>
            holiday
            {filterHoliday && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterHoliday}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'holiday',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('holiday', filterHoliday, setFilterHoliday, getData),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('Delete Employee Shift') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_shifts', record.id, getData)}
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
      'shifts,employees,designations',
      {},
      [setShifts, setEmployees, setDesignations],
      1,
    )
    getData()
  }, [])

  return (
    <>
      {isAdding && <AssignDesignation onClose={() => onClose()} employeeId={employeeId} />}
      {isVisible && (
        <Form
          onClose={() => closeModal()}
          editId={editId}
          employeeId={employeeId}
          shifts={shifts}
          visible={isVisible}
        />
      )}

      {!isAdding && (
        <>
          <CRow>
            <CCol md="12">
              <CCard className="card-dark">
                <CCardBody>
                  <h4>Employee Shifts</h4>
                  <CRow>
                    <CCol md={12}>
                      {Base.hasRights('Add Employee Shift') && employeeId && (
                        <CButton
                          color="success"
                          className="text-white"
                          style={{ float: 'right' }}
                          onClick={() => setIsVisible(true)}
                        >
                          Add New
                        </CButton>
                      )}
                      {Base.hasRights('Add Employee Shift') && !employeeId && (
                        <CButton
                          color="info"
                          className="text-white mx-2"
                          style={{ float: 'right' }}
                          onClick={() => setIsAdding(true)}
                        >
                          Assign Shift
                        </CButton>
                      )}
                       {Base.hasRights('Delete Employee Shift') && !employeeId && (
                        <CButton
                          color="danger"
                          className="text-white mx-2"
                          style={{ float: 'right' }}
                          onClick={() => deleteAssignedShifts(1)}
                        >
                          Delete Shift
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
                    rowSelection={rowSelection}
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
