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
} from 'src/widgets/Filters/ColumnSearch'
import { useNavigate } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilList, cilRecycle } from '@coreui/icons'

import PurchaseOrderTab from 'src/widgets/tabs/PurchaseOrderTabs'
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'

export default function PurchaseOrderDetail() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('purchase_orders', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [projects, setProjects] = useState([])
  const [Items, setItems] = useState([])
  const [ItemUnits, setItemUnits] = useState([])
  const [ItemBrands, setItemBrands] = useState([])
  const [CustomerId, setCustomerId] = useState('')
  const [VendorName, setFilterVendorName] = useState('')
  const navigate = useNavigate()
  const [FilterID, setFilterID] = useState('')
  const [FilterCode, setFilterCode] = useState('')
  const [FilterItemBrand, setFilterItemBrand] = useState('')
  const [FilterItemUnit, setFilterItemUnit] = useState('')
  const [FilterQuantity, setFilterQuantity] = useState('')
  const [FilterUnitPrice, setFilterUnitPrice] = useState('')
  const [FilterTotalPrice, setFilterTotalPrice] = useState('')
  const [FilterSubTotal, setFilterSubTotal] = useState('')
  const [FilterTaxAmount, setFilterTaxAmount] = useState('')
  const [FilterNetTotal, setFilterNetTotal] = useState('')
  const [FilterProjectName, setFilterProjectName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [customers, setCustomers] = useState([])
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

  const getData = (
    page = '',
    size = '',
    sorter = { order: 'descend', columnKey: 'created_at' },
  ) => {
    setIsLoading(true)
    if (Object.keys(sorter).length === 0 || sorter === null) {
      sorter = { order: 'descend', columnKey: 'created_at' }
    }
    const pageIndex = typeof page === 'number' ? page : parseInt(page, 10) || currentPage
    wtApiCall(
      'purchase_order_details',
      {
        _page_index: pageIndex,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        party_id: CustomerId,
        project_name: FilterProjectName,
        code: FilterCode,
        item_name: FilterItemName,
        item_brand: FilterItemBrand,
        item_unit: FilterItemUnit,
        item_id: FilterItemId,
        item_unit_id: FilterItemUnitId,
        item_brand_id: FilterItemBrandId,
        quantity: FilterQuantity,
        unit_price: FilterUnitPrice,
        total_price: FilterTotalPrice,
        sub_total: FilterSubTotal,
        tax_amount: FilterTaxAmount,
        net_total: FilterNetTotal,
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
    if (key === 'party_id') {
      setCustomerId(val.value)
      setFilterVendorName(val.label)
    }
    if (key === 'item_id') {
      setFilterItemId2(val.value)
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
      key: 'purchase_order_id',
      title: 'PO#',
      dataIndex: 'purchase_order_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      defaultSortOrder: 'descend',
      render: (text, record) => record.purchase_order?.code,
      ...getColumnSearchProps('po_id', FilterCode, setFilterCode, getData),
    },
    {
      key: 'supplier_name',
      title: () => {
        return (
          <div>
            Vendor
            {VendorName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{VendorName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.purchase_order?.party?.name,
      ...getDropdownSearchProps('party_id', customers, changeValues, 'Select Vendor', getData),
    },
    {
      key: 'project_id',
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
      sorter: false,
      render: (text, record) => record.purchase_order?.project?.name,
      ...getColumnSearchProps('project', FilterProjectName, setFilterProjectName, getData),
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
      title: 'Qty',
      dataIndex: 'quantity',
      sorter: true,
      render: (quantity) => wtFormatRoundedValue(quantity, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'unit_price',
      title: 'Unit Price',
      dataIndex: 'unit_price',
      sorter: true,
      render: (price) => wtFormatRoundedValue(price, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('unit_price', FilterUnitPrice, setFilterUnitPrice, getData),
    },
    {
      key: 'sub_total',
      title: 'Value Excluding Taxes',
      dataIndex: 'sub_total',
      sorter: true,
      render: (price) => wtFormatRoundedValue(price, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('sub_total', FilterSubTotal, setFilterSubTotal, getData),
    },
    {
      key: 'tax_amount',
      title: 'Taxes',
      dataIndex: 'tax_amount',
      sorter: true,
      render: (tax) => wtFormatRoundedValue(tax, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('tax_amount', FilterTaxAmount, setFilterTaxAmount, getData),
    },
    {
      key: 'net_total',
      title: 'Value Including Taxes',
      dataIndex: 'net_total',
      sorter: true,
      render: (total) => wtFormatRoundedValue(total, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('net_total', FilterNetTotal, setFilterNetTotal, getData),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Purchase Order') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() =>
                  (window.location.href = `/purchase_order#view:${record.purchase_order_id}`)
                }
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
      <PurchaseOrderTab tab_id={2} />

      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Purchase Order Details</CCardTitle>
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
