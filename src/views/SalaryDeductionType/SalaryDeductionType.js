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

export const SALARY_DEDUCTION_TYPE_APPLY_THROUGH_AMOUNT = 1
export const SALARY_DEDUCTION_TYPE_APPLY_THROUGH_PERCENTAGE = 2

export const SALARY_DEDUCTION_TYPE_APPLY_THROUGH_NAMES = {
  1: 'Amount',
  2: 'Percentage',
}

export const SALARY_DEDUCTION_TYPE_APPLY_THROUGH_DROPDOWN_OPTIONS = [
  {
    value: SALARY_DEDUCTION_TYPE_APPLY_THROUGH_AMOUNT,
    label: SALARY_DEDUCTION_TYPE_APPLY_THROUGH_NAMES[SALARY_DEDUCTION_TYPE_APPLY_THROUGH_AMOUNT],
  },
  {
    value: SALARY_DEDUCTION_TYPE_APPLY_THROUGH_PERCENTAGE,
    label:
      SALARY_DEDUCTION_TYPE_APPLY_THROUGH_NAMES[SALARY_DEDUCTION_TYPE_APPLY_THROUGH_PERCENTAGE],
  },
]

export const SALARY_DEDUCTION_TYPE_APPLY_ON_BASIC_SALARY = 1
export const SALARY_DEDUCTION_TYPE_APPLY_ON_GROSS_SALARY = 2

export const SALARY_DEDUCTION_TYPE_APPLY_ON_NAMES = {
  1: 'Basic Salary',
  2: 'Gross Salary',
}

export const SALARY_DEDUCTION_TYPE_APPLY_ON_DROPDOWN_OPTIONS = [
  {
    value: SALARY_DEDUCTION_TYPE_APPLY_ON_BASIC_SALARY,
    label: SALARY_DEDUCTION_TYPE_APPLY_ON_NAMES[SALARY_DEDUCTION_TYPE_APPLY_ON_BASIC_SALARY],
  },
  {
    value: SALARY_DEDUCTION_TYPE_APPLY_ON_GROSS_SALARY,
    label: SALARY_DEDUCTION_TYPE_APPLY_ON_NAMES[SALARY_DEDUCTION_TYPE_APPLY_ON_GROSS_SALARY],
  },
]

export default function SalaryDeductionType() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('salary_deduction_type', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterName, setFilterName] = useState('')
  const [filterApplyThrough, setFilterApplyThrough] = useState('')
  const [filterApplyOn, setFilterApplyOn] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const changeValues = (key, val) => {
    if (key === 'apply_through') {
      setFilterApplyThrough(val.value)
    }
    if (key === 'apply_on') {
      setFilterApplyOn(val.value)
    }
  }

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  // handling pagination and sorting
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
      'salary_deduction_type',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        apply_through: filterApplyThrough,
        apply_on: filterApplyOn,
        name: filterName,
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
      key: 'apply_through',
      title: () => {
        return (
          <div>
            Apply Through
            {filterApplyThrough !== '' && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "{filterApplyThrough === 1 ? 'Amount' : 'Percentage'}"
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'apply_through',
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      render: (value) => {
        return <span>{value === 1 ? 'Amount' : value === 2 ? 'Percentage' : 'N/A'}</span>
      },
      ...getDropdownSearchProps(
        'apply_through',
        SALARY_DEDUCTION_TYPE_APPLY_THROUGH_DROPDOWN_OPTIONS,
        changeValues,
        'Select Apply Through',
        getData,
      ),
    },
    {
      key: 'apply_on',
      title: () => {
        return (
          <div>
            Apply On
            {filterApplyOn !== '' && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "{filterApplyOn === 1 ? 'Basic Salary' : 'Gross Salary'}"
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'apply_on',
      sorter: true,
      sortDirections: ['ascend', 'descend'],

      render: (value) => {
        return <span>{value === 1 ? 'Basic Salary' : value === 2 ? 'Gross Salary' : 'N/A'}</span>
      },
      ...getDropdownSearchProps(
        'apply_on',
        SALARY_DEDUCTION_TYPE_APPLY_ON_DROPDOWN_OPTIONS,
        changeValues,
        'Select Apply On',
        getData,
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Salary Deduction Type') && (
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
            {Base.hasRights('Edit Salary Deduction Type') && (
              <CButton
                className="btn-sm"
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
            {Base.hasRights('Delete Salary Deduction Type') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('salary_deduction_type', record.id, getData)}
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
                <CCardTitle className="text-white">Salary Deduction Type</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Salary Deduction Type') && (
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
