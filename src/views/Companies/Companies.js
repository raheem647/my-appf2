import { CButton, CCardBody, CCardHeader, CCardTitle, CCol, CFormInput, CRow } from '@coreui/react'
import React, { useEffect, useRef, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { deleteData } from '../../BaseListings2'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import BaseListing from 'src/BaseListings'

export default function Companies() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('companies', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterName, setFilterName] = useState('')
  const [filterEmail, setFilterEmail] = useState('')
  const [filterAddress, setFilterAddress] = useState('')
  const [filterCountry, setFilterCountry] = useState('')
  const [filterCity, setFilterCity] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'companies',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        name: filterName,
        email: filterEmail,
        city: filterCity,
        country: filterCountry,
        address: filterAddress,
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
      key: 'country',
      title: () => {
        return (
          <div>
            Country
            {filterCountry && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCountry}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'country',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('country', filterCountry, setFilterCountry, getData),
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
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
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
            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="danger"
              onClick={() => deleteData('companies', record.id, getData)}
            >
              <CIcon icon={cilTrash} />
            </CButton>
          </>
        )
      },
    },
  ]

  //handling pagination and sorting
  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }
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
            <div className="card card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Companies</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  {/* <CCol md={2}>
                    <CFormInput
                      placeholder="Search Name"
                      value={filterName}
                      onChange={(ev) => setFilterName(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={2}>
                    <CFormInput
                      placeholder="Search Email"
                      value={filterEmail}
                      onChange={(ev) => setFilterEmail(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={2}>
                    <CFormInput
                      placeholder="Search Country"
                      value={filterCountry}
                      onChange={(ev) => setFilterCountry(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={2}>
                    <CFormInput
                      placeholder="Search City"
                      value={filterCity}
                      onChange={(ev) => setFilterCity(ev.target.value)}
                    />
                  </CCol> */}
                  <CCol md={12}>
                    {/* <CButton color="primary" onClick={() => getData()}>
                      Search
                    </CButton> */}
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
            </div>
          </CCol>
        </CRow>
      )}
    </>
  )
}
