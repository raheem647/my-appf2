import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CInputGroup, CButton } from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import "./style.css";
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import Loading from 'src/helpers/commons/loader'
import { useDownloadExcel } from 'react-export-table-to-excel'
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'


export default function EmployeeSalaryExpenses() {
  const [data, setData] = useState([])
  const [months, setMonths] = useState([])
  const [years, setYears] = useState([])
  const [selectedMonth, setSelectedMonth] = useState("")
  const [selectedYear, setSelectedYear] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const tableRef = useRef(null)
  const Base = new BaseListing('employee_payrolls')

  const changeValues = (index, key, value) => {
    const record = [...data];
    record[index][key] = value
    const total_absents = parseFloat(record[index].total_absents ? record[index].total_absents : 0);
    const overtime_rate = parseFloat(record[index].overtime_rate ? record[index].overtime_rate : 0);
    const basic_salary = parseFloat(record[index].basic_salary ? record[index].basic_salary : 0);
    const total_days = parseFloat(record[index].total_days ? record[index].total_days : 0);
    const total_overtime_days = parseFloat(record[index].total_overtime_days ? record[index].total_overtime_days : 0);
    const total_unpaid_leaves = parseFloat(record[index].total_unpaid_leaves ? record[index].total_unpaid_leaves : 0);
    // const deduction_amount = parseFloat(record[index].deduction_amount ? record[index].deduction_amount : 0);
    const allowance_amount_payable = parseFloat(record[index].allowance_amount_payable ? record[index].allowance_amount_payable : 0);
    const per_day_salary = basic_salary / total_days;

    const deduction_days = total_absents + total_unpaid_leaves;
    const overtime_amount = total_overtime_days * per_day_salary;
    const leave_deduction = total_unpaid_leaves * per_day_salary
    const deduction_amount = deduction_days * per_day_salary;

    const salary_payable = basic_salary + overtime_amount - deduction_amount;
    const gross_salary = salary_payable + allowance_amount_payable;


    record[index]['salary_payable'] = salary_payable
    record[index]['gross_salary'] = gross_salary
    record[index]['overtime_amount'] = overtime_amount
    record[index]['leave_deduction'] = leave_deduction
    record[index]['deduction_amount'] = deduction_amount
    record[index]['deduction_days'] = deduction_days
    setData(record)
  }

  const onChecked = (index, value) => {
    const record = [...data]
    record[index].is_checked = value
    setData(record)
  }

  const selectAll = (value) => {
    const record = [...data]
    record.map((item, index) => item.is_checked = value)
    setData(record)
  }

  const getData = () => {
    setIsLoading(true)
    wtApiCall('employee_processed_attendances',
      {
        month: selectedMonth,
        year: selectedYear
      },
      "GET",
      (response) => {
        setData(response.data)
        setIsLoading(false)
      },
      (error) => {
        setIsLoading(false)
        lzNotifyErrorMessageFromResult(error)
      }
    )
  }

  const { onDownload } = useDownloadExcel({
    currentTableRef: tableRef.current,
    filename: 'Payroll Draft',
    sheet: 'sheet',
  })

  const save = () => {
    const record = data.filter((item) => item.is_checked === true)
    if (record.length === 0) {
      alert("Please select a record.")
    }
    else {
      wtApiCall('employee_salary_expenses',
        {
          data: JSON.stringify(record)
        },
        "POST",
        (response) => {
          lzNotifySuccessMessage(response.data)
          getData()
        },
        (error) => {
          console.log(error)
          lzNotifyErrorMessageFromResult(error);
        }
      )
    }
  }

  useEffect(() => {
    Base.dropdownData("attendance_months,attendance_years", {}, [setMonths, setYears], 1)
  }, [])
  return (
    <>
      <EmployeeSalaryExpenseTabs tab_id={1} />

      <CRow>
        <CCol>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Salary Expense</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md="3">
                  <CInputGroup>
                    <label htmlFor=" ">Month</label>
                    <WidgetSelector
                      options={months}
                      selectedValue={selectedMonth}
                      onChange={(val) => setSelectedMonth(val.value)}
                    />
                  </CInputGroup>
                </CCol>
                <CCol md="3">
                  <CInputGroup>
                    <label htmlFor=" ">Year</label>
                    <WidgetSelector
                      options={years}
                      selectedValue={selectedYear}
                      onChange={(val) => setSelectedYear(val.value)}
                    />
                  </CInputGroup>
                </CCol>
                <CCol md="1">
                  <CButton color='primary' style={{ marginTop: '40%' }} onClick={() => getData()}>Search</CButton>
                </CCol>
              </CRow>
              <br />
              {Base.hasRights("Export Employee Salary Expense") && (
                <CButton
                  color="success"
                  onClick={onDownload}
                  style={{ float: 'right' }}
                  className="text-white btn-sm"
                >
                  Export
                </CButton>
              )}

              {Base.hasRights("Process Employee Salary Expense") && (

                <CButton
                  color="primary"
                  onClick={save}
                  style={{ float: 'right', marginRight: '1%' }}
                  className="text-white btn-sm"
                >
                  Process
                </CButton>
              )}
              <br />
              {isLoading ? (Loading) : (
                <div className='items-div'>
                  <table className='items-table-sales-order table table-sm header-fixed'>
                    <thead>
                      <tr>
                        <th style={{ width: '1%' }}><input type="checkbox" onChange={(ev) => selectAll(ev.target.checked)} /></th>
                        <th style={{ width: '1%' }}>S#</th>
                        <th style={{ width: '1%' }}>ID</th>
                        <th style={{ width: '3%' }}>Employee</th>
                        <th style={{ width: '3%' }}>Designation</th>
                        <th style={{ width: '2%' }}>Basic Salary</th>
                        <th style={{ width: '2%' }}>Salary/Day</th>
                        <th style={{ width: '4%' }}>Allowance<br />Name</th>
                        <th style={{ width: '2%' }}>Overtime Days</th>
                        <th style={{ width: '2%' }}>Overtime Amount</th>
                        <th style={{ width: '2%' }}>Absents</th>
                        <th style={{ width: '2%' }}>Unpaid Leaves</th>
                        <th style={{ width: '2%' }}>Leave Deduction</th>
                        <th style={{ width: '2%' }}>Deduction Days</th>
                        <th style={{ width: '2%' }}>Deduction Amount</th>

                        <th style={{ width: '2%' }}>Salary Payable</th>
                        <th style={{ width: '2%' }}>Allowance Payable</th>
                        <th style={{ width: '2%' }}>Gross Salary</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((item, index) =>
                        <tr key={index}>
                          <td><input type="checkbox" checked={item.is_checked} onChange={(ev) => onChecked(index, ev.target.checked)} /></td>
                          <td style={{ fontSize: 14 }}>{index + 1}</td>
                          <td style={{ fontSize: 14 }}>{item.employee_id}</td>
                          <td style={{ fontSize: 14 }}>{item.employee.full_name}</td>
                          <td style={{ fontSize: 14 }}>{item.designation}</td>
                          <td style={{ fontSize: 14 }}>{item.basic_salary}</td>
                          <td><input type="number" disabled value={wtRoundValue(item.per_day_salary)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "per_day_salary", ev.target.value)} /></td>
                          <td style={{ fontSize: 14 }}>{item.allowances.map((allowance) => (
                            <>
                              <span style={{ color: 'blue' }}>{allowance.allowance_type.name}: {allowance.amount}</span>
                              <br />
                            </>
                          ))}</td>

                          <td><input type="number" value={wtRoundValue(item.total_overtime_days)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "total_overtime_days", ev.target.value)} /></td>
                          <td><input type="number" disabled value={wtRoundValue(item.overtime_amount)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "overtime_amount", ev.target.value)} /></td>
                          <td><input type="number" value={wtRoundValue(item.total_absents)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "total_absents", ev.target.value)} /></td>
                          <td><input type="number" value={wtRoundValue(item.total_unpaid_leaves)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "total_unpaid_leaves", ev.target.value)} /></td>
                          <td><input type="number" value={wtRoundValue(item.leave_deduction)} disabled className='form-control form-control-sm' onChange={(ev) => changeValues(index, "leave_deduction", ev.target.value)} /></td>

                          <td><input type="number" disabled value={wtRoundValue(item.deduction_days)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "deduction_days", ev.target.value)} /></td>

                          <td><input type="number" value={wtRoundValue(item.deduction_amount)} disabled className='form-control form-control-sm' onChange={(ev) => changeValues(index, "deduction_amount", ev.target.value)} /></td>

                          <td style={{ fontSize: 14, color: 'green' }}>{wtFormatRoundedValue(item.salary_payable, "PKR", false, 0)}</td>
                          <td style={{ fontSize: 14, color: 'red' }}>{wtFormatRoundedValue(item.allowance_amount_payable, "PKR", false, 0)}</td>
                          <td style={{ fontSize: 14, color: 'blue' }}>{wtFormatRoundedValue(item.gross_salary, "PKR", false, 0)}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>


                  <table style={{ display: 'none' }} ref={tableRef}>
                    <thead>
                      <tr>
                        <th>S#</th>
                        <th>Card No.</th>
                        <th style={{ width: '10%' }}>Employee</th>
                        <th style={{ width: '10%' }}>Job Type</th>
                        <th style={{ width: '5%' }}>Salary / Wage</th>
                        <th style={{ width: '5%' }}>OT Rate</th>
                        <th style={{ width: '5%' }}>Total Days<br />in Month</th>
                        <th style={{ width: '5%' }}>Duty Time</th>
                        <th style={{ width: '5%' }}>Approved Leaves</th>
                        <th style={{ width: '5%' }}>Machine Att</th>
                        <th style={{ width: '5%' }}>Absent</th>
                        <th style={{ width: '5%' }}>Machine OT</th>
                        <th style={{ width: '5%' }}>Att After Deduction</th>
                        <th style={{ width: '5%' }}>Absent After Deduction</th>
                        <th style={{ width: '5%' }}>OT After Deduction</th>
                        <th style={{ width: '5%' }}>OT Amount</th>
                        <th style={{ width: '5%' }}>Late Deduction</th>
                        <th style={{ width: '5%' }}>Half Day Deduction</th>
                        <th style={{ width: '30%' }}>Short Leave Deduction</th>
                        <th style={{ width: '30%' }}>EOBI Deductions</th>
                        <th style={{ width: '30%' }}>Attendance Allowance</th>
                        <th style={{ width: '30%' }}>Incentives</th>
                        <th style={{ width: '30%' }}>Arrears</th>
                        <th style={{ width: '20%' }}>Total Salary</th>
                        <th style={{ width: '20%' }}>Total Deduction Amount</th>
                        <th style={{ width: '20%' }}>Net Salary</th>
                      </tr>
                    </thead>
                    <tbody>
                      {data.map((item, index) =>
                        <tr key={index}>
                          <td>{index + 1}</td>
                          <td>{item.employee.personal_file_no}</td>
                          <td>{item.employee.full_name}</td>
                          <td>{item.job_type}</td>
                          <td>{item.salary}</td>
                          <td>{item.overtime_rate}</td>
                          <td>{item.total_days_in_month}</td>
                          <td>{item.duty_time}</td>
                          <td>{item.total_leaves}</td>
                          <td>{item.total_presents}</td>
                          <td>{item.total_absents}</td>
                          <td>{item.total_overtime_hours}</td>
                          <td>{item.updated_presents}</td>
                          <td>{item.updated_absents}</td>
                          <td>{item.overtime_after_deduction}</td>
                          <td>{item.overtime_amount}</td>
                          <td>{item.lates_deduction}</td>
                          <td>{item.half_day_deduction}</td>
                          <td>{item.short_leave_deduction}</td>
                          <td>{item.eobi_deduction}</td>
                          <td>{item.attendance_allowance}</td>
                          <td>{item.incentives}</td>
                          <td>{item.arrears}</td>
                          <td>{wtFormatRoundedValue(item.total_salary, "", false, 0)}</td>
                          <td>{wtFormatRoundedValue(item.total_deduction_amount, "", false, 0)}</td>
                          <td>{wtFormatRoundedValue(item.net_salary, "", false, 0)}</td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
