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
import { IsMonthlyLeaveApplicableOptions } from 'src/helpers/commons/dropdownOptions'

export default function Designations() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('designations', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterId, setFilterId] = useState('')
  const [filterName, setFilterName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterIsMonthlyLeaveApplicable, setFilterIsMonthlyLeaveApplicable] = useState('')
  const [filterOvertimeStartAfter, setFilterOvertimeStartAfter] = useState('')

  const changeValues = (key, val) => {
    if (key === 'is_monthly_leave_applicable') {
      setFilterIsMonthlyLeaveApplicable(val.value)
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
      'designations',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        name: filterName,
        is_monthly_leave_applicable: filterIsMonthlyLeaveApplicable,
        overtime_start_after: filterOvertimeStartAfter,
        id: filterId,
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
      key: 'id',
      title: () => {
        return (
          <div>
            id
            {filterId && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterId}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('id', filterId, setFilterId, getData),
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
      key: 'employee_count',
      title: () => {
        return <div>Employee Count</div>
      },
      dataIndex: 'employee_count',
      sorter: false,
    },
    {
      key: 'is_officer',
      title: () => {
        return <div>Is Officer</div>
      },
      dataIndex: 'is_officer',
      render: (isOfficer) => {
        return isOfficer == 1 ? 'Yes' : 'No'
      },
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('is_officer',  getData),
    },
    {
      key: 'sort_order',
      title: () => {
        return <div>Sort Order</div>
      },
      dataIndex: 'sort_order',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('sort_order',  getData),
    },

    {
      key: 'is_monthly_leave_applicable',
      title: () => {
        return (
          <div>
            Is Monthly Leave Applicable
            {filterIsMonthlyLeaveApplicable && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "{filterIsMonthlyLeaveApplicable === 1 ? 'Yes' : 'No'}"
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'is_monthly_leave_applicable',
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      render: (value) => {
        let color = 'blue'
        if (value === 1) {
          color = 'green'
        } else if (value === 2) {
          color = 'red'
        }
        return <span style={{ color }}>{value === 1 ? 'Yes' : value === 2 ? 'No' : 'N/A'}</span>
      },
      ...getDropdownSearchProps(
        'is_monthly_leave_applicable',
        IsMonthlyLeaveApplicableOptions,
        changeValues,
        'Select Monthly Leave Applicable',
        getData,
      ),
    },

    {
      key: 'overtime_start_after',
      title: () => {
        return (
          <div>
            OverTime Start After
            {filterOvertimeStartAfter && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterOvertimeStartAfter}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'overtime_start_after',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'overtime_start_after',
        filterOvertimeStartAfter,
        setFilterOvertimeStartAfter,
        getData,
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Designations') && (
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
            {Base.hasRights('Edit Designations') && (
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
            {Base.hasRights('Delete Designations') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('designations', record.id, getData)}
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
                <CCardTitle className="text-white">Designations</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  {/* <CCol md={2}>
                    <CFormInput
                      placeholder="Search Name"
                      value={filterName}
                      onChange={(ev) => setFilterName(ev.target.value)}
                    />
                  </CCol> */}
                  <CCol md={12}>
                    {/* <CButton color="primary" onClick={() => getData()}>
                      Search
                    </CButton> */}
                    {Base.hasRights('Add Designations') && (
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
