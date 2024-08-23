import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useParams } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import Form from './Form'


export default function DataUplad() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('dataupload', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
 
  const [filterFromDate, setFilterFromDate] = useState('')
  const [filterToDate, setFilterToDate] = useState('')
  const [filterHoliday, setFilterHoliday] = useState('')
  // const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  
  const [filterID, setFilterID] = useState('')

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }


  //handling pagination and sorting
  const onTableChange = (pagination, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_attendance_upload',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        
        from_date: filterFromDate,
        to_date: filterToDate,
        holiday: filterHoliday,
        employee_id: filterID,
        
      },
      'get',
      (response) => {
        setData(response.data.data)
        setTotalRecords(response.data.total)
        setDisplayFromCount(response.data.from)
        setDisplayToCount(response.data.to)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  // data Table columns
  const columns = [
    // {
    //   key: 'id',
    //   title: () => {
    //     return (
    //       <div>
    //         ID
    //         {filterID && (
    //           <>
    //             <br></br>
    //             <span style={{ color: 'blue' }}>
    //               Filtering:<span style={{ color: 'green' }}>"{filterID}"</span>
    //             </span>
    //           </>
    //         )}
    //       </div>
    //     )
    //   },
    //   dataIndex: 'id',
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    //   width: '5%',
    //   ...getColumnSearchProps('id', filterID, setFilterID, getData),
    // },
    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee ID
            {filterID && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterID}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'employee_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      width: '15%',
      ...getColumnSearchProps('employee_id', filterID, setFilterID, getData),
    },
   
    {
      key: 'from_date',
      title: () => {
        return (
          <div>
            From Date
            {filterFromDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterFromDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'from_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('from_date', filterFromDate, setFilterFromDate, getData),
      render: (text) => {
        return <span style={{ color: '' }}>{wtGetDateMonthYearFormat(text)}</span>
      },
    },

    {
      key: 'to_date',
      title: () => {
        return (
          <div>
            To Date
            {filterToDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterToDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'to_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('to_date', filterToDate, setFilterToDate, getData),
      render: (text) => {
        return <span style={{ color: '' }}>{wtGetDateMonthYearFormat(text)}</span>
      },
    },

    
    {
      key: 'attendance_allowance',
      title: () => {
        return (
          <div>
            Attendance Allowance
            {filterHoliday && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterHoliday}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'attendance_allowance',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('attendance_allowance', filterHoliday, setFilterHoliday, getData),
    },

    {
      key: 'incentives',
      title: () => {
        return (
          <div>
            Incentives
            {filterHoliday && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterHoliday}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'incentives',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('incentives', filterHoliday, setFilterHoliday, getData),
    },

    {
      key: 'extra_incentives',
      title: () => {
        return (
          <div>
            Extra Incentives
            {filterHoliday && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterHoliday}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'extra_incentives',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('extra_incentives', filterHoliday, setFilterHoliday, getData),
    },

    {
      key: 'arrears_amount',
      title: () => {
        return (
          <div>
            Arrears Amount
            {filterHoliday && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterHoliday}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'arrears_amount',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('attendance_allowance', filterHoliday, setFilterHoliday, getData),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {/* {Base.hasRights('Delete Employee Shift') && ( */}
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_attendance_upload', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            {/* )} */}
          </>
        )
      },
    },
  ]
  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params

  return (
    <>
      {isAdding && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}

      {editId > 0 && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}
      {viewId > 0 && <Form onClose={() => onClose()} editId={viewId} viewOnly={viewId} />}

      {!isAdding && editId === 0 && viewId === 0 && (
        <>
          <CRow>
            <CCol md="12">
              <CCard className="card-dark">
                <CCardBody>
                  <h4>Data Upload</h4>
                  <CRow>
                  <CCol md={12}>
                    {/* {Base.hasRights('Add Internships') && ( */}
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() =>
                          Base.setHashAction({ add: 1 }, (value) =>
                            setParams((prev) => ({ ...prev, ...value })),
                          )
                        }
                      >
                        Upload
                      </CButton>
                    {/* )} */}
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
      )}
    </>
  )
}
