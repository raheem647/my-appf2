import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from 'src/views/EmployeeOnMoves/Form'
import DataTable from '../../widgets/DataTables/DataTable'
import { useNavigate } from 'react-router-dom'
import { Link } from 'react-router-dom'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { NatureOfDutyOptions } from 'src/helpers/commons/dropdownOptions'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'
import EmployeeOnMoveTabs from 'src/widgets/tabs/EmployeeOnMoveTabs'

export default function EmployeeOnMoves() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('employee_on_move_details', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const navigate = useNavigate()
  const [Employees, setEmployees] = useState([])
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [Vehicles, setVehicles] = useState([])
  const [filterVehicleId, setFilterVehicleId] = useState(0)
  const [filterVehicleName, setFilterVehicleName] = useState('')
  const [Drivers, setDrivers] = useState([])
  const [filterDriverId, setFilterDriverId] = useState(0)
  const [filterDriverName, setFilterDriverName] = useState('')
  const [filterFromDate, setFilterFromDate] = useState('')
  const [filterToDate, setFilterToDate] = useState('')
  const [filterFromTime, setFilterFromTime] = useState('')
  const [filterToTime, setFilterToTime] = useState('')
  const [filterOtherEmployee, setFilterOtherEmployee] = useState('')
  const [moveId, setMoveId] = useState([])
  const [filterCityName, setFilterCityName] = useState('')
  const [cities, setCities] = useState([])
  const [filterCityId, setFilterCityId] = useState('')
  const [filterNatureOfDuty, setFilterNatureOfDuty] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [departments, setDepartments] = useState([])
  const [filterDepartmentId, setFilterDepartmentId] = useState(0)
  const [filterDepartmentName, setFilterDepartmentName] = useState('')
  const [designations, setDesignations] = useState([])
  const [filterDesignationId, setFilterDesignationId] = useState(0)
  const [filterDesignationName, setFilterDesignationName] = useState('')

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
    if (key === 'vehicle_id') {
      setFilterVehicleId(val.value)
      setFilterVehicleName(val.label)
    }
    if (key === 'driver_id') {
      setFilterDriverId(val.value)
      setFilterDriverName(val.label)
    }
    if (key === 'nature_of_duty') {
      setFilterNatureOfDuty(val.value)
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
      'employee_on_move_details',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        other_employee: filterOtherEmployee,
        city_id: filterCityId,
        from_time: filterFromTime,
        to_time: filterToTime,
        from_date: filterFromDate,
        employee_on_move_id:moveId,
        to_date: filterToDate,
        department_id: filterDepartmentId,
        designation_id: filterDesignationId,
        nature_of_duty: filterNatureOfDuty,
        employee_id: filterEmployeeId,
        vehicle_id: filterVehicleId,
        employee_id: filterEmployeeId,
      },
      'get',
      (response) => {
        setData(response.data.data)
        setTotalRecords(response.data.total)

        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const columns = [
    {
      key: 'employee_on_move_id',
      title: () => {
        return (
          <div>
            Move Id
            {filterVehicleName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterVehicleName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.employee_on_move_id,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('employee_on_move_id',moveId ,setMoveId , getData),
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
      render: (record) => {
        return <span >{wtGetDateMonthYearFormat(record.employee_on_move.from_date)}</span>
      },
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('from_date', filterFromDate, setFilterFromDate, getData),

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
      render: (record) => {
        return <span >{wtGetDateMonthYearFormat(record.employee_on_move.to_date)}</span>
      },
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('to_date', filterToDate, setFilterToDate, getData),

    },

    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee Name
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
      dataIndex: 'name',
      render: (text, record) => (
        <Link to={`/employee-profile?id=${record.employee.id}`}>
        {record.employee.name}
      </Link>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('employee_id', Employees, changeValues, 'Select Employee', getData),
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
      render: (record) => record.employee.designation.name,
      sorter: false,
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
      key: 'deparment_id',
      title: () => {
        return (
          <div>
            Department
            {filterDriverName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDriverName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.employee.department.name,
      sorter: false,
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
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Employee On Moves') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ view: record.employee_on_move_id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Employee On Moves') && (
              <CButton
                color="primary"
                shape="rounded-pill"
                className="text-white btn-sm"
                onClick={() =>
                  Base.setHashAction({ edit: record.employee_on_move_id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData(
      'employees_designation,vehicles,drivers,cities',
      {},
      [setEmployees, setVehicles, setDrivers, setCities],
      1,
    )
    Base.dropdownData("departments", {}, [setDepartments], 1)
    Base.dropdownData("designations", {}, [setDesignations], 1)
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      <EmployeeOnMoveTabs tab_id={2} />

      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          Employees={Employees}
          Vehicles={Vehicles}
          Drivers={Drivers}
          cities={cities}
          reloadDrivers={() => Base.dropdownData('drives', {}, [setDrivers], 1)}
          reloadCities={() => Base.dropdownData('cities', {}, [setCities], 1)}
          reloadVehicles={() => Base.dropdownData('vehicles', {}, [setVehicles], 1)}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          Employees={Employees}
          Vehicles={Vehicles}
          Drivers={Drivers}
          cities={cities}
          reloadDrivers={() => Base.dropdownData('drives', {}, [setDrivers], 1)}
          reloadCities={() => Base.dropdownData('cities', {}, [setCities], 1)}
          reloadVehicles={() => Base.dropdownData('vehicles', {}, [setVehicles], 1)}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          viewOnly={viewId}
          Employees={Employees}
          Vehicles={Vehicles}
          Drivers={Drivers}
          cities={cities}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Employee On Move Details</CCardTitle>
              </CCardHeader>
              <CCardBody>
                {/* <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Employee On Moves') && defaultBranch !== 0 && (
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
                </CRow> */}
                {/* <br /> */}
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
