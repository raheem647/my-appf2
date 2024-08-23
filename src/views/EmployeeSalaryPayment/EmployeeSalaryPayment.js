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
import { EmployeeSalaryPaymentModel, PAYMENT_METHOD_DROPDOWN_OPTIONS, PAYMENT_METHOD_NAME, } from 'src/models/employee-salary-payment'
import { DatePicker } from 'antd'
import WidgetChequeSelector from 'src/widgets/Selectors/WidgetChequeSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import { cilTrash } from '@coreui/icons'
import CIcon from '@coreui/icons-react'

export default function EmployeeSalaryPayment() {
  const [data, setData] = useState(null)
  const [months, setMonths] = useState([])
  const [years, setYears] = useState([])
  const [model, setModel] = useState(EmployeeSalaryPaymentModel)
  const [bankAccounts, setBankAccounts] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const tableRef = useRef(null)
  const [cheques, setCheques] = useState([])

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
    wtApiCall('employee_salary_payment_data',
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
  const handleRemove = (index) => {
    const record = { ...model }
    record.employee_salary_payment_details.splice(index, 1)
    setModel(record)
  }
  const save = () => {
    const record = data.expense_data.filter((item) => item.is_checked === true)
    if (model.employee_salary_payment_details.length != 0) {
      wtApiCall('employee_salary_payments',
        { model },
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
    else{
      alert("Please select at least one record!")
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
      record.bank_account_id = val.value;
      if (val.value != 0) {
        Base.dropdownData('cheques', { bank_account_id: val.value }, [setCheques], 1,)
      }
      else {
        setCheques([])

      }
    }

    setModel(record)
  }

  const changeDetailValues = (key, val, index) => {
    const record = { ...model }

    if (key === 'cheque_book_detail_id') {
      record.employee_salary_payment_details[index]['cheque_book_detail_id'] = val.value
    }
    if (key === 'cheque_date') {

      record.employee_salary_payment_details[index]['cheque_date'] = val
      console.log(record)
    }

    setModel(record)
  }

 

  useEffect(() => {

    Base.dropdownData("bank_accounts,attendance_months,attendance_years", {}, [setBankAccounts, setMonths, setYears], 1)
  }, [])


  const { employee_salary_payment_details, payment_method } = model;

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
                    <label>Payment Method</label>
                    <WidgetSelector
                      selectedValue={payment_method}
                      displayValue={PAYMENT_METHOD_NAME[payment_method]}
                      options={PAYMENT_METHOD_DROPDOWN_OPTIONS}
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
              <br />

              {isLoading ? (Loading) : (
                <>
                  {data !== null && (
                    <div className='items-div'>
                      <table className='items-table-sales-order table table-sm header-fixed'>
                        <thead>
                          <tr>
                            {/* <th style={{ width: '1%' }}><input type="checkbox" onChange={(ev) => selectAll(ev.target.checked)} /></th> */}
                            <th style={{ width: '2%' }}>S#</th>
                            <th style={{ width: '3%' }}>Employee Id</th>
                            <th style={{ width: '6%' }}>Employee</th>
                            <th style={{ width: '3%' }}>Salary Payable</th>
                            <th style={{ width: '3%' }}>Allowance Payable</th>
                            <th style={{ width: '4%' }}>Basic Salary</th>
                            {payment_method === 2 && (
                              <>
                                <th style={{ width: '7%' }}>Cheque No</th>
                                <th style={{ width: '5%' }}>Cheque Date</th>
                              </>
                            )}
                            {data.employee_salary_deduction_types.map((items, index) =>
                              <th style={{ width: '3%' }} key={index} >
                                {items.name}
                              </th>
                            )}
                            <th style={{ width: '4%' }}>Gross Salary</th>
                            <th style={{ width: '5%' }}>Deduction Amount</th>
                            <th style={{ width: '5%' }}>Amount Paying</th>
                            <th style={{ width: '2%' }}></th>

                          </tr>
                        </thead>
                        <tbody>
                          {employee_salary_payment_details && Array.isArray(employee_salary_payment_details) ? (
                            employee_salary_payment_details.map((item, index) =>
                              <tr key={index}>
                                {/* <td><input type="checkbox" checked={item.is_checked} onChange={(ev) => onChecked(index, ev.target.checked)} /></td> */}
                                <td style={{ fontSize: 14 }}>{index + 1}</td>
                                <td style={{ fontSize: 14 }}>{item.employee_id}</td>
                                <td style={{ fontSize: 14 }}>{item.employee.full_name}</td>
                                <td style={{ fontSize: 14, color: 'green' }}>{wtFormatRoundedValue(item.salary_payable, "PKR", false, 0)}</td>
                                <td style={{ fontSize: 14, color: 'red' }}>{wtFormatRoundedValue(item.allowance_payable, "PKR", false, 0)}</td>
                                <td style={{ fontSize: 14 }}>{item.basic_salary}</td>
                                {payment_method === 2 && (
                                  <>
                                    <td style={{ fontSize: 14 }}>
                                      <WidgetChequeSelector
                                        value={item.cheque_book_detail_id}
                                        selectedValue={item.cheque_book_detail_id}
                                        placeholder="Select cheque no"
                                        onChange={(values) => changeDetailValues('cheque_book_detail_id', values, index)}
                                        reloadDropdownData={() =>
                                          Base.dropdownData('cheques', { bank_account_id: model.bank_account_id }, [setCheques], 1,)}
                                        // viewOnly={viewOnly}
                                        cheques={cheques}
                                      />

                                    </td>
                                    <td style={{ fontSize: 14 }}>
                                      <WidgetDatePicker
                                        setDate={(date) => changeDetailValues("cheque_date", date, index)}
                                        size={'medium'}
                                        value={item.cheque_date}
                                        style={{ width: '100%' }}
                                        placeholder={"Select Cheque Date"}
                                        disabled={false}
                                      />
                                    </td>
                                  </>
                                )}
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
                                <td><CButton
                                  color="danger"
                                  className="text-white btn-sm"
                                  shape="rounded-pill"
                                  onClick={() => handleRemove(index)}
                                  title='Remove'
                                >
                                  <CIcon icon={cilTrash} />
                                </CButton></td>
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
