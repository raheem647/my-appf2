import { CButton, CCard, CCardBody, CCol, CRow, CCardHeader, CCardTitle } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import BaseListing from 'src/BaseListings'

export default function EmployeeLateComingCount() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  //handling pagination and sorting
  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_late_coming_count',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
      },
      'post',
      (response) => {
        setData(response.data)
        // // setTotalRecords(response.total)
        // console.log(response.data)


        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }
  const columns = [
    {
      key: 'attendance_date', // Key to identify the column
      title: () => { // Function to render the column title
        return (
          <div>
            Attendance Date
          </div>
        )
      },
      dataIndex: 'attendance_date', 
    },
    {
        key: 'check_in', // Key to identify the column
        title: () => { // Function to render the column title
          return (
            <div>
                Check In
            </div>
          )
        },
        dataIndex: 'check_in', 
      },
      {
        key: 'check_out', // Key to identify the column
        title: () => { // Function to render the column title
          return (
            <div>
                Check Out
            </div>
          )
        },
        dataIndex: 'check_out', 
      },
      {
        key: 'late_coming', // Key to identify the column
        title: () => { // Function to render the column title
          return (
            <div>
              Late Coming 
            </div>
          )
        },
        dataIndex: 'late_coming', 
      },
  ]
  
  useEffect(() => {
    getData()
  }, [])
  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Late Coming </CCardTitle>
            </CCardHeader>
            <CCardBody>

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
