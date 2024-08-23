import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CButton, CModal, CModalHeader, CModalTitle, CModalBody, CModalFooter } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from 'src/helpers/commons/notifications'
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import DataTable from '../../widgets/DataTables/DataTable'
import { useNavigate, useLocation } from 'react-router-dom'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function EmployeeSalaryExpenses() {
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [data, setData] = useState([])
  const [selectedRows, setSelectedRows] = useState([])
  const [isSelectAllChecked, setIsSelectAllChecked] = useState(false)
  const [modalVisible, setModalVisible] = useState(false) // State to handle modal visibility
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [FilterID, setFilterID] = useState('')
  const [IssueDate, setIssueDate] = useState('')
  const [VoucherDate, setVoucherDate] = useState('')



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
      key: 'select',
      title: (
        <input
          type="checkbox"
          checked={isSelectAllChecked}
          onChange={handleSelectAllChange}
        />
      ),
      render: (text, record) => (
        <input
          type="checkbox"
          checked={selectedRows.some((row) => row.employee_id === record.employee_id)}
          onChange={() => handleCheckboxChange(record)}
        />
      ),
      width: '50px',
    },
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
      dataIndex: 'amount_paying',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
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
                <i className="fa fa-arrow-left"></i> Issue Cheque
              </CButton>

              <br />
              <br />
              <DataTable
                data={data}
                columns={columns}
                onTableChange={onTableChange}
                isLoading={isLoading}
                pagination={false}
                currentPage={currentPage}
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

            />
          </div>
          <div className="form-group">
            <label>Voucher Date</label>
            <WidgetDatePicker
              value={VoucherDate}
              setDate={setVoucherDate}
              placeholder="Select Cheque Date"

            />
          </div>
        </CModalBody>
        <CModalFooter>
          <CButton color="secondary" onClick={() => setModalVisible(false)}>
            Cancel
          </CButton>
          <CButton color="primary" onClick={() => {/* Your logic to handle cheque issuance */ }}>
            Issue Cheque
          </CButton>
        </CModalFooter>
      </CModal>
    </>
  )
}
