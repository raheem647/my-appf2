import {
  CCol,
  CRow,
  CCardBody,
  CCard,
  CCardHeader,
  CCardTitle,
  CFormInput,
  CButton,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessage } from 'src/helpers/commons/notifications'
import WidgetCompanySelector from 'src/widgets/Selectors/WidgetCompanySelector'
import Form from './Form'
import DataTable from 'src/widgets/DataTables/DataTable'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import RowCount from 'src/widgets/DataTables/RowCount'
import BaseListing from 'src/BaseListings'

export default function Roles() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('roles', params)
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [filtername, setName] = useState('')
  const [companies, setCompanies] = useState([])
  const [filterCompanyName, setFilterCompanyName] = useState('')
  const [filterCompanyId, setFilterCompanyId] = useState(0)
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
      key: 'name',
      title: 'name',
      dataIndex: 'name',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'show_all_employees',
      title: 'Show All Employees',
      dataIndex: 'show_all_employees',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <span style={{ color: record.show_all_employees === 1 ? 'red' : 'green' }}>{record.show_all_employees === 1 ? 'Yes' : 'No'}</span>
      )
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            <CButton
              color="success"
              shape="rounded-pill"
              className="text-white"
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
              onClick={() =>
                Base.setHashAction({ edit: record.id }, (value) =>
                  setParams((prev) => ({ ...prev, ...value })),
                )
              }
            >
              <CIcon icon={cilPencil} />
            </CButton>

            <CButton
              className="text-white"
              shape="rounded-pill"
              color="danger"
              onClick={() => Base.deleteData('roles', record.id, getData)}
            >
              <CIcon icon={cilTrash} />
            </CButton>
          </>
        )
      },
    },
  ]

  const getData = (page = '', size = '', sorter = {}) => {
    if (filterCompanyId) {
      setIsLoading(true)
      wtApiCall(
        'roles',
        {
          _page_index: page ? page : currentPage,
          _page_size: size ? size : pageSize,
          _sort_order: sorter ? sorter : [],
          company_id: filterCompanyId,
          name: filtername,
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
          lzNotifyErrorMessage(error)
          setIsLoading(false)
        },
      )
    }
  }

  const changeValues = (key, ev) => {
    if (key == 'company_id') {
      setFilterCompanyId(ev.value)
      setFilterCompanyName(ev.label)
    }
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
        <Form
          onClose={() => onClose()}
          companyId={filterCompanyId}
          editId={editId}
          viewOnly={viewId}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          companyId={filterCompanyId}
          editId={editId}
          viewOnly={viewId}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          companyId={filterCompanyId}
          editId={viewId}
          viewOnly={viewId}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Roles</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={3}>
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
                      value={filtername}
                      onChange={(ev) => setName(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={3}>
                    <CButton color="primary" onClick={() => getData()} style={{ marginLeft: '1%' }}>
                      Search
                    </CButton>
                    {filterCompanyId !== 0 && (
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
                    )}
                  </CCol>
                </CRow>
                <br />
                <CRow>
                  <CCol md={12}>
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
                  </CCol>
                </CRow>
              </CCardBody>
            </CCard>
          </CCol>
        </CRow>
      )}
    </>
  )
}
