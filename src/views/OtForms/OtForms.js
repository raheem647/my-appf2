import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import OtFormTable from './OtFormTable'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilFile, cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { OvertimeFormPDF } from 'src/PDF/OvertimeFormPDF'

export default function OtForms() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('ot_forms', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterStartDate, setFilterStartDate] = useState('')
  const [filterEndDate, setFilterEndDate] = useState('')
  const [filterMonth, setFilterMonth] = useState('')
  const [filterYear, setFilterYear] = useState('')
  const [filterId, setFilterId] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [isMore, setIsMore] = useState(false)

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
      'ot_forms',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        start_date: filterStartDate,
        end_date: filterEndDate,
        month: filterMonth,
        year: filterYear,
        id:filterId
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

  const generateOTForm = (id) => {
    wtApiCall('ot_forms/' + id,
      {},
      'GET',
      (response) => {
        OvertimeFormPDF(response.data.employees, response.data.end_date, 1)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      })
  }

  // data Table columns
  const columns = [
    {
      title: () => {
        return (
          <div>
            Form#
            {filterId && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterId}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'id',
      ...getColumnSearchProps('id', filterId, setFilterId, getData),
      key: 'id'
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
    // {
    //   key: 'month',
    //   title: () => {
    //     return (
    //       <div>
    //         Month
    //         {filterMonth && (
    //           <>
    //             <br></br>
    //             <span style={{ color: 'blue' }}>
    //               Filtering:<span style={{ color: 'green' }}>"{filterMonth}"</span>
    //             </span>
    //           </>
    //         )}
    //       </div>
    //     )
    //   },
    //   dataIndex: 'end_date',
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    //   ...getColumnSearchProps('month', filterMonth, setFilterMonth, getData),
    //   render: (text, record) => {
    //     const endDate = new Date(record.end_date)
    //     const month = endDate.toLocaleString('default', { month: 'long' })
    //     return <span>{month}</span>
    //   },
    // },
    {
      key: 'month',
      title: () => {
        return (
          <div>
            Month
            {filterMonth && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterMonth}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'month', // Assuming 'month' is the correct field name in your data
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('month', filterMonth, setFilterMonth, getData),
      render: (text, record) => {
        const endDate = new Date(record.end_date)
        const month = endDate.toLocaleString('default', { month: 'long' })
        return <span>{month}</span>
      },
    },

    {
      key: 'year',
      title: () => {
        return (
          <div>
            Year
            {filterYear && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterYear}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'end_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('year', filterYear, setFilterYear, getData),
      render: (text, record) => {
        const endDate = new Date(record.end_date)
        const year = endDate.getFullYear()
        return <span>{year}</span>
      },
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View OT Forms') && (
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
            {Base.hasRights('Edit OT Forms') && (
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
            {Base.hasRights('Delete OT Forms') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('ot_forms', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {Base.hasRights('Print OT Forms') && (
              <CButton
                className="text-white btn-sm"
                color="secondary"
                shape="rounded-pill"
                onClick={() => generateOTForm(record.id)}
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
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params

  return (
    <>
      {isAdding && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}

      {editId > 0 && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}
      {viewId > 0 && <OtFormTable onClose={() => onClose()} editId={viewId} viewOnly={viewId} />}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">OT Forms</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add OT Forms') && (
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
