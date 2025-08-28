import { CButton, CCard, CCardBody, CCol, CForm, CInputGroup, CRow } from '@coreui/react'
import React, { useEffect, useState, useMemo } from 'react'
import { DatePicker, Table, Select } from 'antd'
const { Option } = Select
import { Link } from 'react-router-dom'
import BaseListing from 'src/BaseListings'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import jsPDF from 'jspdf'
import 'jspdf-autotable'
import moment from 'moment'
import Loading from 'src/helpers/commons/loader'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import { wtRoundNumberToSpecifedDigits, wtFormatMoney, wtRoundValue } from 'src/helpers/commons/utils'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector';
import WidgetDepartmentSelector from 'src/widgets/Selectors/WidgetDepartmentSelector';


export default function EmployeePFSummaryReport() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(false)
  const [branchId, setBranchId] = useState(0)
  const [branchName, setBranchName] = useState('')
  const [departmentId, setDepartmentId] = useState(0)
  const [departmentName, setDepartmentName] = useState('')
  const [branches, setBranches] = useState([])
  const [departments, setDepartments] = useState([])
  const [employees, setEmployees] = useState([])
  const [employeeId, setEmployeeId] = useState('')
  const [employeeName, setEmployeeName] = useState('')
  const [errors, setErrors] = useState([])
  const [reportData, setReportData] = useState([])
  const [dateRange, setDateRange] = useState([])
  const [year, setYear] = useState(null)
  const [month, setMonth] = useState(null)



  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setBranchId(val.value)
      setBranchName(val.label)
    }
    if (key === 'department_id') {
      setDepartmentId(val.value)
      setDepartmentName(val.label)
    }
    if (key === 'employee_id') {
      setEmployeeId(val.value)
      setEmployeeName(val.label)
    }
    if (key === 'year') {
      setYear(val)
    }
    if (key === 'month') {
      setMonth(val)
    }
  }

  const getReportData = () => {
    if (!year) {
      lzNotifyErrorMessageFromResult("Please select Year")
      return
    }

    const fromDate = dateRange[0]
    const toDate = dateRange[1]

    setIsLoading(true)
    wtApiCall(
      'reports/pfsummary_report',
      {
        employee_id: employeeId,
        // from_date: fromDate.format('YYYY-MM-DD'),
        // to_date: toDate.format('YYYY-MM-DD'),
        year: year,
        month: month,
        branch_id: branchId,
        department_id: departmentId
      },
      'get',
      (response) => {
        const { data } = response
        setReportData(data)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setIsLoading(false)
      },
    )
  }

  const totalDeduction = useMemo(() => {
    return reportData.reduce((sum, item) => {
      if (item.deduction && Array.isArray(item.deduction)) {
        const deductionSum = item.deduction.reduce(
          (sub, d) => sub + ((parseFloat(d.amount) || 0) * 1000),
          0
        )
        return sum + deductionSum
      }
      return sum
    }, 0)
  }, [reportData])


  const GrandTotal = useMemo(() => {
    return reportData.reduce((sum, item) => {
      if (item.deduction && Array.isArray(item.deduction)) {
        const deductionSum = item.deduction.reduce(
          (sub, d) => {
            // clean commas and convert to number
            const rawAmount = d.amount ? d.amount.toString().replace(/,/g, '') : 0
            return sub + (parseFloat(rawAmount) * 2)  // double
          },
          0
        )
        return sum + deductionSum
      }
      return sum
    }, 0)
  }, [reportData])
  const columns = [
    {
      title: 'Sr',
      key: 'sr',
      render: (_, __, index) => index + 1,
      width: 60,
    },
    {
      title: 'ID',
      dataIndex: ['employee', 'id'],
      key: 'id',
      render: (value, record) => (
        <Link
          to={`/employee-profile?id=${record.employee_id}&tab=emp_tax`}
          target="_blank"
          style={{ color: 'blue' }}
        >
          {value}
        </Link>
      ),
    },
    {
      title: 'Full Name',
      dataIndex: ['employee', 'full_name'],
      key: 'full_name',
      render: (value, record) => (
        <Link
          to={`/employee-profile?id=${record.employee_id}&tab=emp_tax`}
          target="_blank"
          style={{ color: 'blue' }}
        >
          {value}
        </Link>
      ),
    },
    {
      title: 'Designation',
      dataIndex: ['employee', 'designation', 'name'],
      key: 'designation',
      render: (value) => value || '-',
    },
    {
      title: 'Department',
      dataIndex: ['employee', 'department', 'name'],
      key: 'department',
      render: (value) => value || '-',
    },
    {
      title: 'Employee Contribution',
      dataIndex: 'deduction',
      key: 'deduction_amount',
      align: 'right',
      render: (deductions) =>
        deductions && deductions.length > 0
          ? deductions.map((d, i) => <div key={i}>{d.amount || '-'}</div>)
          : '-',
    },
    {
      title: 'Company Contribution',
      dataIndex: 'deduction',
      key: 'company_amount',
      align: 'right',
      render: (deductions) =>
        deductions && deductions.length > 0
          ? deductions.map((d, i) => <div key={i}>{d.amount || '-'}</div>)
          : '-',
    },
    {
      title: 'Total Amount',
      dataIndex: 'deduction',
      key: 'total_amount',
      align: 'right',
      render: (deductions) =>
        deductions && deductions.length > 0
          ? deductions.map((d, i) => {
            const rawAmount = d.amount ? d.amount.toString().replace(/,/g, '') : null
            return (
              <div key={i}>
                {rawAmount !== null ? (parseFloat(rawAmount) * 2).toFixed(2) : '-'}
              </div>
            )
          })
          : '-',
    }

  ]




  useEffect(() => {
    Base.dropdownData('branches,departments,employees', {}, [setBranches, setDepartments, setEmployees], 1)
  }, [])

  return (
    <>
      <div style={{ padding: '2%' }}>
        <center>
          <h4>Employee PF Summary Report</h4>
        </center>
        <CRow style={{ width: '100%' }}>
          <CCol md={12}>
            <CCard className="card-dark">
              <CCardBody style={{ backgroundColor: '#f7f9fa' }}>
                <br />
                <CForm>
                  <CRow className="align-items-end">
                    {/* Filters label */}
                    <CCol md={1}>
                      <CInputGroup>
                        <label style={{ fontSize: '140%' }}>Filters:</label>
                      </CInputGroup>
                    </CCol>

                    {/* Date Range Picker */}
                    <CCol md={2}>
                      <label>Year *</label>
                      <Select
                        showSearch
                        placeholder="Select Year"
                        value={year || ''}
                        onChange={(val) => changeValues('year', val)}
                        optionFilterProp="children"
                        filterOption={(input, option) =>
                          option.children.toString().toLowerCase().includes(input.toLowerCase())
                        }
                        style={{ width: '100%' }}
                      >
                        {Array.from({ length: 500 }, (_, i) => {
                          const y = moment().year() - i
                          return (
                            <Option key={y} value={y}>
                              {y}
                            </Option>
                          )
                        })}
                      </Select>
                    </CCol>

                    {/* Month Dropdown */}
                    <CCol md={2}>
                      <label>Month</label>
                      <Select
                        showSearch
                        allowClear
                        placeholder="Select Month"
                        value={month || undefined}   // null/undefined se clear kaam karega
                        onChange={(val) => changeValues('month', val)}
                        onClear={() => setMonth(null)}   // clear hone par month reset
                        optionFilterProp="children"
                        filterOption={(input, option) =>
                          option.children.toString().toLowerCase().includes(input.toLowerCase())
                        }
                        style={{ width: '100%' }}
                      >
                        {moment.months().map((m, i) => (
                          <Option key={i + 1} value={i + 1}>
                            {m}
                          </Option>
                        ))}
                      </Select>
                    </CCol>


                    <CCol xs={15} sm={10} md={3}>
                      <label>Branch</label>
                      <WidgetBranchSelector
                        value={branchId}
                        displayValue={branchName}
                        branches={branches}
                        placeholder="Select Branch"
                        onChange={(values) => changeValues('branch_id', values)}
                        reloadDropdownData={() => Base.dropdownData('branches', {}, [setBranches], 1)}
                        showCloudIcon={false}
                      />
                    </CCol>
                    {/* <CCol xs={15} sm={10} md={2}>
                      <label>Department:</label>
                      <WidgetDepartmentSelector
                        value={departmentId}
                        displayValue={departmentName}
                        departments={departments}
                        placeholder="Select Departmrnt"
                        onChange={(values) => changeValues('department_id', values)}
                        reloadDropdownData={() => Base.dropdownData('departments', {}, [setDepartments], 1)}
                        showCloudIcon={false}
                      />
                    </CCol> */}

                    {/* Employee Selector */}
                    <CCol md={3}>
                      <CInputGroup>
                        <label>Employee</label>
                        <WidgetEmployeeSelector
                          employees={employees}
                          displayValue={employeeName}
                          value={employeeId}
                          placeholder="Select Employee"
                          onChange={(values) => changeValues('employee_id', values)}
                          reloadDropdownData={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
                        />
                      </CInputGroup>
                    </CCol>

                    {/* Action Buttons - now properly aligned */}
                    <CCol md={1} className="d-flex align-items-end">
                      <CButton
                        color="primary"
                        onClick={() => getReportData()}
                        style={{ height: 35, marginRight: '5px' }}
                      >
                        Generate Report
                      </CButton>
                    </CCol>
                  </CRow>
                </CForm>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
        <br />
        <br />
        {isLoading ? (
          Loading
        ) : (
          <>
            {reportData.length > 0 ? (
              <Table
                columns={columns}
                dataSource={reportData}
                pagination={false}
                bordered
                size="small"
                rowKey={(record, index) => index}
                style={{ fontFamily: 'Helvetica', fontSize: 12 }}
                summary={() => {
                  return (
                    <Table.Summary.Row>
                      <Table.Summary.Cell index={0} colSpan={5} align="right">
                        <strong>Total PKR</strong>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={5} align="right">
                        <h6 style={{ marginBottom: 0 }}>
                          {wtFormatMoney(totalDeduction, '', true, 2)}
                        </h6>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={6} align="right">
                        <h6 style={{ marginBottom: 0 }}>
                          {wtFormatMoney(totalDeduction, '', true, 2)}
                        </h6>
                      </Table.Summary.Cell>
                      <Table.Summary.Cell index={7} align="right">
                        <h6 style={{ marginBottom: 0 }}>
                          {wtFormatMoney(GrandTotal, '', true, 2)}
                        </h6>
                      </Table.Summary.Cell>
                    </Table.Summary.Row>
                  )
                }}
              />

            ) : (
              <center style={{ fontSize: '19px', fontWeight: 'bold' }}>No record to show...</center>
            )}
          </>
        )}
      </div>
    </>
  )
}
