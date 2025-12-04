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
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'


export default function EmployeeHealthCard({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [parties, setParties] = useState([])
  const [filterCardNo, setFilterCardNo] = useState('')
  const [filterIssuanceDate, setFilterIssuanceDate] = useState('')
  const [filterValidUpto, setFilterValidUpto] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewOnly, setViewOnly] = useState(false)
  const { state } = useLocation()

  // Add party filter states
  const [partyFilter, setPartyFilter] = useState('')
  const [partyId, setPartyId] = useState('')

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

  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const changeValues = (key, val) => {
    if (key === 'party_id') {
      setPartyId(val.value)
      setPartyFilter(val.label)
    }
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_health_cards',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        employee_id: employee_id,
        party_id: partyId,
        card_no: filterCardNo,
        issuance_date: filterIssuanceDate,
        valid_upto: filterValidUpto,
      },
      'get',
      (response) => {
        console.log(response);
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

  const columns = [
    {
      key: 'party_id',
      title: () => {
        return (
          <div>
            Party/Company
            {partyFilter && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{partyFilter}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.party ? record.party.name : '',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'party_id',
        parties,
        changeValues,
        'Select Supplier/Company',
        getData,
      ),
    },
    {
      key: 'card_no',
      title: () => {
        return (
          <div>
            Card Number
            {filterCardNo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCardNo}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'card_no',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('card_no', filterCardNo, setFilterCardNo, getData),
    },
    {
      key: 'issuance_date',
      title: () => {
        return (
          <div>
            Issuance Date
            {filterIssuanceDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterIssuanceDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'issuance_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (date) => date ? new Date(date).toLocaleDateString() : '-',
      ...getColumnSearchProps('issuance_date', filterIssuanceDate, setFilterIssuanceDate, getData),
    },
    {
      key: 'valid_upto',
      title: () => {
        return (
          <div>
            Valid Up To
            {filterValidUpto && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterValidUpto}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'valid_upto',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (date) => date ? new Date(date).toLocaleDateString() : '-',
      ...getColumnSearchProps('valid_upto', filterValidUpto, setFilterValidUpto, getData),
    },
    {
      key: 'remarks',
      title: 'Remarks',
      dataIndex: 'remarks',
      render: (text) => text ? (text.length > 50 ? text.substring(0, 50) + '...' : text) : '-',
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Employee Health Card') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Employee Health Card') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Employee Health Card') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_health_cards', record.id, getData)}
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
    // Fetch parties like in itemQuotation
    Base.dropdownData('parties', {}, [setParties], 1)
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
          parties={parties}
          reloadParties={() => Base.dropdownData('parties', {}, [setParties], 1)}
        />
      ) : (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardBody>
                <h4>Employee Health Card</h4>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Employee Health Card') && (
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
