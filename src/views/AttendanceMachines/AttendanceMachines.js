import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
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

export default function AttendanceMachines() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('attendance_machines', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterCompanyId, setFilterCompanyId] = useState('')
  const [companies, setCompanies] = useState([])
  const [filterCompanyName, setFilterCompanyName] = useState('')
  const [filterName, setFilterName] = useState('')
  const [filterIpAddress, setFilterIpAddress] = useState('')
  const [filterPort, setFilterPort] = useState('')
  const [filterComputerIp, setFilterComputerIp] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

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
      'attendance_machines',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        company_id: filterCompanyId,
        name: filterName,
        ip_address: filterIpAddress,
        port: filterPort,
        computer_ip: filterComputerIp,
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
      key: 'ip_address',
      title: () => {
        return (
          <div>
            Ip Address
            {filterIpAddress && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIpAddress}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'ip_address',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('ip_address', filterIpAddress, setFilterIpAddress, getData),
    },

    {
      key: 'port',
      title: () => {
        return (
          <div>
            Port
            {filterPort && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterPort}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'port',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('port', filterPort, setFilterPort, getData),
    },

    {
      key: 'computer_ip',
      title: () => {
        return (
          <div>
            Port
            {filterComputerIp && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterComputerIp}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'computer_ip',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('computer_ip', filterComputerIp, setFilterComputerIp, getData),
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
              onClick={() => Base.deleteData('attendance_machines', record.id, getData)}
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
                <CCardTitle className="text-white">Attendance Machine</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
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
