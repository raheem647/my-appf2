import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useLocation } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'

export default function NextOfKins({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterName, setFilterName] = useState('')
  const [filterRelationship, setFilterRelationship] = useState('')
  const [filterCnic, setFilterCnic] = useState('')
  const [filterMobileNO, setFilterMobileNO] = useState('')
  const [filterHomePhone, setFilterHomePhone] = useState('')
  const [filterPermanentAddress, setFilterPermanentAddress] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [isMore, setIsMore] = useState(false)
  const [viewOnly, setViewOnly] = useState(false)
  const { state } = useLocation()

  const onClose = () => {
    setIsAdding(false)
    setViewOnly(false)
    setEditId(0)
    getData()
  }

  const onEdit = (editId) => {
    setEditId(editId)
    setIsAdding(true)
  }

  const onView = (editId) => {
    setEditId(editId)
    setIsAdding(true)
    setViewOnly(true)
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
      'next_of_kins',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        name: filterName,
        relationship: filterRelationship,
        cnic: filterCnic,
        mobile_no: filterMobileNO,
        home_phone: filterHomePhone,
        permanent_address: filterPermanentAddress,
        employee_id: employee_id,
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
      key: 'relationship',
      title: () => {
        return (
          <div>
            Relationship
            {filterRelationship && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterRelationship}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'relationship',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('ralationship', filterRelationship, setFilterRelationship, getData),
    },

    {
      key: 'cnic',
      title: () => {
        return (
          <div>
            CNIC
            {filterCnic && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCnic}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'cnic',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('cnic', filterCnic, setFilterCnic, getData),
    },

    {
      key: 'mobile_no',
      title: () => {
        return (
          <div>
            Mobile no.
            {filterMobileNO && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterMobileNO}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'mobile_no',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('mobile_no', filterMobileNO, setFilterMobileNO, getData),
    },

    {
      key: 'home_phone',
      title: () => {
        return (
          <div>
            Home Phone
            {filterHomePhone && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterHomePhone}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'home_phone',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('home_phone', filterHomePhone, setFilterHomePhone, getData),
    },

    {
      key: 'permanent_address',
      title: () => {
        return (
          <div>
            Permanent Address
            {filterPermanentAddress && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterPermanentAddress}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'permanent_address',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'permanent_address',
        filterPermanentAddress,
        setFilterPermanentAddress,
        getData,
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Next Of Kins') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Next Of Kins') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Next Of Kins') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('next_of_kins', record.id, getData)}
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
    getData()
  }, [])

  return (
    <>
      {isAdding ? (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          employee_id={employee_id}
        />
      ) : (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardBody>
                <h4>Next Of kins</h4>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Next Of Kins') && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() => setIsAdding(true)}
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
