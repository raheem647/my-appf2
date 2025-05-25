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
import { cilCheck, cilList, cilPencil, cilTrash, cilX, cilXCircle } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

export default function ItemBrands() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('item_brands', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterName, setFilterName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [Warehouses, setWarehouses] = useState([])
  const [FromWarehouseId, setFromWarehouseId] = useState('')
  const [FromWarehouseName, setFromWarehouseName] = useState('')
  const [ToWarehouseId, setToWarehouseId] = useState('')
  const [ToWarehouseName, setToWarehouseName] = useState('')

  const INVENTPRY_TRANSFER_STATUS_JUST_PLACED = 1
  const INVENTPRY_TRANSFER_STATUS_APPROVED = 2
  const INVENTPRY_TRANSFER_STATUS_CANCELLED = 3

  const INVERTORY_TRANSFER_STATUS_NAME = {
    1: 'Just Pleaced',
    2: 'Approved',
    3: 'Cancelled',
  }

  const INVENTPRY_TRANSFER_DROPDOWN_OPTIONS = [
    {
      value: INVENTPRY_TRANSFER_STATUS_JUST_PLACED,
      label: INVERTORY_TRANSFER_STATUS_NAME[INVENTPRY_TRANSFER_STATUS_JUST_PLACED],
    },
    {
      value: INVENTPRY_TRANSFER_STATUS_APPROVED,
      label: INVERTORY_TRANSFER_STATUS_NAME[INVENTPRY_TRANSFER_STATUS_APPROVED],
    },
    {
      value: INVENTPRY_TRANSFER_STATUS_CANCELLED,
      label: INVERTORY_TRANSFER_STATUS_NAME[INVENTPRY_TRANSFER_STATUS_CANCELLED],
    },
  ]

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'from_warehouse_id') {
      setFromWarehouseId(val.value)
      setFromWarehouseName(val.value)
    }
    if (key === 'to_warehouse_id') {
      setToWarehouseId(val.value)
      setToWarehouseName(val.value)
    }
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
      'inventory_transfer',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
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
  // data Table columns
  const columns = [
    {
      key: 'from_warehouse_id',
      width: '25%',
      title: () => {
        return (
          <div>
            From Warehouse
            {FromWarehouseName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FromWarehouseName}"</span>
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
        Warehouses,
        changeValues,
        'Select From Warehouse',
        getData,
      ),
    },
    {
      key: 'to_warehouse_id',
      width: '25%',
      title: () => {
        return (
          <div>
            To Warehouse
            {ToWarehouseName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{ToWarehouseName}"</span>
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
        Warehouses,
        changeValues,
        'Select To Warehouse',
        getData,
      ),
    },
    {
      key: 'name',
      title: () => {
        return (
          <div>
            Status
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
      render: (text, record) => {
        return <span>{INVERTORY_TRANSFER_STATUS_NAME[record.status]}</span>
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', filterName, setFilterName, getData),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {record.status === INVENTPRY_TRANSFER_STATUS_JUST_PLACED &&
            record.status !== INVENTPRY_TRANSFER_STATUS_CANCELLED &&
            Base.hasRights('Approve Inventory Transfer') ? (
              <CButton
                color="success"
                className="text-white btn-sm"
                shape="rounded-pill"
                title="Approve"
                onClick={() => handleStatus(INVENTPRY_TRANSFER_STATUS_APPROVED, record.id)}
              >
                <CIcon icon={cilCheck} />
              </CButton>
            ) : record.status === INVENTPRY_TRANSFER_STATUS_APPROVED ? (
              <span style={{ color: 'green' }}>
                Approved By {record.approved_by ? record.approved_by.name : '-'} <br />{' '}
                {record.approved_at}
              </span>
            ) : (
              ''
            )}
            {
            record.status !== INVENTPRY_TRANSFER_STATUS_APPROVED &&
            record.status !== INVENTPRY_TRANSFER_STATUS_CANCELLED &&
            Base.hasRights('Approve Inventory Transfer') ? (
              <CButton
                color="danger"
                className="text-white btn-sm"
                shape="rounded-pill"
                title="Cancel"
                onClick={() => handleStatus(INVENTPRY_TRANSFER_STATUS_CANCELLED, record.id)}
              >
                <CIcon icon={cilX} />
              </CButton>
            ) : record.status === INVENTPRY_TRANSFER_STATUS_CANCELLED ? (
              <span style={{ color: 'red' }}>
                Cancelled By {record.cancelled_by ? record.cancelled_by.name : '-'} <br />{' '}
                {record.cancelled_at}
              </span>
            ) : (
              ''
            )}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData('warehouses', {}, [setWarehouses], 1)
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && <Form onClose={() => onClose()} />}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Inventory Transfer</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Item Brands') && (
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
