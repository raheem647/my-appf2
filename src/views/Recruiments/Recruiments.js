import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import { Link, useNavigate } from 'react-router-dom'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'
import CIcon from '@coreui/icons-react'
import {
  cilCheck,
  cilFile,
  cilList,
  cilPencil,
  cilArrowThickRight,
  cilTrash,
  cilX,
} from '@coreui/icons'

import {
  RECRUITMENT_STATUS_NAME,
  RECRUITMENT_STATUS_DROPDOWN_OPTIONS,
} from 'src/models/Recruiments';


export default function Recruiments() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('recruiments', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterID, setFilterID] = useState('')
  const [filterName, setFilterName] = useState('')
  const [filterPosition, setfilterPosition] = useState('')
  const [filterEmail, setfilterEmail] = useState('')
  const [filterMobile, setfilterMobile] = useState('')
  const [filterStatus, setfilterStatus] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const defaultBranch = wtGetFromLocalStorage("default_branch_id");
  const navigate = useNavigate()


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
      'recruiments',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id: filterID,
        name: filterName,
        position_applied_for: filterPosition,
        email: filterEmail,
        mobile_no: filterMobile,
        status: filterStatus,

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

  const APPROVAL_STATUS_PENDING = 0;
  const APPROVAL_STATUS_APPROVE = 1;
  const APPROVAL_STATUS_REJECT = 2;

  const APPROVAL_STATUS_NAME = {
    0: 'Pending',
    1: 'Approve',
    2: 'Reject',
  };


  const changeValues = (key, val) => {
    if (key === 'status') {
      setfilterStatus(val)
    }
  }
  // data Table columns
  const columns = [
    {
      key: 'id',
      title: () => {
        return (
          <div>
            ID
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
      dataIndex: 'id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps('id', filterID, setFilterID, getData),
    },
    {
      key: 'name',
      title: () => {
        return (
          <div>
            Name
            {filterName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', filterName, setFilterName, getData),
    },
    {
      key: 'job_description_id',
      title: () => {
        return (
          <div>
            Position Applied For
            {filterPosition && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterPosition}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'job_description_id',
      render: (text,record) => (record.job_description?.name),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', filterPosition, setfilterPosition, getData),
    },
    {
      key: 'email',
      title: () => {
        return (
          <div>
            Email
            {filterEmail && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmail}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'email',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', filterEmail, setfilterEmail, getData),
    },
    {
      key: 'mobile_no',
      title: () => {
        return (
          <div>
            Mobile No
            {filterMobile && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterMobile}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'mobile_no',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(' Mobile No', filterMobile, setfilterMobile, getData),
    },
    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
            {filterStatus.length > 0 && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:{' '}
                  <span style={{ color: 'green' }}>
                    {filterStatus.map(item => RECRUITMENT_STATUS_NAME[item]).join(', ')}
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (status) => {
        const statusName = RECRUITMENT_STATUS_NAME[status] || 'Unknown';
        return <span>{statusName}</span>;
      },
      ...getCheckboxFilterProps(
        'status',
        RECRUITMENT_STATUS_DROPDOWN_OPTIONS,
        filterStatus,
        changeValues,
        getData
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Recruiments') && (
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
            {Base.hasRights('Edit Recruiments') && (
              <CButton
                color="primary"
                shape="rounded-pill"
                className="text-white btn-sm"
                onClick={() =>
                  Base.setHashAction({ edit: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Recruiments') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('recruiments', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}

            {record.status === APPROVAL_STATUS_APPROVE && (
              <Link to={`/employees#add:1&add_by_recruitment:${record.id}`}>
                <CButton
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  color="info"
                >
                  <CIcon icon={cilArrowThickRight} />
                </CButton>
              </Link>
            )}


          </>
        )
      },
    },

  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    getData('', '', { order: 'descend', columnKey: 'id' })
  }, [])

  const { isAdding, editId, viewId } = params

  return (
    <>

      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}

        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}


        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          viewOnly={viewId}


        />
      )}



      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Recruitments</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>

                    {Base.hasRights('Add Recruiments') && defaultBranch !== 0 && (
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
                <br></br>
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
