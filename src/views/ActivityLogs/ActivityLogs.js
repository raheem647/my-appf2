import { CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'
import BaseListing from 'src/BaseListings'

export default function ActivityLogs() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterDate, setFilterDate] = useState('')
  const [filterDescription, setFilterDescription] = useState('')
  const [filterReferenceTable, setFilterReferenceTable] = useState('')
  const [filterReferenceId, setFilterReferenceId] = useState('')
  const [Users, setUsers] = useState([])
  const [filterUserId, setFilterUserId] = useState(0)
  const [filterUserName, setFilterUserName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const changeValues = (key, val) => {
    if (key === 'created_by_id') {
      setFilterUserId(val.value)
      setFilterUserName(val.label)
    }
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
      'activity_logs',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        created_at: filterDate,
        description: filterDescription,
        reference_table: filterReferenceTable,
        reference_id: filterReferenceId,
        created_by_id: filterUserId,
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
    {
      key: 'reference_id',
      title: () => {
        return (
          <div>
            Reference Id
            {filterReferenceId && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterReferenceId}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'reference_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('reference_id', filterReferenceId, setFilterReferenceId, getData),
    },

    {
      key: 'reference_table',
      title: () => {
        return (
          <div>
            Reference Table
            {filterReferenceTable && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterReferenceTable}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'reference_table',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'reference_table',
        filterReferenceTable,
        setFilterReferenceTable,
        getData,
      ),
    },

    {
      key: 'description',
      title: () => {
        return (
          <div>
            Description
            {filterDescription && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDescription}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'description',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('description', filterDescription, setFilterDescription, getData),
    },

    {
      key: 'created_by_id',
      title: () => {
        return (
          <div>
            Created By
            {filterUserName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterUserName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.created_by.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('created_by_id', Users, changeValues, 'Select User', getData),
    },

    {
      key: 'created_at',
      title: () => {
        return (
          <div>
            Date
            {filterDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'created_at',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text) => wtGetDateTimeFormat(text),
      ...getColumnSearchProps('created_at', filterDate, setFilterDate, getData),
    },
  ]

  useEffect(() => {
    Base.dropdownData('users', {}, [setUsers], 1)
    getData()
  }, [])

  return (
    <>
      <>
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Activity Logs</CCardTitle>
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
                  displayFromCount={displayFromCount}
                  displayToCount={displayToCount}
                  totalRecords={totalRecords}
                />
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      </>
    </>
  )
}
