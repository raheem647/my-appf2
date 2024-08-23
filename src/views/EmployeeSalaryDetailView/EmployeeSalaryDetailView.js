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
          onClose()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const getData = () => {
    setIsLoading(true)
    wtApiCall('employee_salary_expenses_detail_view',
      {
        month: selectedMonth,
        year: selectedYear
      },
      "GET",
      (response) => {
        setData(response.data.data)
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
      key: 'id',
      title: () => {
        return (
          <div>
            Batch ID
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
      dataIndex: 'salary_payment_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    {
      key: 'month_year',
      title: () => {
        return (
          <div>
            Month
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
      render: (text, record) => monthNames[record.month - 1] + '-' + record.year,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    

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
      key: 'branch',
      title: () => {
        return (
          <div>
            Branch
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
      render: (text, record) => {
        return (
          <span>
            {record.branch.name}
          </span>
        );
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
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
      key: 'payment_method',
      title: () => {
        return (
          <div>
            Payment Method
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
      render: (text, record) => record.salary_payment.payment_method === "1"   ? <span style={{ color: 'blue' }}>Bank Transfer</span> : 'Cheque',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
   

    {
      key: 'amount_paying',
      title: () => {
        return (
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
        );
      },
      render: (text, record) => {
        return record.amount_paying
      },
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
    // {
    //   key: 'action',
    //   title: 'Action',
    //   render: (record) => {
    //     return (
    //       <>
    //         <CButton
    //           color="danger"
    //           className="text-white btn-sm"
    //           shape="rounded-pill"
    //           onClick={() => handleStatus(2, record.id)}
    //           title='Cancel'
    //         >
    //           <CIcon icon={cilX} />
    //         </CButton>
    //         <CButton
    //           color="success"
    //           className="text-white btn-sm"
    //           shape="rounded-pill"
    //           // title='Salary Expense'
    //           onClick={() => handleStatus(1, record.id)}
    //         >
    //           <CIcon icon={cilCheck} />
    //         </CButton>
    //         {Base.hasRights('Print Vouchers') && (
    //           <CButton
    //             className="text-white btn-sm"
    //             shape="rounded-pill"
    //             color="info"
    //             onClick={() => generateVoucher(record.voucher_id)}
    //           >
    //             <CIcon icon={cilFile} />
    //           </CButton>
    //         )}
    //       </>
    //     )
    //   },
    // },
  ]


  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <EmployeeSalaryExpenseTabs tab_id={5} />
      <CRow>
        <CCol>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Salary Detail</CCardTitle>
            </CCardHeader>
            <CCardBody>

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
                // displayFromCount={displayFromCount}
                // displayToCount={displayToCount}
                totalRecords={totalRecords}
              />

            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
