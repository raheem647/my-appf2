import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import { wtGetFromLocalStorage } from 'src/helpers/commons/LocalStorage'
import ItemTabs from 'src/widgets/tabs/ItemTabs'
import { useLocation } from 'react-router-dom'
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import { SALE_ORDER_CURRENCY_SYMBOL } from 'src/models/sale-orders'

export default function ItemSaleOrders() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('employee_on_moves', params)
  const { state } = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [FilterItemName, setFilterItemName] = useState('')
  const [FilterRate, setFilterRate] = useState()
  const [FilterUnitPrice, setFilterUnitPrice] = useState()
  const [FilterQuantity, setFilterQuantity] = useState()
  const [FilterTaxAmount, setFilterTaxAmount] = useState()
  const [DiscountAmount, setDiscountAmount] = useState("")
  const [FilterNetTotal, setFilterNetTotal] = useState()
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
      'item_sale_orders',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        item_id: state.item_id,
        code: FilterItemName,
        rate: FilterRate,
        unit_price: FilterUnitPrice,
        quantity: FilterQuantity,
        tax_amount: FilterTaxAmount,
        net_total: FilterNetTotal,
        discount_amount: DiscountAmount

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
      key: 'sale_order_id',
      title: () => {
        return (
          <div>
            Sale Order Code
            {FilterItemName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>{FilterItemName}</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'sale_order_id',
      render: (text, record) => (record.sale_order.code),

      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('sale_order', FilterItemName, setFilterItemName, getData),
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
                  Filtering:<span style={{ color: 'green' }}>"{FilterUnitPrice}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'unit_price',
      sorter: true,
      render: (text) => (wtFormatRoundedValue(text, SALE_ORDER_CURRENCY_SYMBOL)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', FilterUnitPrice, setFilterUnitPrice, getData),
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Quantity
            {FilterQuantity && (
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
      sorter: true,
      render: (text) => (wtRoundValue(text)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'discount_amount',
      title: () => {
        return (
          <div>
            Discount Amount
            {DiscountAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{DiscountAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'discount_amount',
      render: (text) => (wtFormatRoundedValue(text, SALE_ORDER_CURRENCY_SYMBOL)),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('discount_amount', DiscountAmount, setDiscountAmount, getData),
    },
    {
      key: 'tax_amount',
      title: () => {
        return (
          <div>
            Tax Amount
            {FilterTaxAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterTaxAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'tax_amount',
      render: (text) => (wtFormatRoundedValue(text, SALE_ORDER_CURRENCY_SYMBOL)),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('tax_amount', FilterTaxAmount, setFilterTaxAmount, getData),
    },
    {
      key: 'net_total',
      title: () => {
        return (
          <div>
            Net Total
            {FilterNetTotal && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterNetTotal}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'net_total',
      sorter: true,
      render: (text) => (wtFormatRoundedValue(text, SALE_ORDER_CURRENCY_SYMBOL)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('net_total', FilterNetTotal, setFilterNetTotal, getData),
    },

  ]

  useEffect(() => {
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      <ItemTabs tab_id={2} viewId={state.item_id} item={state.item} />
      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCardTitle style={{ color: 'blue', padding: '5px' }}>{state.item.code}-{state.item.name}</CCardTitle>
          </CCol>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Sales Orders</CCardTitle>
              </CCardHeader>
              <CCardBody>

                {/* <br /> */}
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
