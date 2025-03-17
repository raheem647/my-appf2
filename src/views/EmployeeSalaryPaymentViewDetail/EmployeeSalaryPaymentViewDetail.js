import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall, wtApiPostWithContentTypeHandling } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import DataTable from '../../widgets/DataTables/DataTable'
import { useNavigate, useLocation } from 'react-router-dom'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import { EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_JUST_PLACED, EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_APPROVED, EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_CANCELLED, EmployeeSalaryPaymentDetailModel } from 'src/models/employee-salary-payment-details'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilFile, cilList, cilPencil, cilHandPointRight, cilTrash, cilPrint, cilX, cilArrowRight, cilCash } from '@coreui/icons'
import { generateVoucher } from 'src/models/vouchers'
import { wtFormatMoneyRoundData } from 'src/helpers/commons/utils'
import ChequePrintPDF from 'src/PDF/ChequePrintPDF'
import { EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE, printSalarySlip } from 'src/models/employee-salary-payment'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

export default function EmployeeSalaryExpenses() {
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
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [data, setData] = useState([])
  const [Bankdata, setBankData] = useState([])
  const [isSelectAllChecked, setIsSelectAllChecked] = useState(false)
  const [modalVisible, setModalVisible] = useState(false) // State to handle modal visibility
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [designations, setDesignations] = useState([])
  const [Employees, setEmployees] = useState([])
  const [departments, setDepartments] = useState([])
  const [FilterID, setFilterID] = useState('')
  const [FilterEmployeeId, setFilterEmployeeId] = useState('')
  const [FilterEmployeeName, setFilterEmployeeName] = useState('')
  const [FilterDesignationId, setFilterDesignationId] = useState('')
  const [FilterDesignationName, setFilterDesignationName] = useState('')
  const [FilterDepartmentId, setFilterDepartmentId] = useState('')
  const [filterDepartmentName, setFilterDepartmentName] = useState('')
  const [FilterIssuanceDate, setFilterIssuanceDate] = useState('')
  const [FilterAmountPaying, setFilterAmountPaying] = useState('')
  const [FilterChequeNoId, setFilterChequeNoId] = useState('')
  const [FilterChequeNo, setFilterChequeNo] = useState('')
  const [FilterChequeDate, setFilterChequeDate] = useState('')
  const [FilterStatus, setFilterStatus] = useState('')
  const [IssueDate, setIssueDate] = useState('')
  const [VoucherDate, setVoucherDate] = useState('')
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [Cheques, setCheques] = useState('')



  const onSelectChange = (newSelectedRowKeys, selectedRows) => {
    setSelectedRowKeys(newSelectedRowKeys);
    setSelectedRows(selectedRows)
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    getCheckboxProps: (record) => {
      if (record.status !== EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_JUST_PLACED) {
        return { disabled: true }
      }
    },
  };

  const changeValues = (key, val) => {
    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'department_id') {
      setFilterDepartmentId(val.value)
      setFilterDepartmentName(val.label)
    }
    if (key === 'designation_id') {
      setFilterDesignationId(val.value)
      setFilterDesignationName(val.label)
    }
    if (key === 'cheque_id') {
      setFilterChequeNoId(val.value)
      setFilterChequeNo(val.label)
    }
    if (key === 'status') {
      setFilterStatus(val.value)
    }

  }

  

  const location = useLocation();
  const { salary_payment_id, payment_method } = location.state || {}

  const Base = new BaseListing('employee_salary_expenses')

  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const handleClick = () => {
    navigate('/employee_salary_payment_view')
  }

  const handleCheckboxChange = (record) => {
    const newSelectedRows = [...selectedRows]
    const index = newSelectedRows.findIndex((row) => row.employee_id === record.employee_id)
    if (index > -1) {
      newSelectedRows.splice(index, 1)
    } else {
      newSelectedRows.push(record)
    }
    setSelectedRows(newSelectedRows)
  }

  const handleSelectAllChange = (e) => {
    const checked = e.target.checked
    setIsSelectAllChecked(checked)
    if (checked) {
      setSelectedRows(data)
    } else {
      setSelectedRows([])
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

  const handleStatus = (status, id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'employee_salary_payment_details/status/' + id,
        {
          _action: 'status',
          status: status,
        },
        'put',
        (response) => {
          lzNotifySuccessMessage(response.data)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
    getData()
  }

  const handleIssuanceDate = (ids) => {
    if (confirm('Are you sure? This action is irreversible.')) {

      wtApiCall(
        'employee_salary_payment_details/issue_date',
        {
          salary_payment_detail_id_array: ids,
          issue_date: IssueDate,
          voucher_date: VoucherDate
        },
        'post',
        (response) => {
          lzNotifySuccessMessage(response.data)
          setModalVisible(false)
          getData();
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }


  const getData = () => {
    setIsLoading(true)
    wtApiCall('employee_salary_payment_details',
      {
        salary_payment_id: salary_payment_id,
        employee_name: FilterEmployeeId,
        employee_id: FilterID,
        amount_paying: FilterAmountPaying,
        cheque_date: FilterChequeDate,
        cheque_id: FilterChequeNoId,
        issuance_date: FilterIssuanceDate,
        department_id: FilterDepartmentId,
        designation_id: FilterDesignationId,
        status: FilterStatus,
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

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ]

  const columns = [

    {
      key: 'employee_id',
      title: () => (
        <div>
          Employee ID#
          {FilterID && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
              </span>
            </>
          )}
        </div>
      ),
      dataIndex: 'employee_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('employee_id', FilterID, setFilterID, getData),

    },
    {
      key: 'employee_name',
      title: () => (
        <div>
          Employee Name
          {FilterEmployeeName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:<span style={{ color: 'green' }}>"{FilterEmployeeName}"</span>
              </span>
            </>
          )}
        </div>
      ),
      render: (text, record) => `${record.employee.first_name} ${record.employee.last_name}`,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'employee_id',
        Employees,
        changeValues,
        'Select Employee',
        getData,
      ),

    },
    {
      key: 'designation',
      title: () => (
        <div>
          Designation
          {FilterDesignationName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:<span style={{ color: 'green' }}>"{FilterDesignationName}"</span>
              </span>
            </>
          )}
        </div>
      ),
      render: (text, record) => `${record.employee.designation.name}`,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'designation_id',
        designations,
        changeValues,
        'Select Designation',
        getData,
      ),
    },
    {
      key: 'department_id',
      title: () => (
        <div>
          Department
          {filterDepartmentName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:<span style={{ color: 'green' }}>"{filterDepartmentName}"</span>
              </span>
            </>
          )}
        </div>
      ),
      render: (text, record) => `${record.employee.department.name}`,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'department_id',
        departments,
        changeValues,
        'Select Department',
        getData,
      ),

    },
    ...(payment_method == EMPLOYEE_SALARY_PAYMENT_METHOD_CHEQUE ? [
      {
        key: 'cheque_no',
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
          'cheque_id',
          Cheques,
          changeValues,
          'Select Cheque',
          getData,
        ),
      },
      {
        key: 'cheque_date',
        title: () => (
          <div>
            Cheque Date
            {FilterChequeDate && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterChequeDate}"</span>
                </span>
              </>
            )}
          </div>
        ),
        dataIndex: 'cheque_date',
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('cheque date', FilterChequeDate, setFilterChequeDate, getData),

      },
    ] : []),

    {
      key: 'issuance_date',
      title: () => (
        <div>
          Issuance Date
          {FilterIssuanceDate && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:<span style={{ color: 'green' }}>"{FilterIssuanceDate}"</span>
              </span>
            </>
          )}
        </div>
      ),
      dataIndex: 'issuance_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('issuance date', FilterIssuanceDate, setFilterIssuanceDate, getData),

    },
    {
      key: 'amount_paying',
      title: () => (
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
      ),
      render: (text) => (wtFormatMoneyRoundData(text, "")),
      dataIndex: 'amount_paying',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('amount', FilterAmountPaying, setFilterAmountPaying, getData),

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
            {record.status === EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_APPROVED && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => handleStatus(EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_CANCELLED, record.id)}
                title='Cancel'
              >
                <CIcon icon={cilX} />
              </CButton>
            )}

            {Base.hasRights('Print Vouchers') && record.voucher_id !== null && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="info"
                onClick={() => generateVoucher(record.voucher_id)}
              >
                <CIcon icon={cilFile} />
              </CButton>
            )}
            {Base.hasRights('Print Vouchers') && record.cancelled_voucher_id !== null && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => generateVoucher(record.cancelled_voucher_id)}
              >
                <CIcon icon={cilFile} />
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
    Base.dropdownData("departments", {}, [setDepartments], 1)
    Base.dropdownData("designations", {}, [setDesignations], 1)
    Base.dropdownData("employees", {}, [setEmployees], 1)
    Base.dropdownData("cheques", {}, [setCheques], 1)


    getData()
  }, [])

  useEffect(() => {
    if (selectedRows.length === data.length && data.length > 0) {
      setIsSelectAllChecked(true)
    } else {
      setIsSelectAllChecked(false)
    }
  }, [selectedRows, data])

  return (
    <>
      <EmployeeSalaryExpenseTabs tab_id={4} />
      <CRow>
        <CCol>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Salary Payment View Detail</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CButton className="btn-sm" color="warning" onClick={() => handleClick()}>
                <i className="fa fa-arrow-left"></i> Back
              </CButton>

              {Base.hasRights("Issue Cheque Employee Salary Payment View") && (
                <CButton
                  className="btn-sm"
                  style={{ float: 'right', color: 'white' }}
                  color="success"
                  onClick={() => {
                    if (selectedRows.length > 0) {
                      setModalVisible(true);
                    } else {
                      lzNotifyErrorMessageFromResult('Please select at least one record!');
                    }
                  }}
                >
                  Issue Cheque <CIcon icon={cilCash} />
                </CButton>
              )}
              <br />
              <br />
              <DataTable
                data={data}
                columns={columns}
                onTableChange={onTableChange}
                isLoading={isLoading}
                pagination={false}
                currentPage={currentPage}
                rowSelection={rowSelection}
              />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>

      {/* Modal for issuing cheque */}
      <CModal
        visible={modalVisible}
        className='sm'
        onClose={() => setModalVisible(false)} // Close modal on button click or outside click
      >
        <CModalHeader>
          <CModalTitle>Issue Cheque</CModalTitle>
        </CModalHeader>
        <CModalBody>
          <div className="form-group">
            <label>Issue Date</label>
            <WidgetDatePicker
              value={IssueDate}
              setDate={setIssueDate}
              placeholder="Select Issue Date"
              getPopupContainer={(triggerNode) => triggerNode.parentNode}

            />
          </div>
          <div className="form-group">
            <label>Voucher Date</label>
            <WidgetDatePicker
              value={VoucherDate}
              setDate={setVoucherDate}
              placeholder="Select Cheque Date"
              getPopupContainer={(triggerNode) => triggerNode.parentNode}
            />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setModalVisible(false)}>
            Cancel
          </CButton>
          <CButton color="primary" onClick={() => handleIssuanceDate(selectedRows.map(row => row.id))}>
            Issue Cheque
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
