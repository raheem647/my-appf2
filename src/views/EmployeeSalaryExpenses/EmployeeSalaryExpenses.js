import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CInputGroup, CButton } from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall, wtApiPostWithContentTypeHandling } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import "./style.css";
import { wtFormatMoneyRoundData, wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import Loading from 'src/helpers/commons/loader'
import { useDownloadExcel } from 'react-export-table-to-excel'
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import DataTable from 'src/widgets/DataTables/DataTable'
import { Input } from 'antd'
import TextArea from 'antd/es/input/TextArea'


export default function EmployeeSalaryExpenses() {
  const [data, setData] = useState([])
  const [months, setMonths] = useState([])
  const [years, setYears] = useState([])
  const [selectedMonth, setSelectedMonth] = useState("")
  const [selectedYear, setSelectedYear] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isDisabled, setisDisabled] = useState(false)
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [totalExpenseAmount, setTotalExpenseAmount] = useState(0);
  const tableRef = useRef(null)
  const Base = new BaseListing('employee_payrolls')

  const onSelectChange = (newSelectedRowKeys, selectedRows) => {
    setSelectedRowKeys(newSelectedRowKeys);
    setSelectedRows(selectedRows)
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
  };

  const changeValues = (index, key, value) => {
    const record = [...data];
    record[index][key] = value
    const total_absents = parseFloat(record[index].total_absents ? record[index].total_absents : 0);
    const overtime_rate = parseFloat(record[index].overtime_rate ? record[index].overtime_rate : 0);
    const basic_salary = parseFloat(record[index].basic_salary ? record[index].basic_salary : 0);
    const payable_days = parseFloat(record[index].payable_days ? record[index].payable_days : 0);
    const total_salary_days = parseFloat(record[index].total_salary_days ? record[index].total_salary_days : 0);
    const total_overtime_days = parseFloat(record[index].total_overtime_days ? record[index].total_overtime_days : 0);
    const total_unpaid_leaves = parseFloat(record[index].total_unpaid_leaves ? record[index].total_unpaid_leaves : 0);
    const late_deduction = parseFloat(record[index].late_deduction ? record[index].late_deduction : 0);
    let half_day_deduction = parseFloat(record[index].half_day_deduction ? record[index].half_day_deduction : 0);
    half_day_deduction = half_day_deduction / 2;
    const leave_adjustment = parseFloat(record[index].leave_adjustment ? record[index].leave_adjustment : 0);
    // const deduction_amount = parseFloat(record[index].deduction_amount ? record[index].deduction_amount : 0);
    const allowance_amount_payable = parseFloat(record[index].allowance_amount_payable ? record[index].allowance_amount_payable : 0);
    const per_day_salary = basic_salary / total_salary_days;

    const deduction_days = (total_absents + total_unpaid_leaves + late_deduction + half_day_deduction) - leave_adjustment;
    const overtime_amount = total_overtime_days * per_day_salary;
    const leave_deduction = total_unpaid_leaves * per_day_salary;
    const late_deduction_amount = late_deduction * per_day_salary;
    const half_day_deduction_amount = half_day_deduction * per_day_salary;
    const absent_deduction_amount = total_absents * per_day_salary;
    const deduction_amount = deduction_days * per_day_salary;

    const salary_payable = (payable_days * per_day_salary) + overtime_amount - deduction_amount;
    const gross_salary = salary_payable + allowance_amount_payable;


    record[index]['per_day_salary'] = per_day_salary
    record[index]['salary_payable'] = salary_payable
    record[index]['gross_salary'] = gross_salary
    record[index]['overtime_amount'] = overtime_amount
    record[index]['leave_deduction'] = leave_deduction
    record[index]['deduction_amount'] = deduction_amount
    record[index]['deduction_days'] = deduction_days
    record[index]['late_deduction_amount'] = late_deduction_amount
    record[index]['half_day_deduction_amount'] = half_day_deduction_amount
    record[index]['absent_deduction_amount'] = absent_deduction_amount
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

  const exportToExcel = () => {
    setIsLoading(true);
    wtApiPostWithContentTypeHandling('employee_salary_expenses/export', { data: data });
    setIsLoading(false);
  }

  const save = () => {
    const record = [...selectedRows]
    if (record.length === 0) {
      alert("Please select a record.")
    }
    else {
      setIsLoading(true)
      setisDisabled(true)
      wtApiCall('employee_salary_expenses',
        {
          data: JSON.stringify(record)
        },
        "POST",
        (response) => {
          lzNotifySuccessMessage(response.data)
          setIsLoading(false)
          setisDisabled(false)
          getData()
        },
        (error) => {
          console.log(error)
          lzNotifyErrorMessageFromResult(error);
          setIsLoading(false)
          setisDisabled(false)
        }
      )
    }
  }
  const copytoAllSalaryPayableDays = (index) => {
    let record = [...data];
    const payable_days = record[index].payable_days;

    record = record.map(item => {
      // Set all rows' payable_days to the selected row's payable_days
      const updatedItem = {
        ...item,
        payable_days: payable_days
      };

      // Recalculate salary_payable and gross_salary for each employee after changing payable_days
      const total_absents = parseFloat(updatedItem.total_absents || 0);
      const overtime_rate = parseFloat(updatedItem.overtime_rate || 0);
      const basic_salary = parseFloat(updatedItem.basic_salary || 0);
      const total_salary_days = parseFloat(updatedItem.total_salary_days || 0);
      const total_overtime_days = parseFloat(updatedItem.total_overtime_days || 0);
      const total_unpaid_leaves = parseFloat(updatedItem.total_unpaid_leaves || 0);
      const late_deduction = parseFloat(updatedItem.late_deduction || 0);
      let half_day_deduction = parseFloat(updatedItem.half_day_deduction || 0);
      half_day_deduction = half_day_deduction / 2;
      const leave_adjustment = parseFloat(updatedItem.leave_adjustment || 0);
      const allowance_amount_payable = parseFloat(updatedItem.allowance_amount_payable || 0);
      const per_day_salary = basic_salary / total_salary_days;

      const deduction_days = (total_absents + total_unpaid_leaves + late_deduction + half_day_deduction) - leave_adjustment;
      const overtime_amount = total_overtime_days * per_day_salary;
      const leave_deduction = total_unpaid_leaves * per_day_salary;
      const deduction_amount = deduction_days * per_day_salary;

      const salary_payable = (updatedItem.payable_days * per_day_salary) + overtime_amount - deduction_amount;
      const gross_salary = salary_payable + allowance_amount_payable;

      // Set updated values in the item
      updatedItem.per_day_salary=per_day_salary
      updatedItem.salary_payable = salary_payable;
      updatedItem.gross_salary = gross_salary;
      updatedItem.overtime_amount = overtime_amount;
      updatedItem.leave_deduction = leave_deduction;
      updatedItem.deduction_amount = deduction_amount;
      updatedItem.deduction_days = deduction_days;

      return updatedItem;
    });

    setData(record);
  };

  const copytoAllTotalDays = (index) => {
    let record = [...data];
    const total_salary_days = record[index].total_salary_days;

    record = record.map(item => {
      // Set all rows' total_salary_days to the selected row's total_salary_days
      const updatedItem = {
        ...item,
        total_salary_days: total_salary_days
      };

      // Recalculate salary_payable and gross_salary for each employee after changing total_salary_days
      const total_absents = parseFloat(updatedItem.total_absents || 0);
      const overtime_rate = parseFloat(updatedItem.overtime_rate || 0);
      const basic_salary = parseFloat(updatedItem.basic_salary || 0);
      const payable_days = parseFloat(updatedItem.payable_days || 0);
      const total_overtime_days = parseFloat(updatedItem.total_overtime_days || 0);
      const total_unpaid_leaves = parseFloat(updatedItem.total_unpaid_leaves || 0);
      const late_deduction = parseFloat(updatedItem.late_deduction || 0);
      let half_day_deduction = parseFloat(updatedItem.half_day_deduction || 0);
      half_day_deduction = half_day_deduction / 2;
      const leave_adjustment = parseFloat(updatedItem.leave_adjustment || 0);
      const allowance_amount_payable = parseFloat(updatedItem.allowance_amount_payable || 0);
      const per_day_salary = basic_salary / total_salary_days;

      const deduction_days = (total_absents + total_unpaid_leaves + late_deduction + half_day_deduction) - leave_adjustment;
      const overtime_amount = total_overtime_days * per_day_salary;
      const leave_deduction = total_unpaid_leaves * per_day_salary;
      const deduction_amount = deduction_days * per_day_salary;

      const salary_payable = (payable_days * per_day_salary) + overtime_amount - deduction_amount;
      const gross_salary = salary_payable + allowance_amount_payable;

      // Set updated values in the item
      updatedItem.salary_payable = salary_payable;
      updatedItem.gross_salary = gross_salary;
      updatedItem.overtime_amount = overtime_amount;
      updatedItem.leave_deduction = leave_deduction;
      updatedItem.deduction_amount = deduction_amount;
      updatedItem.deduction_days = deduction_days;

      return updatedItem;
    });

    setData(record);
  };


  // data Table columns
  const columns = [
    {
      title: 'ID',
      dataIndex: 'employee_id',
      key: 'employee_id',
      fixed: 'left',
      width: 50
    },
    {
      title: 'Name',
      dataIndex: 'employee_id',
      key: 'employee_id',
      render: (text, record) => (record.employee.full_name),
      fixed: 'left',
      width: 150
    },
    {
      title: 'Designation',
      dataIndex: 'designation_id',
      key: 'designation_id',
      render: (text, record) => (record.employee.designation.name),
      fixed: 'left',
      width: 100
    },
    {
      title: 'Basic Salary',
      dataIndex: 'basic_salary',
      key: 'basic_salary',
      render: (text) => (wtFormatMoneyRoundData(text, "", 0)),
      width: 100
    },
    {

      title: (
        <div>
          Total Days<br />
          <span style={{ color: 'blue', cursor: 'pointer' }} onClick={() => copytoAllTotalDays(0)}>&nbsp;&nbsp;(Copy to all)</span>
        </div>
      ),
      dataIndex: 'total_salary_days',
      key: 'total_salary_days',
      render: (text, record, index) => (
        <Input type="number" size='small' value={wtRoundValue(record.total_salary_days)} onChange={(ev) => changeValues(index, "total_salary_days", ev.target.value)} />
      ),
      width: 100
    },
    {
      title: (
        <div>
          Payable Days<br />
          <span style={{ color: 'blue', cursor: 'pointer' }} onClick={() => copytoAllSalaryPayableDays(0)}>&nbsp;&nbsp;(Copy to all)</span>
        </div>
      ),
      dataIndex: 'payable_days',
      key: 'payable_days',
      render: (text, record, index) => (
        <Input type="number" size='small' value={wtRoundValue(record.payable_days)} onChange={(ev) => changeValues(index, "payable_days", ev.target.value)} />
      ),
      width: 120
    },

    {
      title: 'Salary/Day',
      dataIndex: 'per_day_salary',
      key: 'per_day_salary',
      render: (text) => (wtFormatMoneyRoundData(text, "", 0)),
      width: 100
    },
    {
      title: 'Allowances',
      dataIndex: 'allowances',
      key: 'allowances',
      render: (text, record) => record.allowances.map((allowance) => (
        <>
          <span style={{ color: 'blue' }}>{allowance.allowance_type.name}: {allowance.amount}</span>
          <br />
        </>
      )),
      width: 200
    },
    {
      title: 'Overtime Days',
      dataIndex: 'overtime_days',
      key: 'overtime_days',
      render: (text, record, index) => (
        <Input type="number" size='small' placeholder='Enter Overtime Days' value={wtRoundValue(record.total_overtime_days)} onChange={(ev) => changeValues(index, "total_overtime_days", ev.target.value)} />
      ),
      width: 100
    },
    {
      title: 'Overtime Amount',
      dataIndex: 'overtime_amount',
      key: 'overtime_amount',
      render: (text) => (wtFormatMoneyRoundData(text, "", 0)),
      width: 100

    },
    {
      title: 'Absents',
      dataIndex: 'total_absents',
      key: 'total_absents',
      render: (text, record, index) => (
        <Input type="number" size='small' placeholder='Enter Overtime Days' value={wtRoundValue(record.total_absents)} onChange={(ev) => changeValues(index, "total_absents", ev.target.value)} />
      ),
      width: 100
    },
    {
      title: 'Leave Adjustment',
      dataIndex: 'leave_adjustment',
      key: 'leave_adjustment',
      render: (text, record, index) => (
        <Input type="number" size='small' placeholder='Enter Unpaid leaves' value={wtRoundValue(record.leave_adjustment)} onChange={(ev) => changeValues(index, "leave_adjustment", ev.target.value)} />
      ),
      width: 100
    },
    {
      title: 'Late Deduction',
      dataIndex: 'late_deduction',
      key: 'late_deduction',
      render: (text, record, index) => (
        <Input type="number" size='small' placeholder='Enter Unpaid leaves' value={wtRoundValue(record.late_deduction)} onChange={(ev) => changeValues(index, "late_deduction", ev.target.value)} />
      ),
      width: 100
    },
    {
      title: 'Half Day Deduction',
      dataIndex: 'half_day_deduction',
      key: 'half_day_deduction',
      render: (text, record, index) => (
        <Input type='number' size='small' step="0.01" placeholder='Enter Unpaid leaves' value={wtRoundValue(record.half_day_deduction)} onChange={(ev) => changeValues(index, "half_day_deduction", ev.target.value)} />
      ),
      width: 100
    },
    {
      title: 'Leave Deduction',
      dataIndex: 'leave_deduction',
      key: 'leave_deduction',
      render: (text, record, index) => (
        wtFormatMoneyRoundData(record.leave_deduction, "", false)
      ),
      width: 100
    },
    {
      title: 'Deduction Days',
      dataIndex: 'deduction_days',
      key: 'deduction_days',
      render: (text, record, index) => (
        wtRoundValue(record.deduction_days)
      ),
      width: 100
    },
    {
      title: 'Remarks',
      dataIndex: 'remarks',
      key: 'remarks',
      render: (text, record, index) => (
        <TextArea value={record.remarks} onChange={(ev) => changeValues(index, "remarks", ev.target.value)} />
      ),
      width: 200
    },
    {
      title: 'Salary Payable',
      dataIndex: 'salary_payable',
      key: 'salary_payable',
      render: (text, record) => (
        <>
          <span style={{ color: 'blue' }}>{wtFormatMoneyRoundData(record.salary_payable, "", 0)}</span>
          <br />
        </>
      ),
      width: 100
    },
    {
      title: 'Allowance Payable',
      dataIndex: 'allowance_amount_payable',
      key: 'allowance_amount_payable',
      render: (text, record) => (
        <>
          <span style={{ color: 'blue' }}>{wtFormatMoneyRoundData(record.allowance_amount_payable, "", 0)}</span>
          <br />
        </>
      ),
      width: 100
    },
    {
      title: 'Deduction Amount',
      dataIndex: 'deduction_amount',
      key: 'deduction_amount',
      render: (text, record) => (
        <>
          <span style={{ color: 'red' }}>{wtFormatMoneyRoundData(record.deduction_amount, "", 0)}</span>
          <br />
        </>
      ),
      width: 100

    },
    {
      title: 'Gross Salary',
      dataIndex: 'gross_salary',
      key: 'gross_salary',
      fixed: 'right',
      render: (text, record) => (
        <>
          <span style={{ color: 'green' }}>{wtFormatMoneyRoundData(record.gross_salary, "", 0)}</span>
          <br />
        </>
      ),
      width: 100
    },
  ]

  const getTotalAmountPaying = () => {
    const record = [...data]
    var total = 0;
    if (record.length === 0) {
      return total
    }
    record.map((item) => (total += item.gross_salary))

    return total
  }

  useEffect(() => {
    Base.dropdownData("processed_attendance_months,processed_attendance_years", {}, [setMonths, setYears], 1)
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
                  onClick={exportToExcel}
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
                  disabled={isDisabled}
                >
                  Process
                </CButton>
              )}

              <>
                <br />
                <br />
                <DataTable
                  data={data}
                  columns={columns}
                  isLoading={isLoading}
                  pagination={false}
                  scroll={{ x: 'max-content', y: 1000 }}
                  rowSelection={rowSelection}
                  title={() => (
                    <div style={{ textAlign: "right" }}>
                      <h6 style={{ marginBottom: 0 }}>Total Expense: {wtFormatMoneyRoundData(getTotalAmountPaying(), "PKR")}</h6>
                    </div>
                  )}
                />
              </>

            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
