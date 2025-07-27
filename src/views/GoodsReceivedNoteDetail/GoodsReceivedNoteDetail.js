import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'
import { useNavigate } from 'react-router-dom'
import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import PurchaseOrderTab from 'src/widgets/tabs/PurchaseOrderTabs'
import CIcon from '@coreui/icons-react'
import { cilList, cilRecycle } from '@coreui/icons'

export default function GoodsReceivedNoteDetail() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('goods_received_notes', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [Customers, setCustomers] = useState([])
  const [projects, setProjects] = useState([])
  const navigate = useNavigate()
  const [FilterGRNCode, setFilterGRNCode] = useState('')
  const [FilterPOCode, setFilterPOCode] = useState('')
  const [FilterItemUnit, setFilterItemUnit] = useState('')
  const [FilterQuantity, setFilterQuantity] = useState('')
  const [FilterReceivedQuantity, setFilterReceivedQuantity] = useState('')
  const [FilterProjectName, setFilterProjectName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [FilterCustomerId, setFilterCustomerId] = useState('')
  const [Items, setItems] = useState([])
  const [ItemUnits, setItemUnits] = useState([])
  const [ItemBrands, setItemBrands] = useState([])
  const [FilterCustomerName, setFilterCustomerName] = useState('')
  const [FilterItemId, setFilterItemId] = useState('')
  const [FilterItemId2, setFilterItemId2] = useState('')
  const [FilterItemName, setFilterItemName] = useState('')
  const [FilterItemUnitId, setFilterItemUnitId] = useState('')
  const [FilterItemUnitName, setFilterItemUnitName] = useState('')
  const [FilterItemBrandId, setFilterItemBrandId] = useState('')
  const [FilterItemBrandName, setFilterItemBrandName] = useState('')

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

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
      'goods_received_note_details',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        party_id: FilterCustomerId,
        project_name: FilterProjectName,
        grn_code: FilterGRNCode,
        po_code: FilterPOCode,
        item_id: FilterItemId,
        item_unit_id: FilterItemUnitId,
        item_brand_id: FilterItemBrandId,
        quantity: FilterQuantity,
        received_quantity: FilterReceivedQuantity,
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
    if (key === 'customer_id') {
      setFilterCustomerId(val.value)
      setFilterCustomerName(val.label)
    }
    if (key === 'item_id') {
      setFilterItemId(val.value)
      setFilterItemName(val.label)
    }
    if (key === 'item_unit_id') {
      setFilterItemUnitId(val.value)
      setFilterItemUnitName(val.label)
    }
    if (key === 'item_brand_id') {
      setFilterItemBrandId(val.value)
      setFilterItemBrandName(val.label)
    }
  }

  const columns = [
    {
      key: 'id',
      title: () => {
        return (
          <div>
            GRN NO#
            {FilterGRNCode && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterGRNCode}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.goods_received_note?.code,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('grn_code', FilterGRNCode, setFilterGRNCode, getData),
    },
    {
      key: 'purchase_order_id',
      title: () => {
        return (
          <div>
            PO NO#
            {FilterPOCode && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterPOCode}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.goods_received_note?.purchase_order?.code,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('po_code', FilterPOCode, setFilterPOCode, getData),
    },
    {
      key: 'supplier',
      title: () => {
        return (
          <div>
            Vendor
            {FilterCustomerName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterCustomerName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.goods_received_note?.party?.name,
      ...getDropdownSearchProps('customer_id', Customers, changeValues, 'Select Vendor', getData),
    },
    {
      key: 'project',
      title: () => {
        return (
          <div>
            Project
            {FilterProjectName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterProjectName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.goods_received_note?.project?.name,
      ...getColumnSearchProps('project_name', FilterProjectName, setFilterProjectName, getData),
    },
    {
      key: 'item_name',
      title: () => {
        return (
          <div>
            Item Name
            {FilterItemName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterItemName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      render: (text, record) => record.item?.name,
      ...getDropdownSearchProps('item_id', Items, changeValues, 'Select Item', getData),
    },
    {
      key: 'item_brand_id',
      sorter: true,
      title: () => {
        return (
          <div>
            Brand
            {FilterItemBrandName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterItemBrandName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.item_brand?.name,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('item_brand_id', ItemBrands, changeValues, 'Select Brand', getData),
    },
    {
      key: 'item_unit_id',
      title: () => {
        return (
          <div>
            Unit
            {FilterItemUnitName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterItemUnitName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      render: (text, record) => record.item_unit?.name,
      ...getDropdownSearchProps(
        'item_unit_id',
        ItemUnits,
        changeValues,
        'Select Item Unit',
        getData,
      ),
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Ordered Qty
            {FilterQuantity !== '' && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterQuantity}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'quantity',
      sorter: false,
      render: (quantity) => wtFormatRoundedValue(quantity, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'receiving_quantity',
      title: () => {
        return (
          <div>
            Received Qty.
            {FilterReceivedQuantity !== "" && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterReceivedQuantity}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'receiving_quantity',
      sorter: true,
      render: (quantity) => wtFormatRoundedValue(quantity, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'receiving_quantity',
        FilterReceivedQuantity,
        setFilterReceivedQuantity,
        getData,
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {'View Goods Received Note Detail' && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() =>
                  (window.location.href = `/goods_recevied_note#view:${record.goods_received_note?.id}`)
                }
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
          </>
        )
      },
    },
    // {
    //   key: 'status',
    //   title: 'Status',
    //   render: (text, record) => record.goods_received_note?.status_name,
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    // },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData(
      'vendors,projects,items,item_units,item_brands',
      {},
      [setCustomers, setProjects, setItems, setItemUnits, setItemBrands],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      <PurchaseOrderTab tab_id={5} />

      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Goods Received Note Details</CCardTitle>
            </CCardHeader>
            <CCardBody>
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
    </>
  )
}
