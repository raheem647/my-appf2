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
  const [suppliers, setSuppliers] = useState([])
  const [projects, setProjects] = useState([])
  const [branches, setBranches] = useState([])
  const [customers, setCustomers] = useState([])  
  const [filterSupplierId, setFilterSupplierId] = useState(0)
  const [filterSupplierName, setFilterSupplierName] = useState('')
  const [filterBranchId, setFilterBranchId] = useState(0)

  const navigate = useNavigate()
  const [FilterGRNCode, setFilterGRNCode] = useState('')
  const [FilterPOCode, setFilterPOCode] = useState('')
  const [FilterItemName, setFilterItemName] = useState('')
  const [FilterBrandName, setFilterBrandName] = useState('')
  const [FilterItemId, setFilterItemId] = useState('')
  const [FilterItemUnit, setFilterItemUnit] = useState('')
  const [FilterQuantity, setFilterQuantity] = useState('')
  const [FilterReceivedQuantity, setFilterReceivedQuantity] = useState('')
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
      'goods_received_note_details',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        supplier_id: filterSupplierId,
        supplier_name: filterSupplierName,
        project_name: FilterProjectName,
        grn_code: FilterGRNCode,
        po_code: FilterPOCode,
        item_name: FilterItemName,
        brand_name: FilterBrandName,
        item_unit: FilterItemUnit,
        quantity: FilterQuantity,
        received_quantity: FilterReceivedQuantity,
        branch_id: filterBranchId,
        item_id: FilterItemId,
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
     if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    if (key === 'supplier_id') {
      setFilterSupplierId(val.value)
      setFilterSupplierName(val.label)
    }
  }

  const columns = [
    
    {
      key: 'grn_code',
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
      key: 'po_code',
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
      key: 'party_id',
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
      render: (text, record) => record.goods_received_note?.party?.name,
      ...getColumnSearchProps('Supplier Name', filterSupplierName, setFilterSupplierName, getData),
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
      sorter: true,
      render: (text, record) => record.goods_received_note?.project?.name,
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
                  Filtering:<span style={{ color: 'green' }}>"{FilterItemId}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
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
                  Filtering:<span style={{ color: 'green' }}>"{FilterItemName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      sorter: true,
      render: (text, record) => record.item?.name,
      ...getColumnSearchProps('item_name', FilterItemName, setFilterItemName, getData),
    },
    {
      key: 'item_unit',
      title: () => {
        return (
          <div>
            Unit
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
      sorter: true,
      render: (text, record) => record.item_unit?.name,
      ...getColumnSearchProps('item_unit', FilterItemUnit, setFilterItemUnit, getData),
    },
    {
      key: 'item_brand',
      title: 'Brand',
      title: () => {
        return (
          <div>
           Brand
            {FilterBrandName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterBrandName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.item_brand?.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('Brand Name', FilterBrandName, setFilterBrandName, getData),

    },
    {
      key: 'quantity',
       title: () => {
        return (
          <div>
            Ordered Qty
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
      render: (quantity) => wtFormatRoundedValue(quantity, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'received_quantity',
       title: () => {
        return (
          <div>
            Received Qty
            {FilterReceivedQuantity && (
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
      dataIndex: 'received_quantity',
      sorter: true,
      render: (quantity) => wtFormatRoundedValue(quantity, '', '', 3),
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('received_quantity', FilterReceivedQuantity, setFilterReceivedQuantity, getData),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {('View Goods Received Note Detail') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => (window.location.href = `/goods_recevied_note#view:${record.goods_received_note?.id}`)}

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
  ];

  useEffect(() => {
     Base.dropdownData(
       'branches,projects,customers',
       {},
       [setBranches, setProjects, setCustomers],
       1,
     )
     getData('', '', { order: 'descend', columnKey: 'deleted_at' })
   }, [])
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