import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilRecycle } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
} from 'src/widgets/Filters/ColumnSearch'
import { useNavigate } from 'react-router-dom'
import PurchesOrderTab from 'src/widgets/tabs/PurchaseOrderTabs'

export default function DeletedGRNs() {
  const Base = new BaseListing('deleted_goods_received_notes')
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [projects, setProjects] = useState([])
  const [customers, setCustomers] = useState([])
  const [filterDeletedAt, setFilterDeletedAt] = useState('')

  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterCustomerId, setFilterCustomerId] = useState(0)
  const [filterCustomerName, setFilterCustomerName] = useState('')
  const [filterProjectName, setFilterProjectName] = useState('')
  const [filterProjectId, setFilterProjectId] = useState(0)
  const [filterCode, setFilterCode] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const navigate = useNavigate()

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
      'goods_recevied_note_deleted',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        project: filterProjectName,
        project_id: filterProjectId,
        party_id: filterCustomerId,
        code: filterCode,
        branch_id: filterBranchId,
        deleted_at: filterDeletedAt,
        deleted_true: true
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

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    if (key === 'project_id') {
      setFilterProjectId(val.value)
      setFilterProjectName(val.label)
    }
    if (key === 'party_id') {
      setFilterCustomerId(val.value)
      setFilterCustomerName(val.label)
    }
  }

  const handleRestore = (id) => {
    if (confirm('Are you sure you want to restore this GRN?')) {
      wtApiCall(
        'goods_received_note/' + id + '/restore',
        {},
        'put',
        (response) => {
          lzNotifySuccessMessage(response.data)
          getData()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }

  // data Table columns
  const columns = [
    {
      key: 'code',
      title: () => {
        return (
          <div>
            GRN#
            {filterCode && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCode}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'code',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('code', filterCode, setFilterCode, getData),
    },
    {
      key: 'branch_id',
      title: () => {
        return (
          <div>
            Branch
            {filterBranchName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBranchName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.branch.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'branch_id',
        branches,
        changeValues,
        'Select Company Branch',
        getData,
      ),
    },
    {
      key: 'party_id',
      title: () => {
        return (
          <div>
            Customer
            {filterCustomerName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCustomerName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      dataIndex: 'party_id',
      render: (text, record) => record.party.name,
      ...getDropdownSearchProps('party_id', customers, changeValues, 'Select Customer', getData),
    },
    {
      key: 'project_id',
      title: () => {
        return (
          <div>
            Project
            {filterProjectName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterProjectName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      dataIndex: 'project_id',
      render: (text, record) => record.project.name,
         ...getDropdownSearchProps('project_id', projects, changeValues, 'Select Project', getData,),
    },
    {
      key: 'deleted_at',
      title: () => {
        return (
          <div>
            Deleted At
            {filterDeletedAt && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDeletedAt}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'deleted_at',
      render: (deleted_at) => {
        const date = new Date(deleted_at);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
      },
      sorter: true,
      ...getColumnSearchProps('deleted_at', filterDeletedAt, setFilterDeletedAt, getData, {
        inputType: 'date', // This tells the search component to use a date input
        dateFormat: 'DD/MM/YYYY' // Optional: specify the display format
      }),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Goods Received Note') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => (window.location.href = `/goods_recevied_note#view:${record.id}`)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}

          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData(
      'branches,projects,customers',
      {},
      [setBranches, setProjects, setCustomers],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'deleted_at' })
  }, [])

  return (
    <>
      <PurchesOrderTab tab_id={6} />

      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Deleted Goods Received Notes</CCardTitle>
            </CCardHeader>
            <CCardBody>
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
    </>
  )
}