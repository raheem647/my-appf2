import React, { useEffect, useRef, useState } from 'react'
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
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import dayjs from 'dayjs'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector'
import WidgetDepartmentSelector from 'src/widgets/Selectors/WidgetDepartmentSelector'
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector'
import { Link } from 'react-router-dom'
import { render } from '@testing-library/react'

export default function ProcessAttendance() {
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [filterFromDate, setFilterFromDate] = useState(null)
  const [filterToDate, setFilterToDate] = useState(null)
  const [from, setFrom] = useState('')
  const [to, setTo] = useState('')
  const [branches, setBranches] = useState([])
  const [filterBranchId, setFilterBranchId] = useState('')
  const [branchId, setBranchId] = useState(0)
  const [branchName, setBranchName] = useState('')
  const [departments, setDepartments] = useState([])
  const [departmentId, setDepartmentId] = useState('')
  const [departmentName, setDepartmentName] = useState('')
  const [filterDepartmentId, setFilterDepartmentId] = useState('')
  const [projects, setProjects] = useState([])
  const [projectId, setProjectId] = useState(null)
  const [projectName, setProjectName] = useState(null)
  const [filterProjectId, setFilterProjectId] = useState('')
  const [filterEmployeeID, setFilterEmployeeID] = useState('')
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [filterDesignation, setFilterDesignation] = useState('')
  const [filteredData, setFilteredData] = useState(data)
  const [errors, setErrors] = useState([])
  const Base = new BaseListing('process_attendance')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [editableField, setEditableField] = useState({ rowId: null, field: null }) // Track which field and row are being edited
  const [editableValue, setEditableValue] = useState('') // Store the editable value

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

  const onTableChange = (pagination, filters, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)

    if (sorter.order) {
      const sortedData = [...data].sort((a, b) => {
        if (sorter.order === 'ascend') {
          return a[sorter.field] > b[sorter.field] ? 1 : -1
        }
        if (sorter.order === 'descend') {
          return a[sorter.field] < b[sorter.field] ? 1 : -1
        }
        return 0
      })
      setFilteredData(sortedData) // Update filteredData after sorting
    } else {
      // Reset or adjust the data when no sorting is applied
      setFilteredData(data)
    }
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
        branch_id: branchId,
        department_id: departmentId,
        project_id: projectId,
        // employee_id: filterEmployeeID,
        // employee_name: filterEmployeeName,
        // designation: filterDesignation,
      },
      'get',
      (response) => {
        if (response.success) {
          setData(response.data)
          setTotalRecords(response.data.length)
          setDisplayFromCount(1)
          setDisplayToCount(response.data.length)
        } else {
          console.error('API Error:', response.message)
          lzNotifyErrorMessageFromResult(response.message)
        }
        setIsLoading(false)
      },
      (error) => {
        setData([])
        setIsLoading(false)
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
      if (val.value !== 0) {
        Base.dropdownData('departments', { __branch_id: val.value }, [setDepartments], 1)
      } else {
        setDepartments([])
        setDepartmentId(0)
        setDepartmentName('')
      }
    } else if (key === 'department_id') {
      setDepartmentId(val?.value || 0)
      setDepartmentName(val?.label || 0)
      setFilterDepartmentId(val?.value || 0)
    } else if (key === 'project_id') {
      setProjectId(val?.value || '')
      setProjectName(val?.label || '')
      setFilterProjectId(val?.value || '')
    }
  }

  const handleSelectAllChange = (e) => {
    const isChecked = e.target.checked
    const updatedData = data.map((item) => ({
      ...item,
      selected: isChecked,
    }))
    setData(updatedData)
  }

  const handleCheckboxChange = (e, record) => {
    const isChecked = e.target.checked
    const updatedData = data.map((item) =>
      item.employee_id === record.employee_id ? { ...item, selected: isChecked } : item,
    )
    setData(updatedData)
  }

  // Process selected rows
  const processSelectedRows = () => {
    const selectedRows = data.filter((item) => item.selected)
    if (selectedRows.length === 0) {
      lzNotifyErrorMessageFromResult('Kindly select a record')
      return
    }
    setIsLoading(true)

    wtApiCall(
      'StoreEmployeeProcessAttendance',
      { rows: selectedRows },
      'post',
      (response) => {
        if (response.success) {
          lzNotifySuccessMessage('Attendance processed successfully!')
          getData()
        } else {
          lzNotifyErrorMessageFromResult(response.message)
          setIsLoading(false)
        }
      },
      (error) => {
        setIsLoading(false)
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  // Handle editing total_presents
  const handleEditTotalPresents = (record) => {
    setEditableRowId(record.employee_id)
  }

  // Handle editing a field
  const handleEditField = (rowId, field, value) => {
    setEditableField({ rowId, field }) // Set the row and field being edited
    setEditableValue(value?.toString() || '') // Convert the value to a string for the input
  }

  // Handle saving the edited value
  const handleSaveField = () => {
    const { rowId, field } = editableField

    // If the input is empty or invalid, set it to 0
    const newValue = editableValue === '' || isNaN(editableValue) ? 0 : parseInt(editableValue, 10)

    setData(
      data.map((item) => (item.employee_id === rowId ? { ...item, [field]: newValue } : item)),
    )

    setEditableField({ rowId: null, field: null })
  }

  // Update `from` and `to` states when `filterFromDate` and `filterToDate` change
  useEffect(() => {
    if (filterFromDate) {
      setFrom(dayjs(filterFromDate).format('YYYY-MM-DD'))
    } else {
      setFrom('')
    }
  }, [filterFromDate])

  useEffect(() => {
    if (filterToDate) {
      setTo(dayjs(filterToDate).format('YYYY-MM-DD'))
    } else {
      setTo('')
    }
  }, [filterToDate])

  useEffect(() => {
    const filterData = data.filter((item) => {
      // Apply the filter for employee name
      return (
        item.first_name.toLowerCase().includes(filterEmployeeName.toLowerCase()) ||
        item.last_name.toLowerCase().includes(filterEmployeeName.toLowerCase())
      )
    })

    setFilteredData(filterData)
  }, [filterEmployeeName, data])

  const columns = [
    {
      key: 'selection',
      title: (
        <input
          type="checkbox"
          checked={data.length > 0 && data.every((item) => item.selected)}
          onChange={(e) => handleSelectAllChange(e)}
        />
      ),
      width: 50,
      render: (text, record) => (
        record.employee_salaries.length > 0 && (
          <input
            type="checkbox"
            checked={record.selected || false}
            onChange={(e) => handleCheckboxChange(e, record)}
          />
        )
      ),
    },
    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee ID
            {filterEmployeeID && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}>"{filterEmployeeID}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'employee_id',
      sorter: (a, b) => a.employee_id - b.employee_id, // Custom sorting logic (ascending order by default)
      sortDirections: ['ascend', 'descend'],
      width: 70,
      render: (text, record) => (
        <Link
          to={{ pathname: '/employee-profile', search: `?id=${record.employee_id}` }}
          target='_blank'
        >
          <span
            style={{ color: 'blue', cursor: 'pointer' }}
          >
            {record.employee_id}
          </span>
        </Link>
      ),
    },
    {
      key: 'employee_name',
      title: () => (
        <div>
          Employee Name
          {filterEmployeeName && (
            <span style={{ color: 'blue' }}>
              Filtering: <span style={{ color: 'green' }}>"{filterEmployeeName}"</span>
            </span>
          )}
        </div>
      ),
      render: (text, record) => (
        <Link
          to={{ pathname: '/employee-profile', search: `?id=${record.employee_id}` }}
          target='_blank'
        >
          <span
            style={{ color: 'blue', cursor: 'pointer' }}
          >
            {`${record.first_name} ${record.last_name}`}
          </span>
        </Link>
      ), // Render full name
      dataIndex: 'employee_name',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      width: 180,
      // Disable sorting during filtering
    },

    {
      key: 'designation_id',
      title: () => (
        <div>
          Designation
          {filterDesignation && (
            <span style={{ color: 'blue' }}>
              Filtering: <span style={{ color: 'green' }}>"{filterDesignation}"</span>
            </span>
          )}
        </div>
      ),
      render: (text, record) => record.designation,
      dataIndex: 'designation_id',
      sorter: false,
      width: 120,
    },
    {
      key: 'total_days',
      title: 'Total Days',
      dataIndex: 'total_days',
      render: (text, record) => record.total_days,
    },
    // {
    //   key: 'total_payable_days',
    //   title: 'Payable Days',
    //   dataIndex: 'payable_days',
    //   render: (text, record) => record.total_days,
    // },
    {
      key: 'total_present',
      title: 'Presents',
      dataIndex: 'total_presents',
      render: (text, record) =>
        editableField.rowId === record.employee_id && editableField.field === 'total_presents' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)} // Update the editable value
            onBlur={handleSaveField} // Save on blur
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField() // Save on Enter key
              }
            }}
            autoFocus
            min="0" // Ensure the value is not negative
          />
        ) : (
          <span
            onClick={() =>
              handleEditField(record.employee_id, 'total_presents', record.total_presents)
            }
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_presents ?? 0}
          </span>
        ),
    },
    {
      key: 'total_absents',
      title: 'Absents',
      dataIndex: 'total_absents',
      render: (text, record) =>
        editableField.rowId === record.employee_id && editableField.field === 'total_absents' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)} // Update the editable value
            onBlur={handleSaveField} // Save on blur
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField() // Save on Enter key
              }
            }}
            autoFocus
            min="0" // Ensure the value is not negative
          />
        ) : (
          <span
            onClick={() =>
              handleEditField(record.employee_id, 'total_absents', record.total_absents)
            }
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_absents ?? 0}
          </span>
        ),
    },
    {
      key: 'total_lates',
      title: 'Lates',
      dataIndex: 'total_lates',
      render: (text, record) =>
        editableField.rowId === record.employee_id && editableField.field === 'total_lates' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)} // Update the editable value
            onBlur={handleSaveField} // Save on blur
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField() // Save on Enter key
              }
            }}
            autoFocus
            min="0" // Ensure the value is not negative
          />
        ) : (
          <span
            onClick={() => handleEditField(record.employee_id, 'total_lates', record.total_lates)}
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_lates ?? 0}
          </span>
        ),
    },
    {
      key: 'total_halfdays',
      title: 'Half Days',
      dataIndex: 'total_half_days',
      render: (text, record) =>
        editableField.rowId === record.employee_id && editableField.field === 'total_half_days' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)} // Update the editable value
            onBlur={handleSaveField} // Save on blur
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField() // Save on Enter key
              }
            }}
            autoFocus
            min="0" // Ensure the value is not negative
          />
        ) : (
          <span
            onClick={() =>
              handleEditField(record.employee_id, 'total_half_days', record.total_half_days)
            }
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_half_days ?? 0}
          </span>
        ),
    },
    {
      key: 'total_paid_leaves',
      title: 'Paid Leaves',
      dataIndex: 'total_paid_leaves',
      render: (text, record) =>
        editableField.rowId === record.employee_id &&
          editableField.field === 'total_paid_leaves' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)} // Update the editable value
            onBlur={handleSaveField} // Save on blur
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField() // Save on Enter key
              }
            }}
            autoFocus
            min="0" // Ensure the value is not negative
          />
        ) : (
          <span
            onClick={() =>
              handleEditField(record.employee_id, 'total_paid_leaves', record.total_paid_leaves)
            }
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_paid_leaves ?? 0}
          </span>
        ),
    },

    {
      key: 'total_unpaid_leaves',
      title: 'Unpaid Leaves',
      dataIndex: 'total_unpaid_leaves',
      render: (text, record) =>
        editableField.rowId === record.employee_id &&
          editableField.field === 'total_unpaid_leaves' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)} // Update the editable value
            onBlur={handleSaveField} // Save on blur
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField() // Save on Enter key
              }
            }}
            autoFocus
            min="0" // Ensure the value is not negative
          />
        ) : (
          <span
            onClick={() =>
              handleEditField(record.employee_id, 'total_unpaid_leaves', record.total_unpaid_leaves)
            }
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_unpaid_leaves ?? 0}
          </span>
        ),
    },

    {
      key: 'total_public_holidays',
      title: 'Public Holidays',
      dataIndex: 'total_public_holidays',
      render: (text, record) =>
        editableField.rowId === record.employee_id &&
          editableField.field === 'total_public_holidays' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)}
            onBlur={handleSaveField}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField()
              }
            }}
            autoFocus
            min="0"
          />
        ) : (
          <span
            onClick={() =>
              handleEditField(
                record.employee_id,
                'total_public_holidays',
                record.total_public_holidays,
              )
            }
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_public_holidays ?? 0}
          </span>
        ),
    },
    {
      key: 'total_weekly_holidays',
      title: 'Weekly Holidays',
      dataIndex: 'total_weekly_holidays',
      render: (text, record) =>
        editableField.rowId === record.employee_id &&
          editableField.field === 'total_weekly_holidays' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)}
            onBlur={handleSaveField}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField()
              }
            }}
            autoFocus
            min="0"
          />
        ) : (
          <span
            onClick={() =>
              handleEditField(
                record.employee_id,
                'total_weekly_holidays',
                record.total_weekly_holidays,
              )
            }
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_weekly_holidays ?? 0}
          </span>
        ),
    },
    {
      key: 'total_working_hours',
      title: 'Working Hours',
      dataIndex: 'total_working_hours',
      render: (text, record) =>
        editableField.rowId === record.employee_id &&
          editableField.field === 'total_working_hours' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)}
            onBlur={handleSaveField}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField()
              }
            }}
            autoFocus
            min="0"
          />
        ) : (
          <span
            onClick={() =>
              handleEditField(record.employee_id, 'total_working_hours', record.total_working_hours)
            }
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_working_hours ?? 0}
          </span>
        ),
    },
    {
      key: 'total_overtime_hours',
      title: 'Overtime Hours',
      dataIndex: 'total_overtime_hours',
      render: (text, record) =>
        editableField.rowId === record.employee_id &&
          editableField.field === 'total_overtime_hours' ? (
          <input
            type="number"
            value={editableValue}
            onChange={(e) => setEditableValue(e.target.value)}
            onBlur={handleSaveField}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                handleSaveField()
              }
            }}
            autoFocus
            min="0"
          />
        ) : (
          <span
            onClick={() =>
              handleEditField(record.employee_id, 'total_overtime_hours', record.total_overtime_hours)
            }
            style={{ cursor: 'pointer', display: 'inline-block', minWidth: '40px' }}
          >
            {record.total_overtime_hours ?? 0}
          </span>
        ),
    },
    {
      key: 'remarks',
      title: 'Remarks',
      dataIndex: 'remarks',
      render: (text) => (
        <span style={{ color: 'red' }}>{text}</span>
      )
    }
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
                  // disabledDates={disableFromDates}
                  />
                  {errors.fromDate && <small className="text-danger">{errors.fromDate}</small>}
                </CCol>

                <CCol md={3}>
                  <label>To</label>
                  <WidgetDatePicker
                    value={filterToDate}
                    setDate={setFilterToDate}
                    placeholder="Select To Date"
                    // disabledDates={disableToDates}
                    disabled={!filterFromDate} // Disable until a "From Date" is selected
                  />
                  {errors.toDate && <small className="text-danger">{errors.toDate}</small>}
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
                    {errors.branch && <small className="text-danger">{errors.branch}</small>}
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
                    {errors.department && (
                      <small className="text-danger">{errors.department}</small>
                    )}
                  </div>
                </CCol>

                {/* <CCol md={3}>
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
                  </div>
                </CCol> */}

                <CCol md={12} className="mt-4">
                  <div className="form-group">
                    <CButton
                      color="primary"
                      onClick={() => getData()}
                      style={{ marginLeft: '0%', marginTop: '10px', }}
                    >
                      Search
                    </CButton>
                  </div>
                </CCol>
              </CRow>
              <br />

              {/* Button Positioned Above Table */}
              <CRow className="mb-3">
                <CCol md={12} className="text-end">
                  {' '}
                  {/* Changed from text-start to text-end */}
                  <CButton
                    color="primary"
                    variant="outline"
                    className="btn btn-primary text-white btn-sm" // Fixed incorrect className usage
                    onClick={processSelectedRows}
                    disabled={isLoading}
                  >
                    Process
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
                dataSource={filteredData}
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
