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
import { wtApiCall, } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import { wtRoundNumberToSpecifedDigits, wtFormatMoney, wtRoundValue } from 'src/helpers/commons/utils'
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector';
import WidgetDepartmentSelector from 'src/widgets/Selectors/WidgetDepartmentSelector';
import * as XLSX from "xlsx"
import { saveAs } from "file-saver"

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
  const [reportData, setReportData] = useState([])
  const [year, setYear] = useState(null)
  const [yearTo, setYearTo] = useState(null)
  const [month, setMonth] = useState(null)
  const [monthTo, setMonthTo] = useState(null)
  const [searchMore, setSearchMore] = useState(false)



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
    if (key === 'yearTo') {
      setYearTo(val)
    }
    if (key === 'month') {
      setMonth(val)
    }
    if (key === 'monthTo') {
      setMonthTo(val)
    }
  }

  const getReportData = () => {
    if (!year) {
      lzNotifyErrorMessageFromResult("Please select Year")
      return
    }

    setIsLoading(true)
    wtApiCall(
      'reports/pfsummary_report',
      {
        employee_id: employeeId,
        year: year,
        yearTo: yearTo,
        month: month,
        monthTo: monthTo,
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
            const rawAmount = d.amount ? d.amount.toString().replace(/,/g, '') : 0
            return sub + (parseFloat(rawAmount) * 2)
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


  const exportToExcel = () => {
    if (reportData.length === 0) {
      lzNotifyErrorMessageFromResult("No data available to export")
      return
    }

    const rows = reportData.map((item, index) => {
      const deductionAmounts = item.deduction?.map(d => d.amount).join(", ") || "-"
      const companyAmounts = item.deduction?.map(d => d.amount).join(", ") || "-"
      const totalAmounts = item.deduction?.map(d => {
        const rawAmount = d.amount ? d.amount.toString().replace(/,/g, "") : null
        return rawAmount !== null ? (parseFloat(rawAmount) * 2).toFixed(2) : "-"
      }).join(", ") || "-"

      return {
        Sr: index + 1,
        ID: item.employee?.id || "-",
        "Full Name": item.employee?.full_name || "-",
        Designation: item.employee?.designation?.name || "-",
        Department: item.employee?.department?.name || "-",
        "Employee Contribution": deductionAmounts,
        "Company Contribution": companyAmounts,
        "Total Amount": totalAmounts
      }
    })

    rows.push({
      Sr: "",
      ID: "",
      "Full Name": "",
      Designation: "",
      Department: "TOTAL PKR",
      "Employee Contribution": wtFormatMoney(totalDeduction, "", true, 2),
      "Company Contribution": wtFormatMoney(totalDeduction, "", true, 2),
      "Total Amount": wtFormatMoney(GrandTotal, "", true, 2)
    })

    const worksheet = XLSX.utils.json_to_sheet(rows)
    const workbook = XLSX.utils.book_new()
    XLSX.utils.book_append_sheet(workbook, worksheet, "PF Summary")

    const excelBuffer = XLSX.write(workbook, { bookType: "xlsx", type: "array" })
    const blob = new Blob([excelBuffer], { type: "application/octet-stream" })
    saveAs(blob, `Employee_PF_Summary_${moment().format("YYYYMMDD_HHmmss")}.xlsx`)
  }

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
                    <CCol md={1}>
                      <CInputGroup>
                        <label style={{ fontSize: '140%' }}>Filters:</label>
                      </CInputGroup>
                    </CCol>

                    <CCol md={2} >
                      <label>Year From *</label>
                      <Select
                        showSearch
                        allowClear
                        placeholder="Select Year from"
                        value={year || undefined}
                        onClear={() => setYear(null)}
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
                    <CCol md={2}>
                      <label>Year To</label>
                      <Select
                        showSearch
                        allowClear
                        placeholder="Select Year to"
                        value={yearTo || undefined}
                        onClear={() => setYearTo(null)}
                        onChange={(val) => changeValues('yearTo', val)}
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

                    <CCol md={2}>
                      <label>Month From</label>
                      <Select
                        showSearch
                        allowClear
                        placeholder="Select Month from"
                        value={month || undefined}
                        onChange={(val) => changeValues('month', val)}
                        onClear={() => setMonth(null)}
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
                    <CCol md={2}>
                      <label>Month To</label>
                      <Select
                        showSearch
                        allowClear
                        placeholder="Select Month to"
                        value={monthTo || undefined}
                        onChange={(val) => changeValues('monthTo', val)}
                        onClear={() => setMonthTo(null)}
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

                    <CCol md={3} className="d-flex align-items-end">
                      <CButton
                        onClick={() => getReportData()}
                        style={{ height: 35, backgroundColor: '#1677ff', border: 'none' }}
                      >
                        Search
                      </CButton>
                      <CButton
                        style={{
                          marginTop: 30,
                          marginRight: 5,
                          marginLeft: 5,
                          color: "#fff",
                          backgroundColor: "#E29C06",
                          border: 'none',
                        }}
                        onClick={() => setSearchMore(!searchMore)}
                        disabled={isLoading ? true : false}>
                        {searchMore ? "Less..." : "More..."}
                      </CButton>
                      <CButton
                        style={{
                          marginTop: 30,
                          backgroundColor: "#4BB543",
                          color: "#fff",
                          border: 'none',
                        }}
                        onClick={exportToExcel}
                        disabled={isLoading ? true : false}>
                        Export
                      </CButton>


                    </CCol>
                  </CRow>
                  {searchMore && (
                    <CRow className="mt-5">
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
                      <CCol xs={15} sm={10} md={3}>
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
                      </CCol>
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
                    </CRow>
                  )}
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
