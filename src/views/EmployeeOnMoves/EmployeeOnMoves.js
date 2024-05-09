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
import EmployeeOnMoveTabs from 'src/widgets/tabs/EmployeeOnMoveTabs'

export default function EmployeeOnMoves() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('employee_on_moves', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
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
  const [cities, setCities] = useState([])
  const [filterCityName, setFilterCityName] = useState('')
  const [filterCityId, setFilterCityId] = useState('')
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
      'employee_on_moves',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        other_employee: filterOtherEmployee,
        city_id: filterCityId,
        from_time: filterFromTime,
        to_time: filterToTime,
        from_date: filterFromDate,
        to_date: filterToDate,
        nature_of_duty: filterNatureOfDuty,
        employee_id: filterEmployeeId,
        vehicle_id: filterVehicleId,
        driver_id: filterDriverId,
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
      key: 'driver_id',
      title: () => {
        return (
          <div>
            Driver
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
      render: (record) => record.driver_id!== null ? record.driver.full_name : '',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('driver_id', Drivers, changeValues, 'Select Driver', getData),
    },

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
      key: 'from_time',
      title: () => {
        return (
          <div>
            From Time
            {filterFromTime && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterFromTime}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'from_time',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('from_time', filterFromTime, setFilterFromTime, getData),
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
      key: 'to_time',
      title: () => {
        return (
          <div>
            To Time
            {filterToTime && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterToTime}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'to_time',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('to_time', filterToTime, setFilterToTime, getData),
    },

    {
      key: 'city_id',
      title: () => {
        return (
          <div>
            Place Of Visit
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
            {Base.hasRights('View Employee On Moves') && (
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
            {Base.hasRights('Edit Employee On Moves') && (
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
            {Base.hasRights('Delete Employee On Moves') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_on_moves', record.id, getData)}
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
      'employees_designation,vehicles,drivers,cities',
      {},
      [setEmployees, setVehicles, setDrivers, setCities],
      1,
    )
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      <EmployeeOnMoveTabs tab_id={1} />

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
                <CCardTitle className="text-white">Employee On Moves</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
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
