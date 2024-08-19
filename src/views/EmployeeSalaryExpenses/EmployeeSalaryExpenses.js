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

    const job_type = record[index].job_type;
    const duty_time = parseFloat(record[index].duty_time ? record[index].duty_time : 0);
    const overtime_rate = parseFloat(record[index].overtime_rate ? record[index].overtime_rate : 0);
    const salary = parseFloat(record[index].salary ? record[index].salary : 0);
    const eobi_deduction = parseFloat(record[index].eobi_deduction ? record[index].eobi_deduction : 0);
    const total_days_in_month = parseFloat(record[index].total_days_in_month ? record[index].total_days_in_month : 0);
    const per_day_salary = salary / total_days_in_month;
    const attendance_allowance = parseFloat(record[index].attendance_allowance ? record[index].attendance_allowance : 0);
    const incentives = parseFloat(record[index].incentives ? record[index].incentives : 0);
    const arrears = parseFloat(record[index].arrears ? record[index].arrears : 0);
    const updated_absents = parseFloat(record[index].updated_absents ? record[index].updated_absents : 0);


    const total_absents = parseFloat(record[index].total_absents ? record[index].total_absents : 0);
    const total_overtime_hours = parseFloat(record[index].total_overtime_hours ? record[index].total_overtime_hours : 0);


    const lates_deduction = parseFloat(record[index].lates_deduction ? record[index].lates_deduction : 0);
    const half_day_deduction = parseFloat(record[index].half_day_deduction ? record[index].half_day_deduction : 0);
    const short_leave_deduction = parseFloat(record[index].short_leave_deduction ? record[index].short_leave_deduction : 0);


    const overtime_after_deduction = parseFloat(record[index].overtime_after_deduction ? record[index].overtime_after_deduction : 0);
    const overtime_amount = overtime_after_deduction * overtime_rate
    const total_deduction = lates_deduction + half_day_deduction + short_leave_deduction + updated_absents
    let total_deduction_amount = total_deduction * per_day_salary;

    let total_salary = salary + overtime_amount + attendance_allowance + incentives + arrears

    if (job_type === 'Daily Wager' || job_type === 'DAILY WAGER') {
      const total_deduction = lates_deduction + half_day_deduction + short_leave_deduction
      const salary_payable = salary * record[index].updated_presents;
      total_salary = salary_payable + overtime_amount + attendance_allowance + incentives + arrears
      total_deduction_amount = total_deduction * salary
    }

    const net_salary = total_salary - total_deduction_amount - eobi_deduction;

    record[index].per_day_salary = per_day_salary;
    record[index].total_deduction = total_deduction;
    record[index].overtime_amount = overtime_amount;
    record[index].total_deduction_amount = total_deduction_amount;
    record[index].total_salary = total_salary;
    record[index].net_salary = net_salary;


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
    wtApiCall('employee_payrolls',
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
      wtApiCall('employee_payrolls',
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
    <CRow>
      <CCol>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">Payroll</CCardTitle>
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
            {Base.hasRights("Export Employee Payrolls") && (
              <CButton
                color="success"
                onClick={onDownload}
                style={{ float: 'right' }}
                className="text-white btn-sm"
              >
                Export
              </CButton>
            )}

            {Base.hasRights("Process Employee Payrolls") && (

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
                      <th style={{ width: '1%' }}>Card No.</th>
                      <th style={{ width: '5%' }}>Employee</th>
                      <th style={{ width: '5%' }}>Job Type</th>
                      <th style={{ width: '3%' }}>Salary / Wage</th>
                      <th style={{ width: '3%' }}>OT Rate</th>
                      <th style={{ width: '3%' }}>Total Days<br />in Month</th>
                      <th style={{ width: '3%' }}>Duty Time</th>
                      <th style={{ width: '3%' }}>Approved Leaves</th>
                      <th style={{ width: '3%' }}>Machine Att</th>
                      <th style={{ width: '3%' }}>Absent</th>
                      <th style={{ width: '3%' }}>Machine OT</th>
                      <th style={{ width: '3%' }}>Att After Deduction</th>
                      <th style={{ width: '3%' }}>Absent After Deduction</th>
                      <th style={{ width: '3%' }}>OT After Deduction</th>
                      <th style={{ width: '3%' }}>OT Amount</th>
                      <th style={{ width: '3%' }}>Late Deduction</th>
                      <th style={{ width: '3%' }}>Half Day Deduction</th>
                      <th style={{ width: '3%' }}>Short Leave Deduction</th>
                      <th style={{ width: '3%' }}>EOBI Deductions</th>
                      <th style={{ width: '3%' }}>Attendance Allowance</th>
                      <th style={{ width: '3%' }}>Incentives</th>
                      <th style={{ width: '3%' }}>Arrears</th>
                      <th style={{ width: '4%' }}>Total Salary</th>
                      <th style={{ width: '4%' }}>Total Deduction Amount</th>
                      <th style={{ width: '4%' }}>Net Salary</th>
                    </tr>
                  </thead>
                  <tbody>
                    {data.map((item, index) =>
                      <tr key={index}>
                        <td><input type="checkbox" checked={item.is_checked} onChange={(ev) => onChecked(index, ev.target.checked)} /></td>
                        <td style={{ fontSize: 14 }}>{index + 1}</td>
                        <td style={{ fontSize: 14 }}>{item.employee.personal_file_no}</td>
                        <td style={{ fontSize: 14 }}>{item.employee.full_name}</td>
                        <td style={{ fontSize: 14 }}>{item.job_type}</td>
                        <td style={{ fontSize: 14 }}>{item.salary}</td>
                        <td><input type="number" value={wtRoundValue(item.overtime_rate)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "overtime_rate", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.total_days_in_month)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "total_days_in_month", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.duty_time)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "duty_time", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.total_leaves)} disabled className='form-control form-control-sm' onChange={(ev) => changeValues(index, "total_leaves", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.total_presents)} disabled className='form-control form-control-sm' onChange={(ev) => changeValues(index, "total_presents", ev.target.value)} /></td>

                        <td><input type="number" value={wtRoundValue(item.total_absents)} disabled className='form-control form-control-sm' onChange={(ev) => changeValues(index, "total_absents", ev.target.value)} /></td>

                        <td><input type="number" value={wtRoundValue(item.total_overtime_hours)} disabled className='form-control form-control-sm' onChange={(ev) => changeValues(index, "total_overtime_hours", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.updated_presents)} disabled className='form-control form-control-sm' onChange={(ev) => changeValues(index, "updated_presents", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.updated_absents)} disabled className='form-control form-control-sm' onChange={(ev) => changeValues(index, "updated_absents", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.overtime_after_deduction)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "overtime_after_deduction", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.overtime_amount)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "overtime_amount", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.lates_deduction)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "lates_deduction", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.half_day_deduction)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "half_day_deduction", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.short_leave_deduction)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "short_leave_deduction", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.eobi_deduction)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "eobi_deduction", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.attendance_allowance)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "attendance_allowance", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.incentives)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "incentives", ev.target.value)} /></td>
                        <td><input type="number" value={wtRoundValue(item.arrears)} className='form-control form-control-sm' onChange={(ev) => changeValues(index, "arrears", ev.target.value)} /></td>
                        <td style={{ fontSize: 14, color: 'green' }}>{wtFormatRoundedValue(item.total_salary, "PKR", false, 0)}</td>
                        <td style={{ fontSize: 14, color: 'red' }}>{wtFormatRoundedValue(item.total_deduction_amount, "PKR", false, 0)}</td>
                        <td style={{ fontSize: 14, color: 'blue' }}>{wtFormatRoundedValue(item.net_salary, "PKR", false, 0)}</td>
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
  )
}
