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
import { useNavigate } from 'react-router-dom'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import WidgetCompanySelector from '../../widgets/Selectors/WidgetCompanySelector'
import { cilCheck, cilPencil, cilTrash, cilUser } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import UserRole from './UserRole'
import BaseListing from 'src/BaseListings'

export default function Users() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('users', params)
  const [isLoading, setIsLoading] = useState(false)
  const [data, setData] = useState([])
  const [filterCompanyId, setFilterCompanyId] = useState(0)
  const [companies, setCompanies] = useState([])
  const [filterCompanyName, setFilterCompanyName] = useState('')
  const [filterName, setFilterName] = useState('')
  const [filterEmail, setFilterEmail] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [visible, setVisible] = useState(false)
  const [userId, setUserId] = useState(0)
  const navigate = useNavigate()
  const item = { is_active: true }

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    setVisible(false)
    setUserId(0)
    getData()
  }

  const changeValues = (val) => {
    setFilterCompanyId(val.value)
    setFilterCompanyName(val.label)
  }

  const setUserRole = (id) => {
    setUserId(id)
    setVisible(true)
  }

  // data Table columns
  const columns = [
    {
      key: 'id',
      title: 'ID',
      dataIndex: 'id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'company_id',
      title: 'Company',
      render: (record) => record.company.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'employee_id',
      title: 'Employee Id',
      render: (record) => record.employee_id,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'name',
      title: 'name',
      dataIndex: 'name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'email',
      title: 'Email',
      dataIndex: 'email',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'is_active',
      title: 'Active',
      dataIndex: 'is_active',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, item) => {
        return (
          <span style={{ color: item.is_active ? 'green' : 'red' }}>
            {item.is_active ? 'Yes' : 'No'}
          </span>
        )
      },
    },

    {
      key: 'role',
      title: 'Role',
      dataIndex: 'role',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            <CButton
              color="primary"
              className="btn-sm"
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
              onClick={() => Base.deleteData('users', record.id, getData)}
            >
              <CIcon icon={cilTrash} />
            </CButton>
            <CButton
              onClick={() => navigate(`/user-permissions`, { state: { id: record.id } })}
              className="text-white btn-sm"
              shape="rounded-pill"
              color="secondary "
            >
              <CIcon icon={cilUser} />
            </CButton>
            <CButton
              onClick={() => setUserRole(record.id)}
              className="text-white btn-sm"
              shape="rounded-pill"
              color="success"
            >
              <CIcon icon={cilCheck} />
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

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'users',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        company_id: filterCompanyId,
        name: filterName,
        email: filterEmail,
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

  useEffect(() => {
    Base.dropdownData('companies', {}, [setCompanies], 1)
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && (
        <Form onClose={() => onClose()} companies={companies} editId={editId} viewOnly={viewId} />
      )}

      {editId > 0 && (
        <Form onClose={() => onClose()} companies={companies} editId={editId} viewOnly={viewId} />
      )}
      {viewId > 0 && (
        <Form onClose={() => onClose()} companies={companies} editId={viewId} viewOnly={viewId} />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Users</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={3}>
                    <WidgetCompanySelector
                      companies={companies}
                      displayValue={filterCompanyName}
                      value={filterCompanyId}
                      placeholder="Select Company"
                      onChange={(values) => changeValues(values)}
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
                      placeholder="Search Email"
                      value={filterEmail}
                      onChange={(ev) => setFilterEmail(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={3}>
                    <CButton color="primary" onClick={() => getData()}>
                      Search
                    </CButton>
                    <CButton
                      color="success"
                      className="text-white"
                      style={{ marginLeft: '1%' }}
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
          {visible && userId > 0 && (
            <UserRole visible={visible} setVisible={() => onClose()} userId={userId} />
          )}
        </CRow>
      )}
    </>
  )
}
