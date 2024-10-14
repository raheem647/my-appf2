import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import ItemTabs from 'src/widgets/tabs/ItemTabs'
import { useLocation } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilList } from '@coreui/icons'

export default function ItemSaleOrders() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('employee_on_moves', params)
  const { state } = useLocation()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [FilterItemName, setFilterItemName] = useState('')
  const [FilterQuantity, setFilterQuantity] = useState()
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [FilterID, setFilterID] = useState('')
  const [FilterRequiredDate, setFilterRequiredDate] = useState('')
  const [FilterRemarks, setFilterRemarks] = useState('')
  const [FilterItemUnit, setFilterItemUnit] = useState('')
  const [FilterCode, setFilterCode] = useState('')
  const navigate = useNavigate()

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
      'item_requisitions',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id:FilterID,
        code:FilterCode,
        required_date:FilterRequiredDate,
        remarks:FilterRemarks,
        quantity:FilterQuantity,
        item_name:FilterItemName,
        item_unit:FilterItemUnit,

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
      key: 'ir_id',
      title: () => {
        return (
          <div>
            IR ID
            {FilterID && (
            <>
              <br></br>
              <span style={{ color: 'blue' }}>
                Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
              </span>
            </>
            )}
          </div>
        )
      },
      dataIndex: 'ir_id',
      render: (text, record) => (
        <span
          style={{ color: 'blue', cursor: 'pointer' }}
          onClick={() => navigate(`/internal_requisition#view:${record.ir_id}`)}
        >
          {text}
        </span>
      ),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    {
        key: 'ir_id',
        title: () => {
          return (
            <div>
              IR Code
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
        render: (text, record) => record.internal_requisition.code,
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('code', FilterCode, setFilterCode, getData),
      },
    {
        key: 'item_id',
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
        dataIndex:'item_name',
        render: (text, record) => record.item.name,
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('item_name', FilterItemName, setFilterItemName, getData),
      },
      {
        key: 'item_unit_id',
        title: () => {
          return (
            <div>
              Item Unit
              {FilterItemUnit && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterItemUnit}"</span>
                </span>
              </>
              )}
            </div>
          )
        },
        dataIndex:'item_unit_id',
        render: (text, record) => record.item_unit.name,
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('unit', FilterItemUnit, setFilterItemUnit, getData),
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
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
      },
      {
        key: 'required_date',
        title: () => {
          return (
            <div>
              Required Date
              {FilterRequiredDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterRequiredDate}"</span>
                </span>
              </>
              )}
            </div>
          )
        },
        dataIndex: 'required_date',
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('required_date', FilterRequiredDate, setFilterRequiredDate, getData),
      },
      {
        key: 'remarks',
        title: () => {
          return (
            <div>
              Remarks
              {FilterRemarks && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterRemarks}"</span>
                </span>
              </>
              )}
            </div>
          )
        },
        dataIndex: 'remarks',
        sorter: true,
        sortDirections: ['ascend', 'descend'],
        ...getColumnSearchProps('remarks', FilterRemarks, setFilterRemarks, getData),
      },
      {
        key: 'action',
        title: 'Action',
        render: (record) => {
          return (
            <>
              {Base.hasRights('View Internal Requisition') && (
                <CButton
                  className="text-white btn-sm"
                  color="success"
                  shape="rounded-pill"
                  onClick={() => navigate(`/internal_requisition#view:${record.ir_id}`)}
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
                <CCardTitle className="text-white">Item Requisition</CCardTitle>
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
