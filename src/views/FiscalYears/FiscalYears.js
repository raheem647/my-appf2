import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'

export default function FiscalYears() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('fiscal_years', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterTitle, setFilterTitle] = useState('')
  const [filterStatus, setFilterStatus] = useState('')
  const [filterStartDate, setFilterStartDate] = useState('')
  const [filterEndDate, setFilterEndDate] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }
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
      'fiscal_years',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        title: filterTitle,
        type: filterStatus,
        Start_date: filterStartDate,
        end_date: filterEndDate,
      },
      'get',
      (response) => {
        // console.log(response)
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
      key: 'title',
      title: () => {
        return (
          <div>
            Title
            {filterTitle && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterTitle}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'title',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('title', filterTitle, setFilterTitle, getData),
    },

    {
      key: 'start_date',
      title: () => {
        return (
          <div>
            Start Date
            {filterStartDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterStartDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'start_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('start_date', filterStartDate, setFilterStartDate, getData),
      render: (text) => {
        return <span>{wtGetDateMonthYearFormat(text)}</span>
      },
    },

    {
      key: 'end_date',
      title: () => {
        return (
          <div>
            End Date
            {filterEndDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEndDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'end_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('end_date', filterEndDate, setFilterEndDate, getData),
      render: (text) => {
        return <span>{wtGetDateMonthYearFormat(text)}</span>
      },
    },

    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
            {filterStatus && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterStatus}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('status', filterStatus, setFilterStatus, getData),
      render: (text) => {
        const statusText = text === 1 ? 'Active' : 'Close'
        const color = text === 1 ? 'green' : 'red'
        return <span style={{ color }}>{statusText}</span>
      },
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Fiscal Years') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ view: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Fiscal Years') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ edit: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Fiscal Years') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('fiscal_years', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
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
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Fiscal Years</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Fiscal Years') && (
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
                        Add New
                      </CButton>
                    )}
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
      )}
    </>
  )
}
