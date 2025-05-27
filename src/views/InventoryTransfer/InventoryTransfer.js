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
import { cilCheck, cilList, cilPencil, cilTrash, cilX, cilArrowThickRight } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps
} from 'src/widgets/Filters/ColumnSearch'

// Status constants
const INVENTORY_TRANSFER_STATUS_JUST_PLACED = 1
const INVENTORY_TRANSFER_STATUS_APPROVED = 2
const INVENTORY_TRANSFER_STATUS_CANCELLED = 3

const INVENTORY_TRANSFER_STATUS_NAME = {
  [INVENTORY_TRANSFER_STATUS_JUST_PLACED]: 'Just Placed',
  [INVENTORY_TRANSFER_STATUS_APPROVED]: 'Approved',
  [INVENTORY_TRANSFER_STATUS_CANCELLED]: 'Cancelled'
}

const INVENTORY_TRANSFER_STATUS_DROPDOWN_OPTIONS = [
  {
    value: INVENTORY_TRANSFER_STATUS_JUST_PLACED,
    label: INVENTORY_TRANSFER_STATUS_NAME[INVENTORY_TRANSFER_STATUS_JUST_PLACED]
  },
  {
    value: INVENTORY_TRANSFER_STATUS_APPROVED,
    label: INVENTORY_TRANSFER_STATUS_NAME[INVENTORY_TRANSFER_STATUS_APPROVED]
  },
  {
    value: INVENTORY_TRANSFER_STATUS_CANCELLED,
    label: INVENTORY_TRANSFER_STATUS_NAME[INVENTORY_TRANSFER_STATUS_CANCELLED]
  }
]

export default function InventoryTransfer() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('inventory_transfer', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [filterCode, setFilterCode] = useState('')
  const [filterFromWarehouseId, setFilterFromWarehouseId] = useState(0)
  const [filterFromWarehouseName, setFilterFromWarehouseName] = useState('')
  const [filterToWarehouseId, setFilterToWarehouseId] = useState(0)
  const [filterToWarehouseName, setFilterToWarehouseName] = useState('')
  const [filterStatus, setFilterStatus] = useState([])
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

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'inventory_transfer',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        code: filterCode,
        from_warehouse_id: filterFromWarehouseId,
        to_warehouse_id: filterToWarehouseId,
        status: filterStatus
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
    if (key === 'from_warehouse_id') {
      setFilterFromWarehouseId(val.value)
      setFilterFromWarehouseName(val.label)
    }
    if (key === 'to_warehouse_id') {
      setFilterToWarehouseId(val.value)
      setFilterToWarehouseName(val.label)
    }
    if (key === 'status') {
      setFilterStatus(val)
    }
  }

  const handleStatus = (status, id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'inventory_transfer/status/' + id,
        {
          _action: 'status',
          status: status,
        },
        'put',
        (response) => {
          lzNotifySuccessMessage(response.data)
          onClose()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }

  const handleReceiveTransfer = (record) => {
    // Implement receive transfer functionality
    console.log('Receive transfer:', record)
    // You can navigate to a receive transfer form similar to the GRN form
  }
  const columns = [

    {
      key: 'from_warehouse_id',
      title: () => {
        return (
          <div>
            From Warehouse
            {filterFromWarehouseName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterFromWarehouseName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.from_warehouse.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'from_warehouse_id',
        warehouses,
        changeValues,
        'Select From Warehouse',
        getData,
      ),
    },
    {
      key: 'to_warehouse_id',
      title: () => {
        return (
          <div>
            To Warehouse
            {filterToWarehouseName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterToWarehouseName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.to_warehouse.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'to_warehouse_id',
        warehouses,
        changeValues,
        'Select To Warehouse',
        getData,
      ),
    },
    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
            {filterStatus.length > 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "{filterStatus.map(item => INVENTORY_TRANSFER_STATUS_NAME[item] + ',')}"
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (status) => INVENTORY_TRANSFER_STATUS_NAME[status],
      ...getCheckboxFilterProps(
        'status',
        INVENTORY_TRANSFER_STATUS_DROPDOWN_OPTIONS,
        filterStatus,
        changeValues,
        getData
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Inventory Transfer') && (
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
            {Base.hasRights('Edit Inventory Transfer') && (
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
            {Base.hasRights('Delete Inventory Transfer') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('inventory_transfer', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {record.status === INVENTORY_TRANSFER_STATUS_APPROVED &&
              Base.hasRights('Cancel Inventory Transfer') && (
                <CButton
                  color="danger"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  onClick={() => handleStatus(INVENTORY_TRANSFER_STATUS_CANCELLED, record.id)}
                  title="Cancel Transfer"
                >
                  <CIcon icon={cilX} />
                </CButton>
              )}
            {record.status === INVENTORY_TRANSFER_STATUS_JUST_PLACED &&
              Base.hasRights('Approve Inventory Transfer') && (
                <CButton
                  color="success"
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  title="Approve Transfer"
                  onClick={() => handleStatus(INVENTORY_TRANSFER_STATUS_APPROVED, record.id)}
                >
                  <CIcon icon={cilCheck} />
                </CButton>
              )}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData('warehouses', {}, [setWarehouses], 1)
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && (
        <Form
          onClose={() => onClose()}
          warehouses={warehouses}
          reloadWarehouses={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          warehouses={warehouses}
          reloadWarehouses={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          viewOnly={viewId}
          warehouses={warehouses}
          reloadWarehouses={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Inventory Transfers</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Inventory Transfer') && (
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