import {
  CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import {
  cilCheck, cilPencil, cilTrash, cilX,
  cilPlus, cilList, cilArrowThickRight,
} from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'

const JOB_DESCRIPTION_STATUS_ACTIVE = 'active'
const JOB_DESCRIPTION_STATUS_INACTIVE = 'inactive'
const JOB_DESCRIPTION_STATUS_DROPDOWN_OPTIONS = [
  { value: JOB_DESCRIPTION_STATUS_ACTIVE, label: 'Active' },
  { value: JOB_DESCRIPTION_STATUS_INACTIVE, label: 'Inactive' }
]
const JOB_DESCRIPTION_STATUS_NAME = {
  [JOB_DESCRIPTION_STATUS_ACTIVE]: 'Active',
  [JOB_DESCRIPTION_STATUS_INACTIVE]: 'Inactive'
}

export default function JobDescription() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('job_descriptions', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterName, setFilterName] = useState('')
  const [filterStatus, setFilterStatus] = useState([])
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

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
      'job_description',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        name: filterName,
        status: filterStatus,
      },
      'get',
      (response) => {
        const transformedData = response.data.data.map((item) => ({
          ...item,
          status:
            item.status === 1
              ? JOB_DESCRIPTION_STATUS_ACTIVE
              : JOB_DESCRIPTION_STATUS_INACTIVE,
        }))
        setData(transformedData)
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

  const changeValues = (key, val) => {
    if (key === 'status') {
      setFilterStatus(val)
    }
  }

  const handleStatus = (status, id) => {
    if (confirm('Are you sure you want to change the status?')) {
      wtApiCall(
        'job-descriptions/status/' + id,
        { status },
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

  const handleCustomAction = (record) => {
    console.log('Custom action triggered for:', record)
  }

  const columns = [
    {
      key: 'name',
      title: () => (
        <div>
          Name
          {filterName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:
                <span style={{ color: 'green' }}>"{filterName}"</span>
              </span>
            </>
          )}
        </div>
      ),
      dataIndex: 'name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', filterName, setFilterName, getData),
    },
    {
      key: 'description',
      title: 'Description',
      dataIndex: 'description',
      render: (text) =>
        text ? `${text.substring(0, 50)}${text.length > 50 ? '...' : ''}` : '-',
    },
    {
      key: 'status',
      title: () => (
        <div>
          Status
          {filterStatus.length > 0 && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:
                <span style={{ color: 'green' }}>
                  "{filterStatus.map((item) => JOB_DESCRIPTION_STATUS_NAME[item]).join(', ')}"
                </span>
              </span>
            </>
          )}
        </div>
      ),
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (status) => (
        <span className={`badge ${status === JOB_DESCRIPTION_STATUS_ACTIVE ? 'bg-success' : 'bg-danger'}`}>
          {JOB_DESCRIPTION_STATUS_NAME[status]}
        </span>
      ),
      ...getCheckboxFilterProps(
        'status',
        JOB_DESCRIPTION_STATUS_DROPDOWN_OPTIONS,
        filterStatus,
        changeValues,
        getData,
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => (
        <>
          {Base.hasRights('View Job Description') && (
            <CButton
              className="text-white btn-sm"
              color="success"
              shape="rounded-pill"
              onClick={() =>
                Base.setHashAction({ view: record.id }, (value) =>
                  setParams((prev) => ({ ...prev, ...value }))
                )
              }
            >
              <CIcon icon={cilList} />
            </CButton>
          )}
          {Base.hasRights('Edit Job Description') && (
            <CButton
              color="primary"
              shape="rounded-pill"
              className="text-white btn-sm"
              onClick={() =>
                Base.setHashAction({ edit: record.id }, (value) =>
                  setParams((prev) => ({ ...prev, ...value }))
                )
              }
            >
              <CIcon icon={cilPencil} />
            </CButton>
          )}
          {('Delete Job Description') && (
            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="danger"
              onClick={() => Base.deleteData('job-descriptions', record.id, getData)}
            >
              <CIcon icon={cilTrash} />
            </CButton>
          )}
          {Base.hasRights('Custom Action') && (
            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="info"
              onClick={() => handleCustomAction(record)}
              title="Custom Action"
            >
              <CIcon icon={cilArrowThickRight} />
            </CButton>
          )}
        </>
      ),
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params

  return (
    <>
      {(isAdding || editId > 0 || viewId > 0) && (
        <Form
          onClose={() => onClose()}
          editId={editId || viewId}
          viewOnly={!!viewId}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Job Descriptions</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Job Description') && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() =>
                          Base.setHashAction({ add: 1 }, (value) =>
                            setParams((prev) => ({ ...prev, ...value }))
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
