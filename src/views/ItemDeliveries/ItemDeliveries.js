import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import ItemTabs from 'src/widgets/tabs/ItemTabs'
import { useLocation } from 'react-router-dom'
import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import { SALE_ORDER_CURRENCY_SYMBOL } from 'src/models/sale-orders'
export default function ItemSaleOrders() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const { state } = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [FilterProjectName, setFilterProjectName] = useState('')
  const [FilterCustomerName, setFilterCustomerName] = useState('')
  const [FilterRate, setFilterRate] = useState()
  const [FilterOrderDeliveryNo, setFilterOrderDeliveryNo] = useState('')
  const [FilterSaleOrderNo, setFilterSaleOrderNo] = useState('')
  const [FilterUnitPrice, setFilterUnitPrice] = useState()
  const [FilterQuantity, setFilterQuantity] = useState()
  const [FilterDQuantity, setFilterDQuantity] = useState()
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
      'item_deliveries',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        item_id: state.item_id,
        sale_order_delivery_id:FilterOrderDeliveryNo,
        sale_order_id:FilterSaleOrderNo,
        delivering_quantity:FilterDQuantity,
        unit_price: FilterUnitPrice,
        quantity: FilterQuantity,
        project_name:FilterProjectName,
        customer_name:FilterCustomerName,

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
      key: 'sale_order_delivery_id',
      title: () => {
        return (
          <div>
            Sale Order Delivery No
            {FilterOrderDeliveryNo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>{FilterOrderDeliveryNo}</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'sale_order_delivery_id',
      render: (text, record) => (record.sale_order_delivery.code),

      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('sale_order_delivery_id', FilterOrderDeliveryNo, setFilterOrderDeliveryNo, getData),
    },
    {
      key: 'sale_order_id',
      title: () => {
        return (
          <div>
            Sale Order No
            {FilterSaleOrderNo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: '' }}>{FilterOrderDeliveryNo}</span>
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
      ...getColumnSearchProps('sale_order_id', FilterSaleOrderNo, setFilterSaleOrderNo, getData),
    },
    {
      key: 'name',
      title: () => {
        return (
          <div>
            Customer
            {FilterCustomerName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: '' }}>{FilterCustomerName}</span>
                </span>
              </>
             )} 
          </div>
        )
      },
      dataIndex: 'name',
      render: (text, record) => (record.sale_order_delivery.party.name),
      // sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', FilterCustomerName, setFilterCustomerName, getData),
    },
    {
      key: 'name',
      title: () => {
        return (
          <div>
            Project
            {FilterProjectName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: '' }}>{FilterProjectName}</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'name',
      render: (text, record) => (record.sale_order_delivery.project.name),
      // sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', FilterProjectName, setFilterProjectName, getData),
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
                  Filtering:<span style={{ color: '' }}>"{FilterUnitPrice}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'unit_price',
      sorter: false,
      render: (text, record) => (wtRoundValue(record.sale_order_detail.unit_price,SALE_ORDER_CURRENCY_SYMBOL)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('unit_price', FilterUnitPrice, setFilterUnitPrice, getData),
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Ordered Quantity
            {FilterQuantity && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: '' }}>"{FilterQuantity}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'quantity',
      sorter: false,
      render: (text, record) => (wtRoundValue(record.sale_order_detail.quantity)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'delivering_quantity',
      title: () => {
        return (
          <div>
            Delivering Quantity
            {FilterDQuantity && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: '' }}>"{FilterDQuantity}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'delivering_quantity',
      sorter: false,
      render: (text) => (wtRoundValue(text)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('delivering_quantity', FilterDQuantity, setFilterDQuantity, getData),
    },
  ]
  useEffect(() => {
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      <ItemTabs tab_id={3} viewId={state.item_id} item={state.item} />
      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCardTitle style={{ color: 'blue', padding: '5px' }}>{state.item.code}-{state.item.name}</CCardTitle>
          </CCol>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Item Deliveries</CCardTitle>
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
