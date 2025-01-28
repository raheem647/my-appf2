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
import {InternalRequisitionModel, INTERNAL_REQUISITION_STATUS_JUST_PLACED,INTERNAL_REQUISITION_STATUS_APPROVED,INTERNAL_REQUISITION_STATUS_CANCELLED,INTERNAL_REQUISITION_STATUS_NAME,INTERNAL_REQUISITION_STATUS_DROPDOWN_OPTIONS } from 'src/models/internal-requisition'

import { wtFormatRoundedValue, wtRoundValue } from 'src/helpers/commons/utils'
import SaleOrderPDF from 'src/PDF/SaleOrderPDF'
import { useNavigate } from 'react-router-dom'
import InternalRequisitionTab from 'src/widgets/tabs/InternalRequisitionTabs'

export default function SaleOrders() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('sale_orders', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [departments, setDepartments] = useState([])
  const [filterDepartmentId, setFilterDepartmentId] = useState(0)
  const [filterDepartmentName, setFilterDepartmentName] = useState('')

  const navigate=useNavigate()
  const [FilterID, setFilterID] = useState('')
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [FilterQuantity, setFilterQuantity] = useState('')
  const [FilterRequiredDate, setFilterRequiredDate] = useState('')
  const [FilterRemarks, setFilterRemarks] = useState('')
  const [FilterItemName, setFilterItemName] = useState('')
  const [FilterItemUnit, setFilterItemUnit] = useState('')



  const [FilterCode, setFilterCode] = useState('')

  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const getPdfData = (id) => {
    wtApiCall(
      'sale_orders/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        SaleOrderPDF(data)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  //handling pagination and sorting
  const onTableChange = (pagination,filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'internal_requisition_details',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        department_id:filterDepartmentId,
        branch_id:filterBranchId,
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

  const changeValues = (key, val) => {
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    if (key === 'department_id') {
      setFilterDepartmentId(val.value)
      setFilterDepartmentName(val.label)
    }
    if (key === 'customer_id') {
      setFilterCustomerId(val.value)
      setFilterCustomerName(val.label)
    }

    if (key === 'status') {
      setFilterStatus(val)
    }
  }



  // data Table columns
  const columns = [
    {
      key: 'id',
      title: () => {
        return (
          <div>
            ID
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
      dataIndex: 'id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    {
        key: 'ir_id',
        title: () => {
          return (
            <div>
              Code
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
              render: (quantity) =>
                    wtFormatRoundedValue(quantity, 2),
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
   
 
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData(
      'branches,departments',
      {},
      [setBranches,setDepartments],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params
  return (

    <>
      <InternalRequisitionTab tab_id={2} />

        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Internal Requisition Details</CCardTitle>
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
