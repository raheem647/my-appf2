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


export default function EmployeeOnMoves() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('employee_on_moves', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [Employees, setEmployees] = useState([])
  // const [Departments, setDepartments] = useState([])

  const [departments, setDepartments] = useState([])
  const [filterDepartmentId, setFilterDepartmentId] = useState(0)
  const [filterDepartmentName, setFilterDepartmentName] = useState('')
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [Vehicles, setVehicles] = useState([])
  const [filterVehicleId, setFilterVehicleId] = useState(0)
  const [filterVehicleName, setFilterVehicleName] = useState('')
  const [Drivers, setDrivers] = useState([])
  const [filterDriverId, setFilterDriverId] = useState(0)
  const [FilterDriverName, setFilterDriverName] = useState('')

  const [filterDate, setFilterDate] = useState('')
  const [filterOtherEmployee, setFilterOtherEmployee] = useState('')
  const [cities, setCities] = useState([])
  const [filterCityName, setFilterCityName] = useState('')
  const [filterCityId, setFilterCityId] = useState('')
  const [FilterOutsideStation, setFilterOutsideStation] = useState('')
  const [FilterInsideStation, setFilterInsideStation] = useState('')
  const [FilterMilage, setFilterMilage] = useState('')
  const [FilterCurrentReading, setFilterCurrentReading] = useState('')
  const [FilterPreviousReading, setFilterPreviousReading] = useState('')
  const [filterNatureOfDuty, setFilterNatureOfDuty] = useState('')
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
    if (key === 'vehicle_id') {
      setFilterVehicleId(val.value)
      setFilterVehicleName(val.label)
    }
    if (key === 'driver_id') {
      setFilterDriverId(val.value)
      setFilterDriverName(val.label)
    }
    if (key === 'department_id') {
      setFilterDepartmentId(val.value)
      setFilterDepartmentName(val.label)
    }
    if (key === 'city_id') {
      setFilterCityId(val.value)
      setFilterCityName(val.label)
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
      'vehicle_log',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        other_employee: filterOtherEmployee,
        city_id: filterCityId,
        nature_of_duty: filterNatureOfDuty,
        employee_id: filterEmployeeId,
        vehicle_id: filterVehicleId,
        driver_id: filterDriverId,
        outside_station: FilterOutsideStation,
        inside_station: FilterInsideStation,
        milage: FilterMilage,
        date: filterDate,
        current_reading: FilterCurrentReading,
        previous_reading: FilterPreviousReading,
        department_id:filterDepartmentId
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
      key: 'vehicle_id',
      title: () => {
        return (
          <div>
            Vehicle No.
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
      render: (record) => record.vehicle.vehicle_no,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('vehicle_id', Vehicles, changeValues, 'Select Vehicle', getData),
    },
    {
      key: 'date',
      title: () => {
        return (
          <div>
            Date
            {filterDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.date,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('date', filterDate, setFilterDate, getData),

    },
    {
      key: 'departments',
      title: () => {
        return (
          <div>
            Departments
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
      render: (text, record) => {
        let departments = []
        record.departments.map((item) => departments.push(item.department.name))

        return departments.toString()
      },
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
      key: 'employees',
      title: () => {
        return (
          <div>
            Employees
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
      render: (text, record) => {
        let employees = []
        record.employees.map((item) => employees.push(item.employee.full_name))

        return employees.toString()
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'employee_id',
        Employees,
        changeValues,
        'Select Employee',
        getData,
      ),
    },
    {
      key: 'drivers',
      title: () => {
        return (
          <div>
          Drivers
          {FilterDriverName && (
            <>
              <br></br>
              <span style={{ color: 'blue' }}>
                Filtering:<span style={{ color: 'green' }}>"{FilterDriverName}"</span>
              </span>
            </>
          )}
        </div>
        )
      },
      render: (text, record) => {
        let drivers = []
        record.drivers.map((item) => drivers.push(item.employee.full_name))

        return drivers.toString()
      },
      dataIndex: 'drivers',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'driver_id',
        Drivers,
        changeValues,
        'Select Driver',
        getData,
      ),

    },
    {
      key: 'inside_station',
      title: () => {
        return (
          <div>
            Inside Station
            {FilterInsideStation && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterInsideStation}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.inside_station,
      dataIndex: 'inside_station',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('inside_station', FilterInsideStation, setFilterInsideStation, getData),

    },
    {
      key: 'outside_station',
      title: () => {
        return (
          <div>
            Outside Station
            {FilterOutsideStation && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterOutsideStation}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.outside_station,
      dataIndex: 'outside_station',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('outside_station', FilterOutsideStation, setFilterOutsideStation, getData),
    },
    {
      key: 'city_id',
      title: () => {
        return (
          <div>
            City
            {filterCityName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCityName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.city.name,
      dataIndex: 'city_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('city_id', cities, changeValues, 'Select Place Of Visit', getData),
    },
    // {
    //   key: 'other_employee',
    //   title: () => {
    //     return (
    //       <div>
    //         Other Employee
    //         {filterOtherEmployee && (
    //           <>
    //             <br></br>
    //             <span style={{ color: 'blue' }}>
    //               Filtering:<span style={{ color: 'green' }}>"{filterOtherEmployee}"</span>
    //             </span>
    //           </>
    //         )}
    //       </div>
    //     )
    //   },
    //   dataIndex: 'other_employee',
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    //   ...getColumnSearchProps(
    //     'other_employee',
    //     filterOtherEmployee,
    //     setFilterOtherEmployee,
    //     getData,
    //   ),
    // },


    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Vehicle Logs') && (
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
            {Base.hasRights('Edit Vehicle Logs') && (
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
            {Base.hasRights('Delete Vehicle Logs') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('vehicle_log', record.id, getData)}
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
      'employees,vehicles,drivers,cities,departments',
      {},
      [setEmployees, setVehicles, setDrivers,setCities,setDepartments],
      1,
    )
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>

      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          Employees={Employees}
          Vehicles={Vehicles}
          Drivers={Drivers}
          cities={cities}
          Departments={departments}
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
          Departments={departments}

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
          Departments={departments}

        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Vehicle Logs</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Vehicle Logs') && (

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
