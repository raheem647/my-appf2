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
import { reference } from '@popperjs/core'

export default function ItemSaleOrders() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })

  const { state } = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [FilterBranchName, setFilterBranchName] = useState('')
  const [FilterWarehouse, setFilterWarehouse] = useState('')
  const [FilterTransactionDate, setFilterTransactionDate] = useState('')
  const [FilterGoodsIn, setFilterGoodsIn] = useState()
  const [FilterGoodsOut, setFilterGoodsOut] = useState()
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [FilterItemName, setFilterItemName] = useState('')
  const [FilterBrandName, setFilterBrandName] = useState('')
  const [FilterNarration, setFilterNarration] = useState('')
  const [FilterReference, setFilterReference] = useState('')


  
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
      'item_ledger',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        item_id: state.item_id,
        branch_name:FilterBranchName,
        warehouse:FilterWarehouse,
        transaction_date:FilterTransactionDate,
        item_name:FilterItemName,
        brand_name:FilterBrandName,
        reference:FilterReference,
        narration:FilterNarration,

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
            Branch
            {FilterBranchName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterBranchName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'name',
      sorter: false,
      render: (text, record) => (record.branch.name),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', FilterBranchName, setFilterBranchName, getData),
    },
     {
      key: 'wherehouse',
      title: () => {
        return (
          <div>
            Warehouse
            {FilterWarehouse && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: '' }}>"{FilterWarehouse}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'warehouse',
      sorter: false,
      render: (text, record) => (record.warehouse.name),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('warehouse', FilterWarehouse, setFilterWarehouse, getData),
    },
    {
        key: 'transaction_date',
        title: () => {
          return (
            <div>
              Transaction Date
              {FilterTransactionDate && (
                <>
                  <br></br>
                  <span style={{ color: 'blue' }}>
                    Filtering:<span style={{ color: '' }}>"{FilterTransactionDate}"</span>
                  </span>
                </>
              )}
            </div>
          )
        },
        dataIndex: 'transaction_date',
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('warehouse', FilterTransactionDate, setFilterTransactionDate, getData),
      },
      {
        key: 'brand_id',
        title: () => {
          return (
            <div>
              Item Brand
              {FilterBrandName && (
                <>
                  <br></br>
                  <span style={{ color: 'blue' }}>
                    Filtering:<span style={{ color: '' }}>"{FilterBrandName}"</span>
                  </span>
                </>
              )}
            </div>
          )
        },
        dataIndex: 'brand_id',
        sorter: false,
        render: (text, record) => (record.item_brand.name),
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('brand', FilterBrandName, setFilterBrandName, getData),
      },
      {
        key: 'item_id',
        title: () => {
          return (
            <div>
              Item
              {FilterItemName && (
                <>
                  <br></br>
                  <span style={{ color: 'blue' }}>
                    Filtering:<span style={{ color: '' }}>"{FilterItemName}"</span>
                  </span>
                </>
              )}
            </div>
          )
        },
        dataIndex: 'item_id',
        sorter: false,
        render: (text, record) => (record.item.name),
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('item', FilterItemName, setFilterItemName, getData),
      },
      {
        key: 'quantity',
        title: () => {
          return (
            <div>
              Goods In
              {FilterGoodsIn && (
                <>
                  <br></br>
                  <span style={{ color: '' }}>
                    Filtering:<span style={{ color: '' }}>"{FilterGoodsIn}"</span>
                  </span>
                </>
              )}
            </div>
          )
        },
        dataIndex: 'quantity',
        render: (text, record) => (
            <span style={{ color: record.quantity > 0 ? 'green' : 'inherit' }}>
            {record.quantity > 0 ? wtRoundValue(record.quantity) : '-'}
            </span>),
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('quantity', FilterGoodsIn, setFilterGoodsIn, getData),
      },
      {
        key: 'quantity',
        title: () => {
          return (
            <div>
              Goods Out
              {FilterGoodsOut && (
                <>
                  <br></br>
                  <span >
                    Filtering:<span >"{FilterGoodsOut}"</span>
                  </span>
                </>
              )}
            </div>
          )
        },
        dataIndex: 'quantity',
        render: (text, record) => ( 
        <span style={{ color: record.quantity < 0 ? 'red' : 'inherit' }}>
        {record.quantity < 0 ? wtRoundValue(record.quantity * (-1)) : '-'}
        </span>
        ),
        
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('quantity', FilterGoodsOut, setFilterGoodsOut, getData),
      },

      {
        key: 'reference',
        title: () => {
          return (
            <div>
              Reference
              {FilterReference && (
                <>
                  <br></br>
                  <span style={{ color: 'blue' }}>
                    Filtering:<span style={{ color: '' }}>"{FilterReference}"</span>
                  </span>
                </>
              )}
            </div>
          )
        },
        dataIndex: 'reference',
        sorter: false,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('reference', FilterReference, setFilterReference, getData),
      },
      {
        key: 'narration',
        title: () => {
          return (
            <div>
              Narration
              {FilterNarration && (
                <>
                  <br></br>
                  <span style={{ color: 'blue' }}>
                    Filtering:<span style={{ color: '' }}>"{FilterNarration}"</span>
                  </span>
                </>
              )}
            </div>
          )
        },
        dataIndex: 'narration',
        sorter: false,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('narration', FilterNarration, setFilterNarration, getData),
      },

    

  ]

  useEffect(() => {
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      <ItemTabs tab_id={5} viewId={state.item_id} item={state.item} />
      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCardTitle style={{ color: 'blue', padding: '5px' }}>{state.item.code}-{state.item.name}</CCardTitle>
          </CCol>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Item Ledger</CCardTitle>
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
