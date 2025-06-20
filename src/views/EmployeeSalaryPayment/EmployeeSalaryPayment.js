import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CInputGroup, CButton } from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'
import "./style.css";
import { wtFormatRoundedValue, wtFormatMoneyRoundData, wtRoundValue } from 'src/helpers/commons/utils'
import Loading from 'src/helpers/commons/loader'
import { useDownloadExcel } from 'react-export-table-to-excel'
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import { EmployeeSalaryPaymentModel, EMPLOYEE_SALARY_PAYMENT_METHOD_DROPDOWN_OPTIONS, EMPLOYEE_SALARY_PAYMENT_METHOD_NAME, EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE } from 'src/models/employee-salary-payment'
import { DatePicker } from 'antd'
import WidgetChequeSelector from 'src/widgets/Selectors/WidgetChequeSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import { cilTrash } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import DataTable from 'src/widgets/DataTables/DataTable'
import WidgetDesignationSelector from 'src/widgets/Selectors/WidgetDesignationSelector'

export default function EmployeeSalaryPayment() {
  const [data, setData] = useState(null)
  const [months, setMonths] = useState([])
  const [years, setYears] = useState([])
  const [model, setModel] = useState(EmployeeSalaryPaymentModel)
  const [bankAccounts, setBankAccounts] = useState([])
  const [Designation, setDesignation] = useState([])

  const [isLoading, setIsLoading] = useState(false)
  const [isDisabled, setisDisabled] = useState(false)
  const tableRef = useRef(null)
  const [cheques, setCheques] = useState([])

  const Base = new BaseListing('employee_payrolls')

  // const onChecked = (index, value) => {
  //   const record = { ...model };
  //   record['employee_salary_payment_details'][index]['is_checked'] = value;
  //   setModel(record)
  // };

  // const selectAll = (value) => {
  //   const record = { ...model };
  //   record.employee_salary_payment_details.map((item) => item.is_checked = value)
  //   setModel(record)
  // }

  const getData = () => {
    setIsLoading(true)
    wtApiCall('employee_salary_payment_data',
      {
        designation_id: model.designation_id,
        month: model.month,
        year: model.year,
      },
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
    const updatedDetails = [...model.employee_salary_payment_details];
    updatedDetails.splice(index, 1);
    const updatedModel = {
      ...model,
      employee_salary_payment_details: updatedDetails
    };
    setModel(updatedModel);
  }


  const save = () => {
    if (model.employee_salary_payment_details.length !== 0) {
      setIsLoading(true)
      setisDisabled(true)
      wtApiCall('employee_salary_payments',
        { data: JSON.stringify(model) },
        "POST",
        (response) => {
          lzNotifySuccessMessage(response.data)
          setIsLoading(false)
          setisDisabled(false)
          getData()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error);
          setIsLoading(false)
          setisDisabled(false)
        }
      )
    } else {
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
      if (val.value !== 0) {
        Base.dropdownData('cheques', { bank_account_id: val.value }, [setCheques], 1,)
      } else {
        setCheques([])
      }
    }
    if (key === 'designation_id') {
      record.designation_id = val.value;
      record.designation.name = val.label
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
    }

    setModel(record)
  }
  const copytoAllDate = (index) => {
    let record = { ...model };

    const cheque_date = record.employee_salary_payment_details[index].cheque_date;

    record.employee_salary_payment_details = record.employee_salary_payment_details.map(item => ({
      ...item,
      cheque_date: cheque_date
    }));

    setModel(record);
  };




  const employee_salary_payment_details = model?.employee_salary_payment_details || [];
  const payment_method = model?.payment_method || 0;

  const columns = [
    {
      title: 'S#',
      key: 'index',
      render: (text, record, index) => index + 1,
      fixed: 'left',
      width: 50
    },
    {
      title: 'Id',
      dataIndex: 'employee_id',
      key: 'employee_id',
      fixed: 'left',
      width: 50
    },
    {
      title: 'Employee',
      render: (text, record) => record.employee.full_name,
      key: 'employee_name',
      fixed: 'left',
      width: 150
    },
    {
      title: 'Designation',
      render: (text, record) => record.employee.designation.name,
      key: 'designation',
      fixed: 'left',
      width: 150
    },
    {
      title: 'Basic Salary',
      dataIndex: 'basic_salary',
      key: 'basic_salary',
      width: 100
    },
    {
      title: 'Salary Payable',
      render: (text, record) => wtFormatRoundedValue(record.salary_payable, "PKR", false, 0),
      key: 'salary_payable',
      width: 100
    },
    {
      title: 'Allowance Payable',
      render: (text, record) => wtFormatRoundedValue(record.allowance_payable, "PKR", false, 0),
      key: 'allowance_payable',
      width: 100
    },

    ...(payment_method === EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE ? [
      {
        title: 'Cheque No',
        render: (text, record, index) => (
          <WidgetChequeSelector
            value={record.cheque_book_detail_id}
            selectedValue={record.cheque_book_detail_id}
            placeholder="Cheque no"
            onChange={(values) => changeDetailValues('cheque_book_detail_id', values, index)}
            reloadDropdownData={() =>
              Base.dropdownData('cheques', { bank_account_id: model.bank_account_id }, [setCheques], 1,)}
            // viewOnly={viewOnly}
            cheques={cheques}
            size={'sm'}
          />
        ),
        key: 'cheque_no',
        width: 200
      },
      {
        title: (
          <div>
            Cheque Date
            <span style={{ color: 'blue', cursor: 'pointer' }} onClick={() => copytoAllDate(0)}>&nbsp;&nbsp;(Copy to all)</span>
          </div>
        ),
        render: (text, record, index) => (
          <WidgetDatePicker
            setDate={(date) => changeDetailValues("cheque_date", date, index)}
            size={'medium'}
            value={record.cheque_date}
            style={{ width: '100%' }}
            placeholder={"Cheque Date"}
            disabled={false}
            getPopupContainer={trigger => document.body}
          />
        ),
        key: 'cheque_date',
        width: 150

      }
    ] : []),
    ...(data?.employee_salary_deduction_types?.map(deduction_type => ({
      title: deduction_type.name,
      render: (text, record) => {
        const deduction = record.salary_deductions.find(d => d.deduction_type_id === deduction_type.id);
        return deduction ? deduction.amount : 0;
      },
      key: `deduction_${deduction_type.id}`,
      width: 100
    })) || []),
    {
      title: 'Gross Salary',
      render: (text, record) => (
        <span style={{ color: "blue" }}>{wtFormatRoundedValue(record.gross_salary, "PKR", false, 0)}</span>
      ),
      key: 'gross_salary',
      width: 100
    },
    {
      title: 'Loan Deduction',
      render: (text, record) => <span style={{ color: "red" }}>{wtFormatRoundedValue(record.loan_deduction, "PKR", false, 0)}</span>,
      key: 'loan_deduction',
      width: 100
    },
    {
      title: 'Deduction Amount',
      render: (text, record) => <span style={{ color: "red" }}>{wtFormatRoundedValue(record.deduction_amount, "PKR", false, 0)}</span>,
      key: 'deduction_amount',
      width: 100
    },
    {
      title: 'Amount Paying',
      fixed: 'right',
      render: (text, record) => <span style={{ color: "green" }}>{wtFormatRoundedValue(record.amount_paying, "PKR", false, 0)}</span>,
      key: 'amount_paying',
      width: 100
    },
    {
      title: 'Action',
      fixed: 'right',
      key: 'actions',
      width: 50,
      render: (text, record, index) => (
        Base.hasRights("Delete Employee Salary Payment") && (
          <CButton
            color="danger"
            className="text-white btn-sm"
            shape="rounded-pill"
            onClick={() => handleRemove(index)}
            title="Remove"
          >
            <CIcon icon={cilTrash} />
          </CButton>
        )
      )
    }

  ];

  const getTotalAmountPaying = () => {
    const record = [...employee_salary_payment_details]
    var total = 0;
    if (record.length === 0) {
      return total
    }
    record.map((item) => (total += item.amount_paying))

    return total
  }

  useEffect(() => {
    Base.dropdownData("bank_accounts,processed_attendance_months,processed_attendance_years,designations", {}, [setBankAccounts, setMonths, setYears, setDesignation], 1)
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
                      displayValue={EMPLOYEE_SALARY_PAYMENT_METHOD_NAME[payment_method]}
                      options={EMPLOYEE_SALARY_PAYMENT_METHOD_DROPDOWN_OPTIONS}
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
                <CCol md={3}>
                  <CInputGroup>
                    <label>Designation</label>
                    <WidgetDesignationSelector
                      designations={Designation}
                      displayValue={model.designation.name}
                      value={model.designation_id}
                      placeholder="Select Designation"
                      onChange={(values) => changeValues('designation_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('designations', {}, [setDesignation], 1)
                      }
                    />
                  </CInputGroup>
                </CCol>
                <CCol md="1">
                  <CButton color='primary' style={{ marginTop: '40%' }} onClick={() => getData()}>Search</CButton>
                </CCol>
              </CRow>
              {Base.hasRights("Process Employee Salary Payment") && (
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

              <br />
              <br />
              <DataTable
                data={employee_salary_payment_details}
                columns={columns}
                isLoading={isLoading}
                pagination={false}
                scroll={{ x: 'max-content', y: 1000 }}
                title={() => (
                  <div style={{ textAlign: "right" }}>
                    <h6 style={{ marginBottom: 0 }}>Total Amount Paying: {wtFormatMoneyRoundData(getTotalAmountPaying(), "PKR")}</h6>
                  </div>
                )}

              />

            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
