import {
  CCard,
  CCardHeader,
  CCol,
  CRow,
  CCardTitle,
  CCardBody,
  CInputGroup,
  CButton,
} from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import './style.css'
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import Loading from 'src/helpers/commons/loader'
import { useDownloadExcel } from 'react-export-table-to-excel'
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import RowCount from '../../widgets/DataTables/RowCount'
import DataTable from '../../widgets/DataTables/DataTable'
import CIcon from '@coreui/icons-react'
import {
  cilCheck,
  cilFile,
  cilList,
  cilPencil,
  cilHandPointRight,
  cilTrash,
  cilX,
  cilArrowRight,
} from '@coreui/icons'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'

//import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import dayjs from 'dayjs'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'

import WidgetDepartmentSelector from 'src/widgets/Selectors/WidgetDepartmentSelector'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'

export default function ProcessAttendance() {
  const [data, setData] = useState([])
  const [months, setMonths] = useState([])
  const [years, setYears] = useState([])
  const [selectedMonth, setSelectedMonth] = useState('')
  const [selectedYear, setSelectedYear] = useState('')
  const [isLoading, setIsLoading] = useState(false)


  const [filterFromDate, setFilterFromDate] = useState(null)
  const [filterToDate, setFilterToDate] = useState(null)

  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')

  const [branches, setBranches] = useState([])
  const [filterBranchId, setFilterBranchId] = useState('')
  const [filterBranchName, setFilterBranchName] = useState('')

  const [branchId, setBranchId] = useState('')
  const [branchName, setBranchName] = useState('')

  const [departments, setDepartments] = useState([])
  const [departmentId, setDepartmentId] = useState('')
  const [departmentName, setDepartmentName] = useState('')
  const [filterDepartmentId, setFilterDepartmentId] = useState('')
  const [FilterDepartmentName, setFilterDepartmentName] = useState('')

  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState(null)
  const [projectName, setProjectName] = useState(null)

  const [filterProjectId, setFilterProjectId] = useState('')
  const [FilterProjectName, setFilterProjectName] = useState('')

  const [totalDays, setTotalDays] = useState(0)
  const [presents, setPresents] = useState(0)
  const [absents, setAbsents] = useState(0)
  const [holidays, setHolidays] = useState(0)
  const [lates, setLates] = useState(0)
  const [halfDays, setHalfDays] = useState(0)
  const [leaves, setLeaves] = useState(0)

  const [FilterEmployeeID, setFilterEmployeeID] = useState('')
  const [FilterEmployeeName, setFilterEmployeeName] = useState('')
  const [FilterDesignation, setFilterDesignation] = useState('')

  const [errors, setErrors] = useState([])
  // const Base = new BaseListing('employee_salary_expenses')
  const Base = new BaseListing('process_attendance')

  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterDeptApprovalStatus, setDeptApprovalStatus] = useState(0)

  const disableFromDates = (current) => {
    return current.date() !== 1
  }

  const getLastDayOfMonth = (date) => {
    return dayjs(date).endOf('month')
  }

  const disableToDates = (current) => {
    if (!filterFromDate) return true
    const lastDay = getLastDayOfMonth(filterFromDate)
    return !current.isSame(lastDay, 'day')
  }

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
      'process_attendance',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        from: from,
        to: to,
        branch_id: filterBranchId,
        department_id: filterDepartmentId,
        project_id: filterProjectId,
        employee_id: FilterEmployeeID,
        employee_name: FilterEmployeeName,
        designation: FilterDesignation,
      },
      'get',
      (response) => {
        setData(response.data.data)
        // console.log(response.data)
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

  const reloadBranches = () => {
    Base.dropdownData('branches', {}, [setBranches], 1)
  }

  const reloadDepartments = () => {
    Base.dropdownData('departments', {}, [setDepartments], 1)
  }

  const reloadProjects = () => {
    Base.dropdownData('projects', {}, [setProjects], 1)
  }


  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setBranchId(val ? val.value : '');
      setBranchName(val ? val.label : '');
      if (val && val.value !== 0) {

        Base.dropdownData('departments', { __branch_id: val.value }, [setDepartments], 1);
      } else {

        setDepartments([]);
        setDepartmentName('');
      }
    } else if (key === 'department_id') {
      setDepartmentId(val ? val.value : '');
      setDepartmentName(val ? val.label : '');

    }
     else if (key === 'project_id') {

      setProjectId(val ? val.value : '');
      setProjectName(val ? val.label : '');
      setFilterProjectId(val ? val.value : '');
      setFilterProjectName(val ? val.label : '');
    }


  };

  const columns = [
    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee ID
            {FilterEmployeeID && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterEmployeeID}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'employee_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      width: 70,
      ...getColumnSearchProps('id', FilterEmployeeID, setFilterEmployeeID, getData),
    },
    {
      key: 'employee_name',
      title: () => {
        return (
          <div>
            Employee Name
            {FilterEmployeeName && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterEmployeeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => {
        return (
          <span>
            {record.employee.first_name} {record.employee.last_name}
          </span>
        )
      },
      dataIndex: 'employee_name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      width: 180,
      ...getColumnSearchProps('id', FilterEmployeeName, setFilterEmployeeName, getData),
    },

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
      render: (text, record) => record.branch.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      width: 150,
      ...getDropdownSearchProps(
        'branch_id',
        branches,
        changeValues,
        'Select Company Branch',
        getData,
      ),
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
            {FilterDesignation && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterDesignation}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => {
        return record.employee.designation.name
      },
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('id', FilterDesignation, setFilterDesignation, getData),
    },
    {
      key: 'total_days',
      title: 'Total Days',
      dataIndex: 'total_days',
      render: (text, record) => record.total_days,
    },

    {
      key: 'total_payable_days',
      title: 'Payable Days',
      dataIndex: 'payable_days',
      render: (text, record) => record.total_days,
    },

    {
      key: 'total_present',
      title: 'Total Presents',
      dataIndex: 'total_presents',
      render: (text, record) => record.total_presents,
    },

    {
      key: 'total_absents',
      title: 'Total Absents',
      dataIndex: 'payable_days',
      render: (text, record) => record.total_days,
    },

    {
      key: 'total_halfdays',
      title: 'Half Days',
      dataIndex: 'half_days',
      render: (text, record) => record.half_days,
    },

    {
      key: 'total_lates',
      title: 'Lates',
      dataIndex: 'lates',
      render: (text, record) => record.lates,
    },

    {
      key: 'total_leaves',
      title: 'Leaves',
      dataIndex: 'leaves',
      render: (text, record) => record.leaves,
    },

    {
      key: 'total_holidays',
      title: 'Holidays',
      dataIndex: 'holidays',
      render: (text, record) => record.holidays,
    },

  ]

  useEffect(() => {
    Base.dropdownData('branches', {}, [setBranches], 1)
    Base.dropdownData('projects', {}, [setProjects], 1)
  }, [])

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Process Attendance</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md={3}>
                  <label>From</label>
                  <WidgetDatePicker
                    value={filterFromDate}
                    setDate={(date) => {
                      setFilterFromDate(date)
                      setFilterToDate(null) // Reset To Date when From Date changes
                    }}
                    placeholder="Select From Date"
                    disabledDates={disableFromDates}
                  />
                </CCol>

                <CCol md={3}>
                <label>To</label>
                  <WidgetDatePicker
                    value={filterToDate}
                    setDate={setFilterToDate}
                    placeholder="Select To Date"
                    disabledDates={disableToDates}
                    disabled={!filterFromDate} // Disable until a "From Date" is selected
                  />
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                  <label>Branches</label>
                    <WidgetBranchSelector
                      branches={branches}
                      onChange={(values) => changeValues('branch_id', values)}
                      displayValue={branchName}
                      reloadDropdownData={() => reloadBranches}
                      value={branchId}
                      className={errors.branch_id ? 'is-invalid' : ''}
                    />
                    {errors.branch_id && <ErrorMessage messages={errors.branch_id} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                  <label>Departments</label>
                    <WidgetDepartmentSelector
                      departments={departments}
                      onChange={(values) => changeValues('department_id', values)}
                      displayValue={departmentName}
                      reloadDropdownData={() => reloadDepartments}
                      value={departmentId}
                      className={errors.department_id ? 'is-invalid' : ''}
                    />
                    {errors.department_id && <ErrorMessage messages={errors.department_id} />}
                  </div>
                </CCol>

                <CCol md={3} className="mt-2">
                  <div className="form-group">
                  <label>Projects</label>
                    <WidgetProjectSelector
                      onChange={(values) => {
                        changeValues('project_id', values)
                      }}
                      data={projects}
                      displayValue={projectName}
                      value={projectId}
                      reloadDropdownData={() => reloadProjects}
                      className={errors.project_id ? 'is-invalid' : ''}

                    />
                    {errors.project_id && <ErrorMessage messages={errors.project_id} />}
                  </div>
                </CCol>

                <CCol md={2} className="mt-4">
                  <CButton
                    color="primary"
                    onClick={() => getData()}
                    style={{ marginLeft: '1%', marginTop: '10px' }}
                  >
                    Search
                  </CButton>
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
    </>
  )
}
