import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilCheck, cilTrash, cilX } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'

export default function ErpIssues() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('erp_issues', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterSubject, setFilterSubject] = useState('')
  const [filterDescription, setFilterDescription] = useState('')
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
      'erp_issues',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        subject: filterSubject,
        description: filterDescription,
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

  const resolve = (id, action) => {
    wtApiCall(
      'erp_issues/' + id,
      {
        action: action,
      },
      'put',
      (response) => {
        lzNotifySuccessMessage(response.data)
        getData()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  // data Table columns
  const columns = [
    {
      key: 'subject',
      title: () => {
        return (
          <div>
            Subject
            {filterSubject && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterSubject}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'subject',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('subject', filterSubject, setFilterSubject, getData),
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
      key: 'resolved_at',
      title: 'Resolved',
      render: (record) => {
        return (
          <>
            {record.resolved_at ? (
              <span style={{ color: 'blue' }}>Resolved</span>
            ) : (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="success"
                onClick={() => resolve(record.id, 'resolve')}
              >
                <CIcon icon={cilCheck} />
              </CButton>
            )}
          </>
        );
      },
    },
    {
      key: 'approval_status',
      title: 'Approval',
      render: (record) => {
        return (
          <>
          {record.resolved_at !== null && record.approval_status === 0 ? (
            <>
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="success"
                onClick={() => resolve(record.id, 'approved')}
              >
                <CIcon icon={cilCheck} />
              </CButton>
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => resolve(record.id, 'reject')}
              >
                <CIcon icon={cilX} />
              </CButton>
            </>
          ) : record.approval_status === 1 ? (
            <span style={{ color: 'green' }}>Approved</span>
          ) : record.approval_status === 2 ? (
            <span style={{ color: 'red' }}>Rejected</span>
          ) : (
            record.resolved_at === null && record.approval_status === 0 && 'Pending'
          )}

          </>

        );
      },
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Erp Issues') && (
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
            {Base.hasRights('Edit Erp Issues') && (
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
            {Base.hasRights('Delete Erp Issues') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('erp_issues', record.id, getData)}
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
                <CCardTitle className="text-white">Erp Issues</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Erp Issues') && (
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
