import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilPencil, cilTrash, cilList } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

export default function WarehousePermissions() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('warehouse_permissions', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [users, setUsers] = useState([])
  const [warehouses, setWarehouses] = useState([])

  const [FilterID, setFilterID] = useState('')
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterUserId, setFilterUserId] = useState(0)
  const [filterUserName, setFilterUserName] = useState('')
  const [filterWarehouseId, setFilterWarehouseId] = useState(0)
  const [filterWarehouseName, setFilterWarehouseName] = useState('')

  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const onTableChange = (pagination, filter, sorter) => {
    setPageSize(pagination.pageSize)
    setCurrentPage(pagination.current)
    getData(pagination.current, pagination.pageSize, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'warehouse_permissions',
      {
        _page_index: page || currentPage,
        _page_size: size || pageSize,
        _sort_order: sorter || [],
        id: FilterID,
        branch_id: filterBranchId,
        user_id: filterUserId,
        warehouse_id: filterWarehouseId,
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
      }
    )
  }

  const changeValues = (key, val) => {
    switch (key) {
      case 'branch_id':
        setFilterBranchId(val.value)
        setFilterBranchName(val.label)
        break
      case 'user_id':
        setFilterUserId(val.value)
        setFilterUserName(val.label)
        break
      case 'warehouse_id':
        setFilterWarehouseId(val.value)
        setFilterWarehouseName(val.label)
        break
      default:
        break
    }
  }

  const columns = [
    {
      key: 'id',
      width: '5%',
      title: () => (
        <div>
          ID
          {FilterID && (
            <>
              <br />
              <span style={{ color: 'blue' }}>Filtering: <span style={{ color: 'green' }}>"{FilterID}"</span></span>
            </>
          )}
        </div>
      ),
      dataIndex: 'id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    {
      key: 'branch_id',
      width: '20%',
      title: () => (
        <div>
          Branch
          {filterBranchName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>Filtering: <span style={{ color: 'green' }}>"{filterBranchName}"</span></span>
            </>
          )}
        </div>
      ),
      render: (text, record) => record.branch?.name || '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('branch_id', branches, changeValues, 'Select Branch', getData),
    },
    {
      key: 'user_id',
      width: '20%',
      title: () => (
        <div>
          User
          {filterUserName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>Filtering: <span style={{ color: 'green' }}>"{filterUserName}"</span></span>
            </>
          )}
        </div>
      ),
      render: (text, record) => record.user?.name || '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('user_id', users, changeValues, 'Select User', getData),
    },
    {
      key: 'warehouse_id',
      width: '20%',
      title: () => (
        <div>
          Warehouse
          {filterWarehouseName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>Filtering: <span style={{ color: 'green' }}>"{filterWarehouseName}"</span></span>
            </>
          )}
        </div>
      ),
      render: (text, record) => record.warehouse?.name || '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('warehouse_id', warehouses, changeValues, 'Select Warehouse', getData),
    },
    {
      key: 'action',
      width: '20%',
      title: 'Action',
      render: (record) => (
        <>
          {Base.hasRights('View Warehouse Permissions') && (
            <CButton
              className="text-white btn-sm"
              color="success"
              shape="rounded-pill"
              onClick={() =>
                Base.setHashAction({ view: record.id }, (value) =>
                  setParams((prev) => ({ ...prev, ...value }))
                )
              }
              style={{ marginRight: '5px' }}
            >
              <CIcon icon={cilList} />
            </CButton>
          )}
          {Base.hasRights('Edit Warehouse Permissions') && (
            <CButton
              className="text-white btn-sm"
              color="primary"
              shape="rounded-pill"
              onClick={() =>
                Base.setHashAction({ edit: record.id }, (value) =>
                  setParams((prev) => ({ ...prev, ...value }))
                )
              }
              style={{ marginRight: '5px' }}
            >
              <CIcon icon={cilPencil} />
            </CButton>
          )}
          {Base.hasRights('Delete Warehouse Permissions') && (
            <CButton
              className="text-white btn-sm"
              color="danger"
              shape="rounded-pill"
              onClick={() => Base.deleteData('warehouse_permissions', record.id, getData)}
            >
              <CIcon icon={cilTrash} />
            </CButton>
          )}
        </>
      ),
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData('branches,users,warehouses', {}, [setBranches, setUsers, setWarehouses], 1)
    getData('', '', { order: 'descend', columnKey: 'id' })
  }, [])

  const { isAdding, editId, viewId } = params

  return (
    <>
      {isAdding && (
        <Form
          onClose={onClose}
          editId={editId || viewId}
          viewOnly={viewId}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          users={users}
          reloadUsers={() => Base.dropdownData('users', {}, [setUsers], 1)}
          warehouses={warehouses}
          reloadWarehouses={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
        />
      )}
      {editId > 0 && (
        <Form
          onClose={onClose}
          editId={editId || viewId}
          viewOnly={viewId}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          users={users}
          reloadUsers={() => Base.dropdownData('users', {}, [setUsers], 1)}
          warehouses={warehouses}
          reloadWarehouses={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={onClose}
          editId={editId || viewId}
          viewOnly={viewId}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          users={users}
          reloadUsers={() => Base.dropdownData('users', {}, [setUsers], 1)}
          warehouses={warehouses}
          reloadWarehouses={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md={12}>
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Warehouse Permissions</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Warehouse Permissions') && (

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
