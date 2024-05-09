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
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'

export default function FamilyParticulars({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterRelationship, setFilterRelationship] = useState('')
  const [filterName, setFilterName] = useState('')
  const [filterDateOfBirth, setFilterDateOfBirth] = useState('')
  const [filterCnic, setFilterCnic] = useState('')
  const [filterOccupation, setFilterOccupation] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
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
      'family_particulars',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        relationship: filterRelationship,
        name: filterName,
        date_of_birth: filterDateOfBirth,
        cnic: filterCnic,
        occupation: filterOccupation,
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
      ...getColumnSearchProps('relationship', filterRelationship, setFilterRelationship, getData),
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
      key: 'date_of_birth',
      title: () => {
        return (
          <div>
            Date of Birth
            {filterDateOfBirth && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDateOfBirth}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'date_of_birth',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('date_of_birth', filterDateOfBirth, setFilterDateOfBirth, getData),
      render: (text) => {
        return <span style={{ color: '' }}>{wtGetDateMonthYearFormat(text)}</span>
      }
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
      key: 'occupation',
      title: () => {
        return (
          <div>
            Occupation
            {filterOccupation && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterOccupation}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'occupation',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('occupation', filterOccupation, setFilterOccupation, getData),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Family Particulars') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Family Particulars') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Family Particulars') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('family_particulars', record.id, getData)}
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
                <h4>Family Particulars</h4>
                <CRow>
                  {/* <CCol md={2}>
                    <WidgetSelector
                      options={relationshipOptions}
                      placeholder="Search Relationship"
                      selectedValue={filterRelationship}
                      onChange={(values) => setFilterRelationship(values.value)}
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
                    <WidgetDatePicker
                      value={filterDateOfBirth}
                      setDate={setFilterDateOfBirth}
                      placeholder="Select Date of Birth"
                    />
                  </CCol>
                  <CCol md={2}>
                    <CnicInput
                      placeholder="Search Cnic"
                      value={filterCnic}
                      onChange={(ev) => setFilterCnic(ev.target.value)}
                    />
                  </CCol> */}

                  <CCol md={12}>
                    {/* <CButton
                      color="warning"
                      className="text-white"
                      onClick={() => setIsMore(!isMore)}
                    >
                      More
                    </CButton>
                    <CButton color="primary" onClick={() => getData()} style={{ marginLeft: '1%' }}>
                      Search
                    </CButton> */}
                    {Base.hasRights('Add Family Particulars') && (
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
                {/* {isMore && (
                  <>
                    <br />
                    <CRow>
                      <CCol md={2}>
                        <CFormInput
                          placeholder="Search Occupation"
                          value={filterOccupation}
                          onChange={(ev) => setFilterOccupation(ev.target.value)}
                        />
                      </CCol>
                    </CRow>
                  </>
                )} */}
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
