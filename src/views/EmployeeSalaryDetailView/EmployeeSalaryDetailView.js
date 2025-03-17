import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CButton, } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
import "./style.css";
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import RowCount from '../../widgets/DataTables/RowCount'
import DataTable from '../../widgets/DataTables/DataTable'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { EMPLOYEE_SALARY_PAYMENT_METHOD_DROPDOWN_OPTIONS, printSalarySlip, } from 'src/models/employee-salary-payment'
import { cilCash, cilEnvelopeClosed, cilEnvelopeOpen, cilFile, cilTrash } from '@coreui/icons'
import { EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_APPROVED, EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_CANCELLED, EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_JUST_PLACED } from 'src/models/employee-salary-payment-details'
import CIcon from '@coreui/icons-react'
import ChequePrintPDF from 'src/PDF/ChequePrintPDF'
import { wtFormatMoneyRoundData } from 'src/helpers/commons/utils'

export default function EmployeeSalaryExpenses() {
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [data, setData] = useState([])
  const [months, setMonths] = useState([])
  const [years, setYears] = useState([])
  const [selectedMonth, setSelectedMonth] = useState("")
  const [selectedYear, setSelectedYear] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [PaidThrough, setPaidThrough] = useState(1)
  const [currentPage, setCurrentPage] = useState(1)

  const [filterBatchID, setBatchFilterID] = useState('')
  const [filterEmployeeDesignationId, setFilterEmployeeDesignationId] = useState('')
  const [filterEmployeeDesignationName, setFilterEmployeeDesignationName] = useState('')
  const [filterEmployeeBranchId, setFilterEmployeeBranchId] = useState('')
  const [filterEmployeeBranchName, setFilterEmployeeBranchName] = useState('')
  const [filterEmployeeId, setFilterEmployeeId] = useState('')
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [FilterAmountPaying, setFilterAmountPaying] = useState('')
  const [filterMonthYear, setFilterMonthYear] = useState('')
  const [filterPaymentMethodId, setFilterPaymentMethodId] = useState('')
  const [filterPaymentMethodName, setFilterPaymentMethodName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [Cheques, setCheques] = useState('')
  const [FilterChequeNo, setFilterChequeNo] = useState('')
  const [FilterChequeNoId, setFilterChequeNoId] = useState('')
  const [designations, setDesignation] = useState([])
  const [branches, setBranches] = useState([])
  const [employees, setEmployees] = useState([])
  const [Bankdata, setBankData] = useState([])
  const [FilterStatus, setFilterStatus] = useState('')
  const [selectedRows, setSelectedRows] = useState([]);
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);

  const Base = new BaseListing('employee_salary_expenses')




  const STATUS_JUST_PLACED = 1;
  const STATUS_APPROVED = 2;
  const STATUS_CANCELLED = 3;

  const STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
  };

  const STATUS_DROPDOWN_OPTIONS = [
    { value: STATUS_JUST_PLACED, label: STATUS_NAME[STATUS_JUST_PLACED] },
    { value: STATUS_APPROVED, label: STATUS_NAME[STATUS_APPROVED] },
    { value: STATUS_CANCELLED, label: STATUS_NAME[STATUS_CANCELLED] },
  ];

  const onSelectChange = (newSelectedRowKeys, selectedRows) => {
    setSelectedRowKeys(newSelectedRowKeys);
    setSelectedRows(selectedRows)
  };

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    getCheckboxProps: (record) => {
      if (record.status !== EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_APPROVED) {
        return { disabled: true }
      }
    },
  };

  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const SendSalarySlip = () => {
    const records = [...selectedRowKeys]
    if (records.length === 0) {
      alert("Please select a record.")
    }
    else {
      setIsLoading(true)
      wtApiCall(
        'send-salary-slip',
        {
          records: records,
        },
        'post',
        (response) => {
          setIsLoading(false)
          lzNotifySuccessMessage(response.data)
        },
        (error) => {
          setIsLoading(false)
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }


  const handleStatus = (status, id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        '/employee_salary_expenses/' + id, // Make sure this matches your route
        {
          _action: 'status',
          status: status,
          id: id
        },
        'put',
        (response) => {
          lzNotifySuccessMessage(response.data)
          onClose()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }

  const PrintCheque = (id, amount_paying, cheque_date, beneficiary_name) => {
    if (id !== 0) {
      wtApiCall(
        'employee_salary_payment_details/' + id,
        {},
        'get',
        (response) => {
          setBankData(response.bank)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
      const SetPdfData = {
        beneficiaryName: beneficiary_name,
        amount: amount_paying,
        chequeDate: cheque_date,
        beneficiary_name_x: Bankdata.beneficiary_name_x,
        beneficiary_name_y: Bankdata.beneficiary_name_y,
        cheque_date_x: Bankdata.cheque_date_x,
        cheque_date_y: Bankdata.cheque_date_y,
        amount_in_word_x: Bankdata.amount_in_word_x,
        amount_in_word_y: Bankdata.amount_in_word_y,
        amount_x: Bankdata.amount_x,
        amount_y: Bankdata.amount_y
      };
      ChequePrintPDF(SetPdfData);
    }
  }
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall('employee_salary_expenses_detail_view',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        month: selectedMonth,
        year: selectedYear,
        batch_id: filterBatchID,
        designation_id: filterEmployeeDesignationId,
        employee_id: filterEmployeeId,
        branch_id: filterEmployeeBranchId,
        amount_paying: FilterAmountPaying,
        month_year: filterMonthYear,
        payment_method: filterPaymentMethodId,
        cheque_book_detail_id: FilterChequeNoId,
        status: FilterStatus,
      },
      "GET",
      (response) => {
        setData(response.data.data)
        setIsLoading(false)
        setDisplayFromCount(response.data.from)
        setDisplayToCount(response.data.to)
        setTotalRecords(response.data.total)
      },
      (error) => {
        setIsLoading(false)
        lzNotifyErrorMessageFromResult(error)
      }
    )
  }


  const changeValues = (key, val) => {
    if (key === 'payment_method') {
      setFilterPaymentMethodName(val.label)
      setFilterPaymentMethodId(val.value)
    }
    if (key === 'designation_id') {
      setFilterEmployeeDesignationId(val.value)
      setFilterEmployeeDesignationName(val.label)
    }
    if (key === 'branch_id') {
      setFilterEmployeeBranchId(val.value)
      setFilterEmployeeBranchName(val.label)
    }
    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'cheque_book_detail_id') {
      setFilterChequeNoId(val.value)
      setFilterChequeNo(val.label)
    }
    if (key === 'status') {
      setFilterStatus(val.value)
    }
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
  }


  const columns = [
    {
      key: 'batch_id',
      title: () => {
        return (
          <div>
            Batch ID
            {filterBatchID && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBatchID}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'salary_payment_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('batch_id', filterBatchID, setBatchFilterID, getData),
    },
    {
      key: 'month_year',
      title: () => {
        return (
          <div>
            Month
            {filterMonthYear && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterMonthYear}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => monthNames[record.month - 1] + '-' + record.year,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('month_year', filterMonthYear, setFilterMonthYear, getData),
    },


    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee ID
            {filterEmployeeId && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeId}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'employee_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('employee_id', filterEmployeeId, setFilterEmployeeId, getData),
    },



    {
      key: 'employee_name',
      title: () => {
        return (
          <div>
            Employee
            {filterEmployeeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        // <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_attendance`}>
        <span>
          {record.employee.first_name} {record.employee.last_name}
        </span>
        // </Link>
      ),
      width: '15%',
      ...getDropdownSearchProps('employee_id', employees, changeValues, 'Select Employee', getData),
    },
    {
      key: 'branch',
      title: () => {
        return (
          <div>
            Branch
            {filterEmployeeBranchName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeBranchName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => {
        return (
          <span>
            {record.branch.name}
          </span>
        );
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('branch_id', branches, changeValues, 'Select Branch', getData),
    },
    {
      key: 'designation',
      title: () => {
        return (
          <div>
            Designation
            {filterEmployeeDesignationName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeDesignationName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.employee.designation.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('designation_id', designations, changeValues, 'Select Designation', getData),
    },
    {
      key: 'payment_method',
      title: () => {
        return (
          <div>
            Payment Method
            {filterPaymentMethodName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterPaymentMethodName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.salary_payment.payment_method === "1" ? 'Cheque' : <span style={{ color: 'blue' }}>Bank Transfer</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('payment_method', EMPLOYEE_SALARY_PAYMENT_METHOD_DROPDOWN_OPTIONS, changeValues, 'Select Payment Method', getData),

    },

    {
      key: 'cheque_book_detail_id',
      title: () => (
        <div>
          Cheque No
          {FilterChequeNo && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:<span style={{ color: 'green' }}>"{FilterChequeNo}"</span>
              </span>
            </>
          )}
        </div>
      ),
      render: (text, record) => record.cheque_book_detail ? record.cheque_book_detail.cheque_no : '',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'cheque_book_detail_id',
        Cheques,
        changeValues,
        'Select Cheque',
        getData,
      ),
    },



    {
      key: 'amount_paying',
      title: () => {
        return (
          <div>
            Amount Paying
            {FilterAmountPaying && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterAmountPaying}"</span>
                </span>
              </>
            )}
          </div>
        );
      },
      render: (text, record) => {
        return wtFormatMoneyRoundData(record.amount_paying)
      },

      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('amount_paying', FilterAmountPaying, setFilterAmountPaying, getData),

    },

    {
      key: 'status',
      title: () => (
        <div>
          Status
          {FilterStatus && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:<span style={{ color: 'green' }}>"{FilterStatus}"</span>
              </span>
            </>
          )}
        </div>
      ),
      render: (text, record) => {
        if (record.status == EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_JUST_PLACED) {
          return <span style={{ color: 'blue' }}>Just Placed</span>
        }
        else if (record.status == EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_APPROVED) {
          return <span style={{ color: 'green' }}>Approved</span>
        }
        else {
          return <span style={{ color: 'red' }}>Cancelled</span>
        }

      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'status',
        STATUS_DROPDOWN_OPTIONS,
        changeValues,
        'Select Status',
        getData,
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights("Delete Employee Salary Payment View") && record.status === EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_JUST_PLACED && (  // Show delete button only if status is not 2
              <CButton
                color="danger"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => Base.deleteData('employee_salary_payment_details', record.id, getData)}
                title='Remove'
              >
                <CIcon icon={cilTrash} />
              </CButton>

            )}

            {Base.hasRights("View Cheque Printing") && (  // Show delete button only if status is not 2
              <CButton
                color="primary"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => PrintCheque(record.salary_payment_id, record.amount_paying, record.cheque_date, record.employee.full_name)}
                title='Remove'
              >
                <CIcon icon={cilCash} />
              </CButton>

            )}

            {Base.hasRights("Print Salary Slip") && record.status !== EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_CANCELLED && record.salary_slip_enabled!==0 && (  // Show delete button only if status is not 2
              <CButton
                color="primary"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => printSalarySlip(record.id)}
                title='Salary Slip'
              >
                <CIcon icon={cilFile} />
              </CButton>
            )}

          </>
        )
      },
    },
  ]


  useEffect(() => {
    Base.dropdownData('employees,designations,branches,cheques', {}, [setEmployees, setDesignation, setBranches, setCheques], 1)

    getData('', '', { order: 'descend', columnKey: 'id' })
  }, [])

  return (
    <>
      <EmployeeSalaryExpenseTabs tab_id={5} />

      <CRow>
        <CCol>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Salary Payment Details</CCardTitle>
            </CCardHeader>
            <CCardBody>

              {Base.hasRights('Email Salary Slip') && (
                <CButton
                  color="info"
                  className="text-white btn-sm"
                  onClick={() => SendSalarySlip()}
                  title='Send Salary Slip'
                  style={{ float: 'right', margin: '10px' }}
                >
                  <CIcon icon={cilEnvelopeClosed} /> Send Salary Slip
                </CButton>
              )}

              <br />
              <DataTable
                data={data}
                columns={columns}
                pageSize={pageSize}
                totalRecords={totalRecords}
                onTableChange={onTableChange}
                rowSelection={rowSelection}

                isLoading={isLoading}
                currentPage={currentPage}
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
