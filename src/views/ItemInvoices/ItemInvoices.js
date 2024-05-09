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
  const [FilterCustomerName, setFilterCustomerName] = useState('')
  const [FilterProjectName, setFilterProjectName] = useState('')
  const [FilterUnitPrice, setFilterUnitPrice] = useState()
  const [FilterNetTotal, setFilterNetTotal] = useState()
  const [FilterInvoiceQuantity, setFilterInvoiceQuantity] = useState()
  const [FilterInvoiceTotal, setFilterInvoiceTotal] = useState()
  const [FilterTaxAmount, setFilterTaxAmount] = useState()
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
      'item_invoices',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        item_id: state.item_id,
        unit_price: FilterUnitPrice,
        net_total: FilterNetTotal,
        invoice_total:FilterInvoiceTotal,
        invoice_quantity:FilterInvoiceQuantity,
        customer_name:FilterCustomerName,
        project_name:FilterProjectName,
        tax_amount:FilterTaxAmount,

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
  const columns = [
    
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
                  Filtering:<span style={{ color: '' }}>"{FilterCustomerName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'name',
      sorter: true,
      render: (text, record) => (record.party.name),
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
                  Filtering:<span style={{ color: '' }}>"{FilterProjectName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'name',
      sorter: true,
      render: (text, record) => (record.project.name),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', FilterProjectName, setFilterProjectName, getData),
    },
    {
      key: 'invoice_quantity',
      title: () => {
        return (
          <div>
            Invoice Quantity
            {FilterInvoiceQuantity && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: '' }}>"{FilterInvoiceQuantity}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'invoice_quantity',
      sorter: true,
      render: (text) => (wtRoundValue(text)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('invoice_quantity', FilterInvoiceQuantity, setFilterInvoiceQuantity, getData),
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
      sorter: true,
      render: (text) => (wtFormatRoundedValue(text,SALE_ORDER_CURRENCY_SYMBOL)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('unit_price', FilterUnitPrice, setFilterUnitPrice, getData),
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
                  Filtering:<span style={{ color: '' }}>"{FilterTaxAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'tax_amount',
      sorter: true,
      render: (text) => (wtFormatRoundedValue(text,SALE_ORDER_CURRENCY_SYMBOL)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('tax_amount', FilterTaxAmount, setFilterTaxAmount, getData),
    },
    {
      key: 'invoice_total',
      title: () => {
        return (
          <div>
            Invoice Total
            {FilterInvoiceTotal && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: '' }}>"{FilterInvoiceTotal}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'invoice_total',
      sorter: true,
      render: (text) => (wtFormatRoundedValue(text,SALE_ORDER_CURRENCY_SYMBOL)),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('invoice_total', FilterInvoiceTotal, setFilterInvoiceTotal, getData),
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
                  Filtering:<span style={{ color: '' }}>"{FilterNetTotal}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'net_total',
      sorter: true,
      render: (text) => (wtFormatRoundedValue(text,SALE_ORDER_CURRENCY_SYMBOL)),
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
      <ItemTabs tab_id={4} viewId={state.item_id} item={state.item} />
      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCardTitle style={{ color: 'blue', padding: '5px' }}>{state.item.code}-{state.item.name}</CCardTitle>
          </CCol>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Item Invoices</CCardTitle>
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
