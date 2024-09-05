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
import RowCount from '../../widgets/DataTables/RowCount'
import DataTable from '../../widgets/DataTables/DataTable'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilFile, cilList, cilPencil, cilHandPointRight, cilTrash, cilX, cilArrowRight } from '@coreui/icons'
import { generateVoucher } from 'src/models/vouchers'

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
  const [FilterID, setFilterID] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)


  const Base = new BaseListing('employee_salary_expenses')

  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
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
          getData()
          // onClose()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }



  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall('employee_salary_expenses',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        month: selectedMonth,
        year: selectedYear
      },
      "GET",
      (response) => {
        setData(response.data.data)
        setIsLoading(false)
        setDisplayFromCount(response.data.from)
        setDisplayToCount(response.data.to)
        setTotalRecords(response.data.total)
        setIsLoading(false)


      },
      (error) => {
        setIsLoading(false)
        lzNotifyErrorMessageFromResult(error)
      }
    )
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
  }


  const columns = [
    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee ID
            {FilterID && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'employee_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    {
      key: 'name',
      title: () => {
        return (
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
        );
      },
      render: (text, record) => {
        return (
          <span>
            {record.employee.firstname} {record.employee.last_name}
          </span>
        );
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'designation',
      title: () => {
        return (
          <div>
            Designation
            {FilterID && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                </span>
              </>
            )}
          </div>
        );
      },
      render: (text, record) => {
        return record.employee.designation.name
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'allowance_payable',
      title: () => {
        return (
          <div>
            Allowance Payable
            {FilterID && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                </span>
              </>
            )}
          </div>
        );
      },
      dataIndex: 'allowance_payable',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'salary_payable',
      title: () => {
        return (
          <div>
            Salary Payable
            {FilterID && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                </span>
              </>
            )}
          </div>
        );
      },
      dataIndex: 'salary_payable',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'overtime_amount',
      title: () => {
        return (
          <div>
            Overtime Amount
            {FilterID && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                </span>
              </>
            )}
          </div>
        );
      },
      dataIndex: 'overtime_amount',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'gross_salary',
      title: () => {
        return (
          <div>
            Gross Salary
            {FilterID && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                </span>
              </>
            )}
          </div>
        );
      },
      dataIndex: 'gross_salary',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status

          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => {
        return record.status === 2 ? "Cancelled" : "Active";
      },
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights("Cancel Employee Salary Expense View") && (

              <CButton
                color="danger"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => handleStatus(2, record.id)}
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
    Base.dropdownData("processed_attendance_months,processed_attendance_years", {}, [setMonths, setYears], 1)
  }, [])
  return (
    <>
        <EmployeeSalaryExpenseTabs tab_id={2} />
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
              <DataTable
                data={data}
                columns={columns}
                pageSize={pageSize}
                totalRecords={totalRecords}
                onTableChange={onTableChange}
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
