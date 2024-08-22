import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CInputGroup, CButton } from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
// import "./style.css";
import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import RowCount from '../../widgets/DataTables/RowCount'
import DataTable from '../../widgets/DataTables/DataTable'
import CIcon from '@coreui/icons-react'
import { cilList } from '@coreui/icons'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'
import { numberFormat } from 'highcharts'
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';

export default function EmployeeSalaryExpenses() {
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [data, setData] = useState([])
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [FilterID, setFilterID] = useState('')

    const location = useLocation();
    const { salary_payment_id } = location.state || {};

  const Base = new BaseListing('employee_salary_expenses')

  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const handleClick = () => {
    navigate('/employee_salary_payment_view');
  };



  const getData = () => {
    setIsLoading(true)
    wtApiCall('employee_salary_payment_details',
      {
        salary_payment_id:salary_payment_id,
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
  ];

  const columns = [
    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            ID#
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
                  <br></br>
                  <span style={{ color: 'blue' }}>
                    Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                  </span>
                </>
              )}
            </div>
          )
        },
        render:(text,record) => record.employee.first_name +' '+ record.employee.last_name,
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
                  <br></br>
                  <span style={{ color: 'blue' }}>
                    Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                  </span>
                </>
              )}
            </div>
          )
        },
       dataIndex:'amount_paying',
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
  
    },


 
  ]
  useEffect(() => {
    getData()
  }, [])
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
         
            <br />
            <br />


              <DataTable
                data={data}
                columns={columns}
                // pageSize={pageSize}
                // totalRecords={totalRecords}
                onTableChange={onTableChange}
                isLoading={isLoading}
                pagination={false}
                currentPage={currentPage}
              />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
