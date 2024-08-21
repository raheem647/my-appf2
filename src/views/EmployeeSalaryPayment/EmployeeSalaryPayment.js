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
import { EmployeeSalaryPaymentModel } from 'src/models/employee-salary-payment'
import { PAID_THROUGH_DROPDOWN_OPTIONS, PAID_THROUGH_NAMES } from 'src/models/salary-payments'

export default function EmployeeSalaryPayment() {
  const [data, setData] = useState(null)
  const [months, setMonths] = useState([])
  const [years, setYears] = useState([])
  const [model, setModel] = useState(EmployeeSalaryPaymentModel)
  const [bankAccounts, setBankAccounts] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const tableRef = useRef(null)
  const [PaidThrough, setPaidThrough] = useState(0)
  const Base = new BaseListing('employee_payrolls')
  const onChecked = (index, value) => {
    const record = { ...model };
    record['employee_salary_payment_details'][index]['is_checked'] = value;
    setModel(record)
  };


  const selectAll = (value) => {
    const record = { ...model };
    record.employee_salary_payment_details.map((item) => item.is_checked = value)
    setModel(record)
  }

  const getData = () => {
    setIsLoading(true)
    wtApiCall('employee_salary_payments',
      model,
      "GET",
      (response) => {
        const record = { ...model }
        record.employee_salary_payment_details = [...response.data.expense_data]
        setModel(record)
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
      wtApiCall('employee_salary_payments',
        {
          model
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
    let record = { ...model }

    if (key === 'month') {
      record.month = val.value
    }
    if (key === 'year') {
      record.year = val.value
    }
    if (key === 'payment_method') {
      record.payment_method = val.value
    }
    if (key === 'bank_account_id') {
      record.bank_account_id = val.value
    }
    setModel(record)
  }

  useEffect(() => {

    Base.dropdownData("bank_accounts,attendance_months,attendance_years", {}, [setBankAccounts, setMonths, setYears], 1)
  }, [])


  const { employee_salary_payment_details } = model;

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
                      selectedValue={model.month}
                      onChange={(values) => changeValues("month", values)}
                      viewOnly={false}
                    />
                  </CInputGroup>
                </CCol>
                <CCol md="3">
                  <CInputGroup>
                    <label htmlFor=" ">Year</label>
                    <WidgetSelector
                      options={years}
                      selectedValue={model.year}
                      onChange={(values) => changeValues("year", values)}
                      viewOnly={false}
                    />
                  </CInputGroup>
                </CCol>
                <CCol md={3}>
                  <CInputGroup>
                    <label>Paid Through</label>
                    <WidgetSelector
                      selectedValue={model.payment_method}
                      displayValue={PAID_THROUGH_NAMES[PaidThrough]}
                      options={PAID_THROUGH_DROPDOWN_OPTIONS}
                      showCloudIcon={false}
                      onChange={(values) => changeValues('payment_method', values)}
                    />
                    {/* {errors.paid_through && <ErrorMessage messages={errors.paid_through} />} */}
                  </CInputGroup>
                </CCol>
                <CCol md={3}>
                  <CInputGroup>
                    <label>Bank Account</label>
                    <WidgetSelector
                      options={bankAccounts}
                      selectedValue={model.bank_account_id}
                      onChange={(values) => changeValues('bank_account_id', values)}
                      viewOnly={false}
                    />
                  </CInputGroup>
                </CCol>
                <CCol md="1">
                  <CButton color='primary' style={{ marginTop: '40%' }} onClick={() => getData()}>Search</CButton>
                </CCol>
              </CRow>

              {Base.hasRights("Export Employee Salary Expense") && (
                <CButton
                  color="success"
                  onClick={onDownload}
                  style={{ float: 'right', marginBottom: '5px' }}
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
                            <th style={{ width: '1%' }}>Employee Id</th>
                            <th style={{ width: '5%' }}>Employee</th>
                            <th style={{ width: '4%' }}>Salary Payable</th>
                            <th style={{ width: '4%' }}>Allowance Payable</th>
                            <th style={{ width: '3%' }}>Basic Salary</th>
                            {data.employee_salary_deduction_types.map((items, index) =>
                              <th style={{ width: '5%' }} key={index} >
                                {items.name}
                              </th>
                            )}
                            <th style={{ width: '4%' }}>Gross Salary</th>
                            <th style={{ width: '4%' }}>Deduction Amount</th>
                            <th style={{ width: '4%' }}>Amount Paying</th>
                          </tr>
                        </thead>
                        <tbody>
                          {employee_salary_payment_details && Array.isArray(employee_salary_payment_details) ? (
                            employee_salary_payment_details.map((item, index) =>
                              <tr key={index}>
                                <td><input type="checkbox" checked={item.is_checked} onChange={(ev) => onChecked(index, ev.target.checked)} /></td>
                                <td style={{ fontSize: 14 }}>{index + 1}</td>
                                <td style={{ fontSize: 14 }}>{item.employee_id}</td>
                                <td style={{ fontSize: 14 }}>{item.employee.full_name}</td>
                                <td style={{ fontSize: 14, color: 'green' }}>{wtFormatRoundedValue(item.salary_payable, "PKR", false, 0)}</td>
                                <td style={{ fontSize: 14, color: 'red' }}>{wtFormatRoundedValue(item.allowance_payable, "PKR", false, 0)}</td>
                                <td style={{ fontSize: 14 }}>{item.basic_salary}</td>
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
                                <td style={{ fontSize: 14, color: 'blue' }}>{wtFormatRoundedValue(item.gross_salary, "PKR", false, 0)}</td>
                                <td style={{ fontSize: 14, color: 'blue' }}>{wtFormatRoundedValue(item.deduction_amount, "PKR", false, 0)}</td>
                                <td style={{ fontSize: 14, color: 'blue' }}>{wtFormatRoundedValue(item.amount_paying, "PKR", false, 0)}</td>
                            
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
