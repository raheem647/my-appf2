import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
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
import { cilCheck, cilFile, cilList, cilPencil, cilTrash, cilX } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { ApprovalStatusOptions } from 'src/helpers/commons/dropdownOptions'
import InternshipFormPDF from 'src/PDF/InternshipFormPDF'

export default function Internships() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('internships', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterInterneeName, setFilterInterneeName] = useState('')
  const [filterAddress, setFilterAddress] = useState('')
  const [filterCity, setFilterCity] = useState('')
  const [filterMobilePhone, setFilterMobilePhone] = useState('')
  const [filterEmail, setFilterEmail] = useState('')
  const [filterCnic, setFilterCnic] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterApprovalStatus, setApprovalStatus] = useState(0)

  const getPdfData = (id) => {
    wtApiCall(
      'internships/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        InternshipFormPDF(data)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const changeValues = (key, val) => {
    if (key === 'approval_status') {
      setApprovalStatus(val.value)
    }
  }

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
      'internships',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        internee_name: filterInterneeName,
        address: filterAddress,
        city: filterCity,
        mobile_phone: filterMobilePhone,
        email: filterEmail,
        cnic: filterCnic,
        approval_status: filterApprovalStatus,
      },
      'get',
      (response) => {
        // console.log(response)
        setData(response.data.data)
        setTotalRecords(response.data.total)
        setDisplayFromCount(response.data.from)
        setDisplayToCount(response.data.to)
        setApprovalStatus(response.data.approval_status)
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const approve = (id, action) => {
    wtApiCall(
      'approve_internship/' + id,
      {
        action: action,
      },
      'post',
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
      key: 'full_name',
      title: () => {
        return (
          <div>
            Full Name
            {filterInterneeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterInterneeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'full_name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('full_name', filterInterneeName, setFilterInterneeName, getData),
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
      ...getColumnSearchProps('email', filterEmail, setFilterEmail, getData),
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
      key: 'address',
      title: () => {
        return (
          <div>
            Address
            {filterAddress && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterAddress}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'address',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('address', filterAddress, setFilterAddress, getData),
    },
    {
      key: 'city',
      title: () => {
        return (
          <div>
            City
            {filterCity && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCity}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'city',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('city', filterCity, setFilterCity, getData),
    },
    {
      key: 'mobile_phone',
      title: () => {
        return (
          <div>
            Mobile Phone
            {filterMobilePhone && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterMobilePhone}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'mobile_phone',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('mobile_phone', filterMobilePhone, setFilterMobilePhone, getData),
    },

    {
      key: 'approval_status',
      title: () => {
        return (
          <div>
            Approval Status
            {filterApprovalStatus && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "
                    {filterApprovalStatus === 1
                      ? 'Approved By'
                      : filterApprovalStatus === 2
                      ? 'Rejected By'
                      : filterApprovalStatus === 3
                      ? 'Pending'
                      : ''}
                    "
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'approval_status',
        ApprovalStatusOptions,
        changeValues,
        'Select Status',
        getData,
      ),
      render: (record) => {
        return (
          <>
            {record.approval_status === 1 && (
              <span style={{ color: 'green' }}>Approved By {record.approved_by.name}</span>
            )}
            {record.approval_status === 2 && (
              <span style={{ color: 'red' }}>Rejected By {record.approved_by.name}</span>
            )}
            {record.approval_status === 0 && Base.hasRights('Approve Internships') && (
              <>
                <CButton
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  color="success"
                  onClick={() => approve(record.id, 'approve', 'first')}
                >
                  <CIcon icon={cilCheck} />
                </CButton>
                <CButton
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  color="danger"
                  onClick={() => approve(record.id, 'reject', 'first')}
                >
                  <CIcon icon={cilX} />
                </CButton>
              </>
            )}
          </>
        )
      },
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Internships') && (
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
            {Base.hasRights('Edit Internships') && record.approval_status === 0 && (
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
            {Base.hasRights('Delete Internships') && record.approval_status === 0 && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('internships', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="info"
              onClick={() => getPdfData(record.id)}
            >
              <CIcon icon={cilFile} />
            </CButton>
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
                <CCardTitle className="text-white">Internships</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Internships') && (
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
