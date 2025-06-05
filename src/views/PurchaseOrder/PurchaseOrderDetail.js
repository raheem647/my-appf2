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
import CIcon from '@coreui/icons-react'
import { cilList, cilRecycle } from '@coreui/icons'


import PurchaseOrderTab from 'src/widgets/tabs/PurchaseOrderTabs'
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'

export default function PurchaseOrderDetail() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('purchase_orders', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [suppliers, setSuppliers] = useState([])
  const [projects, setProjects] = useState([])
  const [filterSupplierId, setFilterSupplierId] = useState(0)
  const [filterSupplierName, setFilterSupplierName] = useState('')

  const navigate = useNavigate()
  const [FilterID, setFilterID] = useState('')
  const [FilterCode, setFilterCode] = useState('')
  const [FilterItemId, setFilterItemId] = useState('')
  const [FilterItemName, setFilterItemName] = useState('')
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
      'purchase_order_details',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        supplier_id: filterSupplierId,
        supplier_name: filterSupplierName,
        project_name: FilterProjectName,
        id: FilterID,
        po_id: FilterCode,
        item_name: FilterItemName,
        item_id: FilterItemId,
        item_brand: FilterItemBrand,
        item_unit: FilterItemUnit,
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
    if (key === 'supplier_id') {
      setFilterSupplierId(val.value)
      setFilterSupplierName(val.label)
    }
  }

  const columns = [

    {
      key: 'purchase_order_id',
       title: () => {
        return (
          <div>
            PO#
            {FilterCode && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterCode}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'purchase_order_id',
      render: (text, record) => record.purchase_order?.code,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('purchase_order_code', FilterCode, setFilterCode, getData),
    },
    {
      key: 'purchase_order_id',
      title: () => {
        return (
          <div>
            Supplier Name
            {filterSupplierName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterSupplierName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      render: (text, record) => record.purchase_order?.party?.name,
      ...getColumnSearchProps('Supplier Name', filterSupplierName, setFilterSupplierName, getData),
    },
    {
      key: 'purchase_order_id',
       title: () => {
        return (
          <div>
            Project
            {FilterProjectName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{FilterProjectName}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      sorter: true,
      render: (text, record) => record.purchase_order?.project?.name,
      ...getColumnSearchProps('Project Name', FilterProjectName, setFilterProjectName, getData),
    },
    {
      key: 'item_id',
       title: () => {
        return (
          <div>
           Item ID
            {FilterItemId && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{FilterItemId}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      dataIndex: 'item_id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => record.item?.id,
      ...getColumnSearchProps('item_id', FilterItemId, setFilterItemId, getData),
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
                  Filtering: <span style={{ color: 'green' }}> "{FilterItemName}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      sorter: true,
      render: (text, record) => record.item?.name,
      ...getColumnSearchProps('item_name', FilterItemName, setFilterItemName, getData),
    },
    {
      key: 'item_brand_id',
      title: () => {
        return (
          <div>
           Brand
            {FilterItemBrand && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{FilterItemBrand}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      dataIndex: 'item_brand_id',
      render: (text, record) => record.item_brand?.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('item_brand', FilterItemBrand, setFilterItemBrand, getData),
    },
    {
      key: 'unit_price',
      title: () => {
        return (
          <div>
           Unit
            {FilterItemUnit && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{FilterItemUnit}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      dataIndex: 'unit_price',
      sorter: true,
      render: (text, record) => record.item_unit?.name,
      ...getColumnSearchProps('unit_price', FilterItemUnit, setFilterItemUnit, getData),
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
           Qty
            {FilterQuantity && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{FilterQuantity}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      dataIndex: 'quantity',
      sorter: true,
      render: (quantity) => wtFormatRoundedValue(quantity, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'unit_price',
      title: () => {
        return (
          <div>
           Unit Price
            {FilterUnitPrice && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{FilterUnitPrice}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      dataIndex: 'unit_price',
      sorter: true,
      render: (price) => wtFormatRoundedValue(price, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('unit_price', FilterUnitPrice, setFilterUnitPrice, getData),
    },
    {
      key: 'sub_total',
      title: () => {
        return (
          <div>
           Value Excluding Taxes
            {FilterSubTotal && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{FilterSubTotal}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      dataIndex: 'sub_total',
      sorter: true,
      render: (price) => wtFormatRoundedValue(price, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('sub_total', FilterSubTotal, setFilterSubTotal, getData),
    },
    {
      key: 'tax_amount',
      title: () => {
        return (
          <div>
           Taxes
            {FilterTaxAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{FilterTaxAmount}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
      dataIndex: 'tax_amount',
      sorter: true,
      render: (tax) => wtFormatRoundedValue(tax, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('tax_amount', FilterTaxAmount, setFilterTaxAmount, getData),
    },
    {
      key: 'net_total',
      title: () => {
        return (
          <div>
           'Value Including Taxes
            {FilterNetTotal && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}> "{FilterNetTotal}" </span>
                </span>
              </>
            )
            }
          </div>
        )
      },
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
                onClick={() => (window.location.href = `/purchase_order#view:${record.purchase_order?.id}`)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
          </>
        )
      },
    }

  ];

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData(
      'suppliers',
      {},
      [setSuppliers],
      1,
    )
    Base.dropdownData(
      'projects',
      {},
      [setProjects],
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