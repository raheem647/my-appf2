import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import DataTable from '../../widgets/DataTables/DataTable'
import { useNavigate, useLocation } from 'react-router-dom'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import { EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_JUST_PLACED, EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_APPROVED, EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_CANCELLED, EmployeeSalaryPaymentDetailModel } from 'src/models/employee-salary-payment-details'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilFile, cilList, cilPencil, cilHandPointRight, cilTrash,cilPrint, cilX, cilArrowRight, cilCash } from '@coreui/icons'
import { generateVoucher } from 'src/models/vouchers'
import { wtFormatMoneyRoundData } from 'src/helpers/commons/utils'
import ChequePrintPDF from 'src/PDF/ChequePrintPDF'

export default function EmployeeSalaryExpenses() {
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [data, setData] = useState([])
  const [Bankdata, setBankData] = useState([])

  const [isSelectAllChecked, setIsSelectAllChecked] = useState(false)
  const [modalVisible, setModalVisible] = useState(false) // State to handle modal visibility
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [FilterID, setFilterID] = useState('')
  const [IssueDate, setIssueDate] = useState('')
  const [VoucherDate, setVoucherDate] = useState('')
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);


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


  const location = useLocation();
  const { salary_payment_id } = location.state || {}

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
  const PrintCheque = (id,amount_paying,cheque_date,beneficiary_name) => {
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
          beneficiaryName:beneficiary_name,
          amount:amount_paying,
          chequeDate:cheque_date ,
          beneficiary_name_x:Bankdata.beneficiary_name_x,
          beneficiary_name_y:Bankdata.beneficiary_name_y,
          cheque_date_x:Bankdata.cheque_date_x,
          cheque_date_y:Bankdata.cheque_date_y,
          amount_in_word_x:Bankdata.amount_in_word_x,
          amount_in_word_y:Bankdata.amount_in_word_y,
          amount_x:Bankdata.amount_x,
          amount_y:Bankdata.amount_y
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
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
    getData();
  }


  const getData = () => {
    setIsLoading(true)
    wtApiCall('employee_salary_payment_details',
      {
        salary_payment_id: salary_payment_id,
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
          ID#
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
    },
    {
      key: 'name',
      title: () => (
        <div>
          Employee Name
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
      render: (text, record) => `${record.employee.first_name} ${record.employee.last_name}`,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'cheque_no',
      title: () => (
        <div>
          Cheque No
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
      render: (text, record) => (record.cheque_book_detail ? record.cheque_book_detail.cheque_no : ''),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'cheque_date',
      title: () => (
        <div>
          Cheque Date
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
      dataIndex: 'cheque_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'issuance_date',
      title: () => (
        <div>
          Issuance Date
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
      dataIndex: 'issuance_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'amount_paying',
      title: () => (
        <div>
          Amount Paying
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
      render: (text) => (wtFormatMoneyRoundData(text, "")),
      dataIndex: 'amount_paying',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'status',
      title: () => (
        <div>
          Status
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
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights("Delete Employee Salary Payment View") &&  record.status === EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_JUST_PLACED && (  // Show delete button only if status is not 2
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

            {Base.hasRights("Print Employee Salary Payment View") &&record.status === EMPLOYEE_SALARY_PAYMENT_DETAIL_STATUS_JUST_PLACED && (  // Show delete button only if status is not 2
              <CButton
                color="warning"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => PrintCheque(record.salary_payment_id, record.amount_paying, record.cheque_date, record.employee.full_name)}
                title='Remove'
              >
                <CIcon icon={cilPrint } />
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

          </>
        )
      },
    },
  ]

  useEffect(() => {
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
