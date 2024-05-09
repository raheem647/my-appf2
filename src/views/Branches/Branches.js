import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CFormInput,
  CRow,
} from '@coreui/react'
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

export default function Branches() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('branches', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterCompanyId, setFilterCompanyId] = useState('')
  const [companies, setCompanies] = useState([])
  const [filterCompanyName, setFilterCompanyName] = useState('')
  const [filterName, setFilterName] = useState('')
  const [filterAddress, setFilterAddress] = useState('')
  const [filterPhone, setFilterPhone] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterIsVisible, setFilterIsVisible] = useState('')

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'company_id') {
      setFilterCompanyId(val.value)
      setFilterCompanyName(val.label)
    }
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
      'branches',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        company_id: filterCompanyId,
        name: filterName,
        address: filterAddress,
        phone: filterPhone,
        is_visible: filterIsVisible,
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
      key: 'company_id',
      title: () => {
        return (
          <div>
            Company
            {filterCompanyName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCompanyName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.company.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('company_id', companies, changeValues, 'Select Company', getData),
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
      key: 'phone',
      title: () => {
        return (
          <div>
            Phone
            {filterPhone && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterPhone}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'phone',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('phone', filterPhone, setFilterPhone, getData),
    },

    {
      key: 'is_visible',
      title: () => {
        return (
          <div>
            Is Visible
            {filterIsVisible && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIsVisible}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'is_visible',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('is_visible', filterIsVisible, setFilterIsVisible, getData),
      render: (value) => {
        let color = 'blue'
        if (value === 1) {
          color = 'green'
        } else if (value === 2) {
          color = 'red'
        }
        return <span style={{ color }}>{value === 1 ? 'Yes' : value === 2 ? 'No' : 'N/A'}</span>
      },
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
            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="danger"
              onClick={() => Base.deleteData('branches', record.id, getData)}
            >
              <CIcon icon={cilTrash} />
            </CButton>
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData('companies', {}, [setCompanies], 1)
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
            <CCard>
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Branches</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  {/* <CCol md={3}>
                    <WidgetCompanySelector
                      companies={companies}
                      displayValue={filterCompanyName}
                      value={filterCompanyId}
                      placeholder="Select Company"
                      onChange={(values) => changeValues('company_id', values)}
                      reloadDropdownData={() =>
                        Base.dropdownData('companies', {}, [setCompanies], 1)
                      }
                    />
                  </CCol>
                  <CCol md={2}>
                    <CFormInput
                      placeholder="Search Name"
                      value={filterName}
                      onChange={(ev) => setFilterName(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={2}>
                    <CFormInput
                      placeholder="Search Address"
                      value={filterAddress}
                      onChange={(ev) => setFilterAddress(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={2}>
                    <CFormInput
                      placeholder="Search Phone"
                      value={filterPhone}
                      onChange={(ev) => setFilterPhone(ev.target.value)}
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
            </CCard>
          </CCol>
        </CRow>
      )}
    </>
  )
}
