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
import {
  PAID_THROUGH_CHEQUE,
  PAID_THROUGH_DROPDOWN_OPTIONS,
  PAID_THROUGH_NAMES,
  STATUS_APPROVED,
  STATUS_CANCELLED,
  STATUS_JUST_PLACED,
  STATUS_POSTED,
  VOUCHER_TYPE_BANK_PAYMENT_VOUCHER,
  VOUCHER_TYPE_BANK_RECEIPT_VOUCHER,
  VOUCHER_TYPE_CASH_PAYMENT_VOUCHER,
  VOUCHER_TYPE_CASH_RECEIPT_VOUCHER,
  VOUCHER_TYPE_DROPDOWN_OPTIONS,
  VOUCHER_TYPE_JOURNAL_VOUCHER,
} from 'src/models/salary-payments'

export default function EmployeeSalaryExpenses() {
  const [data, setData] = useState(null)
  const [months, setMonths] = useState([])
  const [years, setYears] = useState([])
  const [bankAccounts, setBankAccounts] = useState([])


  const [selectedMonth, setSelectedMonth] = useState("")
  const [selectedYear, setSelectedYear] = useState("")
  const [selectedBankAccount, setBankAccount] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const tableRef = useRef(null)
  const [PaidThrough, setPaidThrough] = useState(1)
  const [entryTypeId, setentryTypeId] = useState(null)

  const Base = new BaseListing('employee_payrolls')

  // const changeValues = (index, key, value) => {
  //   const record = [...data];
  //   record[index][key] = value
  //   const overtime_rate = parseFloat(record[index].overtime_rate ? record[index].overtime_rate : 0);
  //   const basic_salary = parseFloat(record[index].basic_salary ? record[index].basic_salary : 0);
  //   const total_days = parseFloat(record[index].total_days ? record[index].total_days : 0);
  //   const total_overtime_days = parseFloat(record[index].total_overtime_days ? record[index].total_overtime_days : 0);
  //   const deduction_days = parseFloat(record[index].deduction_days ? record[index].deduction_days : 0);
  //   const total_unpaid_leaves = parseFloat(record[index].total_unpaid_leaves ? record[index].total_unpaid_leaves : 0);
  //   // const deduction_amount = parseFloat(record[index].deduction_amount ? record[index].deduction_amount : 0);
  //   const allowance_amount_payable = parseFloat(record[index].allowance_amount_payable ? record[index].allowance_amount_payable : 0);
  //   const per_day_salary = basic_salary / total_days;

  //   const overtime_amount = total_overtime_days * per_day_salary;
  //   const leave_deduction = total_unpaid_leaves * per_day_salary
  //   const deduction_amount = deduction_days * per_day_salary;

  //   const salary_payable = basic_salary + overtime_amount - deduction_amount;
  //   const gross_salary = salary_payable + allowance_amount_payable;


  //   record[index]['salary_payable'] = salary_payable
  //   record[index]['gross_salary'] = gross_salary
  //   record[index]['overtime_amount'] = overtime_amount
  //   record[index]['leave_deduction'] = leave_deduction
  //   record[index]['deduction_amount'] = deduction_amount
  //   setData(record)
  // }

  const onChecked = (index, value) => {
    // Ensure `data` and `data.expense_data` are defined before proceeding
    if (!data || !Array.isArray(data.expense_data)) return;

    const updatedExpenseData = [...data.expense_data];
    updatedExpenseData[index] = {
      ...updatedExpenseData[index],
      is_checked: value
    };
    setData(prevData => ({
      ...prevData,
      expense_data: updatedExpenseData
    }));
  };


  const selectAll = (value) => {
    const record = [...data]
    record.expense_data.map((item, index) => item.is_checked = value)
    setData(record)
  }

  const getData = () => {
    setIsLoading(true)
    wtApiCall('employee_salary_payments',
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
    filename: 'Employee Salary Expense Draft',
    sheet: 'sheet',
  })

  const save = () => {
    const record = data.expense_data.filter((item) => item.is_checked === true)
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


  const changeValues = (key, val) => {
    if (key === 'paid_through') {
      setPaidThrough(val.value)
      if (val.value === 0) {
        // setChequeBookDetailId(0)
        // setChequeBookDetailName("")
        // setChequeNo("")
        // setChequeDate(currentDate())
      }
      // if (val.value === 1) {
      //   alert("dsa")
      // }
    }
    if (key === 'bank_account_id') {
      const id = val.value
      setentryTypeId(val.value)
      setEntryTypeName(val.label)
      if (val.value !== 0) {
        getGLBankAccount(id)
      } else {
        let record = [...paymentDetails]
        record.splice(0, 1)
        console.log(record)
        setPaymentDetails(record)
      }
    }
  }

  useEffect(() => {

    Base.dropdownData("bank_accounts,attendance_months,attendance_years", {}, [setBankAccounts, setMonths, setYears], 1)
  }, [])
  return (
    <>
      <EmployeeSalaryExpenseTabs tab_id={3} />

      <CRow>
        <CCol>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Salary Payment</CCardTitle>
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
                <CCol md={3}>
                  <CInputGroup>
                    <label>Paid Through</label>
                    <WidgetSelector
                      selectedValue={PaidThrough}
                      displayValue={PAID_THROUGH_NAMES[PaidThrough]}
                      options={PAID_THROUGH_DROPDOWN_OPTIONS}
                      // viewOnly={viewOnly}
                      showCloudIcon={false}
                      onChange={(values) => changeValues('paid_through', values)}
                    />
                    {/* {errors.paid_through && <ErrorMessage messages={errors.paid_through} />} */}
                  </CInputGroup>
                </CCol>
                <CCol md={3}>
                  <CInputGroup>
                    <label>Bank Account</label>
                    <WidgetSelector
                      options={bankAccounts}
                      selectedValue={selectedBankAccount}
                      onChange={(val) => setBankAccount(val.value)}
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
                <>
                  {data !== null && (
                    <div className='items-div'>
                      <table className='items-table-sales-order table table-sm header-fixed'>
                        <thead>
                          <tr>
                            <th style={{ width: '1%' }}><input type="checkbox" onChange={(ev) => selectAll(ev.target.checked)} /></th>
                            <th style={{ width: '1%' }}>S#</th>
                            <th style={{ width: '1%' }}>ID</th>
                            <th style={{ width: '5%' }}>Employee</th>
                            <th style={{ width: '3%' }}>Basic Salary</th>
                            <th style={{ width: '3%' }}>Salary/Day</th>
                            <th style={{ width: '3%' }}>Overtime Amount</th>
                            {data.employee_salary_deduction_types.map((items, index) =>
                              <th style={{ width: '5%' }} key={index} >
                                {items.name}
                              </th>
                            )}
                            <th style={{ width: '3%' }}>Unpaid Leave Deduction Amount</th>
                            <th style={{ width: '3%' }}>Deduction Amount</th>
                            <th style={{ width: '4%' }}>Salary Payable</th>
                            <th style={{ width: '4%' }}>Allowance Payable</th>
                            <th style={{ width: '4%' }}>Gross Salary</th>
                            <th style={{ width: '3%' }}>Processed By</th>
                            <th style={{ width: '3%' }}>Processed at</th>
                          </tr>
                        </thead>
                        <tbody>
                          {data && data.expense_data && Array.isArray(data.expense_data) ? (
                            data.expense_data.map((item, index) =>
                              <tr key={index}>
                                <td><input type="checkbox" checked={item.is_checked} onChange={(ev) => onChecked(index, ev.target.checked)} /></td>
                                <td style={{ fontSize: 14 }}>{index + 1}</td>
                                <td style={{ fontSize: 14 }}>{item.employee_id}</td>
                                <td style={{ fontSize: 14 }}>{item.employee.full_name}</td>
                                <td style={{ fontSize: 14 }}>{item.basic_salary}</td>
                                <td style={{ fontSize: 14 }}>{item.salary_per_day}</td>
                                <td style={{ fontSize: 14 }}>{item.overtime_amount}</td>
                                {data.employee_salary_deduction_types && Array.isArray(data.employee_salary_deduction_types) ? (
                                  data.employee_salary_deduction_types.map((deduction_type) => {
                                    const deduction = item.salary_deductions.find(
                                      (d) => d.deduction_type_id === deduction_type.id
                                    );

                                    return (
                                      <td key={deduction_type.id}>
                                        {deduction ? deduction.amount : 0}
                                      </td>
                                    );
                                  })
                                ) : null}
                                <td style={{ fontSize: 14 }}>{item.leave_deduction}</td>
                                <td style={{ fontSize: 14 }}>{item.deduction_amount}</td>
                                <td style={{ fontSize: 14, color: 'green' }}>{wtFormatRoundedValue(item.salary_payable, "PKR", false, 0)}</td>
                                <td style={{ fontSize: 14, color: 'red' }}>{wtFormatRoundedValue(item.allowance_payable, "PKR", false, 0)}</td>
                                <td style={{ fontSize: 14, color: 'blue' }}>{wtFormatRoundedValue(item.gross_salary, "PKR", false, 0)}</td>
                                <td style={{ fontSize: 14 }}>{item.created_by_id}</td>
                                <td style={{ fontSize: 14 }}>{item.created_at}</td>
                              </tr>
                            )
                          ) : (
                            <tr>
                              <td colSpan={(data.employee_salary_deduction_types ? data.employee_salary_deduction_types.length : 0) + 12}>No data available</td>
                            </tr>
                          )}
                        </tbody>
                      </table>

                      {/* 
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
                  </table> */}
                    </div>
                  )}
                </>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
