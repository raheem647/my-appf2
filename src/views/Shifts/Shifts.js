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
import { YesNoOptions } from 'src/helpers/commons/dropdownOptions'

export default function Shifts() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('shifts', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterName, setFilterName] = useState('')
  const [filterFrom, setFilterFrom] = useState('')
  const [filterTo, setFilterTo] = useState('')
  const [filterIsDayChanged, setFilterIsDayChanged] = useState('')
  const [filterHoliday, setFilterHoliday] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterIsFridayShift, setFilterIsFridayShift] = useState('')

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    if (key === 'is_friday_shift') {
      setFilterIsFridayShift(val.value)
    }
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
      'shifts',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        branch_id: filterBranchId,
        name: filterName,
        from: filterFrom,
        to: filterTo,
        is_day_changed: filterIsDayChanged,
        holiday: filterHoliday,
        is_friday_shift: filterIsFridayShift,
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
      key: 'from',
      title: () => {
        return (
          <div>
            From
            {filterFrom && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterFrom}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'from',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('from', filterFrom, setFilterFrom, getData),
    },

    {
      key: 'to',
      title: () => {
        return (
          <div>
            To
            {filterTo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterTo}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'to',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('to', filterTo, setFilterTo, getData),
    },

    {
      key: 'time_duration',
      title: 'Duration',
      dataIndex: 'time_duration',
      render: (text) => {
        return <span style={{ color: 'blue' }}>{text}</span>
      },
    },

    {
      key: 'holiday',
      title: () => {
        return (
          <div>
            holiday
            {filterHoliday && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterHoliday}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'holiday',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('holiday', filterHoliday, setFilterHoliday, getData),
    },

    {
      key: 'is_day_changed',
      title: () => {
        return (
          <div>
            Day Changed
            {filterIsDayChanged && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIsDayChanged}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'is_day_changed',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('is_day_changed', filterIsDayChanged, setFilterIsDayChanged, getData),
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
      key: 'grace_in',
      title: () => {
        return <div>Grace In</div>
      },
      dataIndex: 'grace_in',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('sort_order',  getData),
    },
    {
      key: 'grace_out',
      title: () => {
        return <div>Grace Out</div>
      },
      dataIndex: 'grace_out',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('sort_order',  getData),
    },

    {
      key: 'is_friday_shift',
      title: () => {
        return (
          <div>
            Is Friday Shift
            {filterIsFridayShift && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "{filterIsFridayShift === 1 ? 'Yes' : 'No'}"
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'is_friday_shift',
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
        'is_friday_shift',
        YesNoOptions,
        changeValues,
        'Select Friday Shift',
        getData,
      ),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Shifts') && (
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
            {Base.hasRights('Edit Shifts') && (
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
            {Base.hasRights('Delete Shifts') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('shifts', record.id, getData)}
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
    Base.dropdownData('branches', {}, [setBranches], 1)
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params

  return (
    <>
      {isAdding && (
        <Form onClose={() => onClose()} branches={branches} editId={editId} viewOnly={viewId} />
      )}

      {editId > 0 && (
        <Form onClose={() => onClose()} branches={branches} editId={editId} viewOnly={viewId} />
      )}
      {viewId > 0 && (
        <Form onClose={() => onClose()} branches={branches} editId={viewId} viewOnly={viewId} />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Shifts</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  {/* <CCol md={3}>
                    <WidgetBranchSelector
                      branches={branches}
                      displayValue={filterBranchName}
                      value={filterBranchId}
                      placeholder="Select Branch"
                      onChange={(values) => changeValues('branch_id', values)}
                      reloadDropdownData={()=>Base.dropdownData('branches', {}, [setBranches], 1)}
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
                      type="time"
                      value={filterFrom}
                      onChange={(ev) => setFilterFrom(ev.target.value)}
                    />
                  </CCol>
                  <CCol md={2}>
                    <CFormInput
                      type="time"
                      value={filterTo}
                      onChange={(ev) => setFilterTo(ev.target.value)}
                    />
                  </CCol> */}
                  <CCol md={12}>
                    {/* <CButton color="primary" onClick={() => getData()}>
                      Search
                    </CButton> */}
                    {Base.hasRights('Add Shifts') && (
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
