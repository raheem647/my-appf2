import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
// import Form from './Form'
import Form from '../ItemIssuance/ItemIssuance'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilFile, cilList, cilPencil, cilRecycle, cilTrash, cilX, cilArrowRight } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, {
  getDropdownSearchProps,
  getCheckboxFilterProps,
} from 'src/widgets/Filters/ColumnSearch'
import { InternalRequisitionModel, INTERNAL_REQUISITION_STATUS_JUST_PLACED, INTERNAL_REQUISITION_STATUS_APPROVED, INTERNAL_REQUISITION_STATUS_CANCELLED, INTERNAL_REQUISITION_STATUS_NAME, INTERNAL_REQUISITION_STATUS_DROPDOWN_OPTIONS } from 'src/models/internal-requisition'

import { wtFormatRoundedValue } from 'src/helpers/commons/utils'
import InternalRequisitionPDF from 'src/PDF/InternalRequisitionPDF'
import { useNavigate } from 'react-router-dom'
import InternalRequisitionTab from 'src/widgets/tabs/InternalRequisitionTabs'

export default function InternalRequisitionIssued() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('internal_requisition', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [filterWarehouseId, setFilterWarehouseId] = useState(0)
  const [filterWarehouseName, setFilterWarehouseName] = useState('')
  const [employees, setEmployees] = useState([]);
  const [filterEmployeeId, setFilterEmployeeId] = useState(0)
  const [warehouses, setWarehouses] = useState([]);
  const navigate = useNavigate()
  const [FilterID, setFilterID] = useState('')
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterStatus, setFilterStatus] = useState([])
  const [FilterCode, setFilterCode] = useState('')
  const [FilterIssuseDate, setFilterIssuseDate] = useState('')
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const generateIRpdf = (id) => {
    wtApiCall(
      'internal_requisition/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        InternalRequisitionPDF(data)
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
      'item_issuance',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        warehouse_id: filterWarehouseId,
        branch_id: filterBranchId,
        code: FilterCode,
        issuance_date: FilterIssuseDate,
        status: filterStatus,
        id: FilterID,
        employee_id: filterEmployeeId,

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
    if (key === 'employee_id') {
      setFilterEmployeeId(val.value)
      setFilterEmployeeName(val.label)
    }
    if (key === 'warehouse_id') {
      setFilterWarehouseId(val.value)
      setFilterWarehouseName(val.label)
    }
  }

  const handleStatus = (status, id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'internal_requisition/status/' + id,
        {
          _action: 'status',
          status: status,
        },
        'put',
        (response) => {
          lzNotifySuccessMessage(response.data)
          onClose()
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }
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
      key: 'branch_id',
      title: () => {
        return (
          <div>
            Branch
            {filterBranchName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBranchName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.branch.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'branch_id',
        branches,
        changeValues,
        'Select Company Branch',
        getData,
      ),
    },
    {
      key: 'warehouse_id',
      title: () => {
        return (
          <div>
            Warehouse
            {filterWarehouseName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterWarehouseName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'warehouse_id',
      sorter: true,
      render: (text, record) => record.warehouse.name,

      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'warehouse_id',
        warehouses,
        changeValues,
        'Select Warehouse',
        getData,
      ),
    },
    {
      key: 'employee_id',
      title: () => {
        return (
          <div>
            Employee
            {filterEmployeeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmployeeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.employee.full_name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('employee_id', employees, changeValues, 'Select Employee', getData),

    },
    {
      key: 'issuance_date',
      title: () => {
        return (
          <div>
            Issance Date
            {FilterIssuseDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterIssuseDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.issuance_date,

      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('issuance_date', FilterIssuseDate, setFilterIssuseDate, getData),
    },
    {
      key: 'consume',
      title: () => (
        <div>
          Consume
          {filterStatus.length > 0 && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering:
                <span style={{ color: 'green' }}>
                  "{filterStatus.map((item) => INTERNAL_REQUISITION_STATUS_NAME[item] + ',')}"
                </span>
              </span>
            </>
          )}
        </div>
      ),
      dataIndex: 'issuance',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        Base.hasRights('Issue Item Internal Requisition') && (
          <CButton
            color="link"
            onClick={() => navigate('/item-consumed', { state: { id: record.id } })}
          >
            <CIcon icon={cilRecycle} />
          </CButton>
        )
      ),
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
                onClick={() => {
                  navigate(`/item-issuance#viewId:${record.id}`);
                  Base.setHashAction({ viewId: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value }))
                  );
                }}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Internal Requisition') && (
              <CButton
                color="primary"
                shape="rounded-pill"
                className="text-white btn-sm"
                onClick={() => {
                  navigate(`/item-issuance#editId:${record.id}`);
                  Base.setHashAction({ editId: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value }))
                  );
                }}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Internal Requisition') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('item_issuance', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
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
      'branches,employees,warehouses',
      {},
      [setBranches, setEmployees, setWarehouses],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params
  return (

    <>
      {/* <InternalRequisitionTab tab_id={1} /> */}

      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          employees={employees}
          warehouses={warehouses}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={false}
          employees={employees}
          warehouses={warehouses}
          reloadEmployees={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
          reloadWarehouses={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}


        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          viewOnly={true}
          employees={employees}
          warehouses={warehouses}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Internal Requisition Issued</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {/* {Base.hasRights('Add Internal Requisition') && ( */}
                    {/* <CButton
                      color="success"
                      className="text-white"
                      style={{ float: 'right' }}
                      onClick={() =>
                        navigate('/internal_requisition') + Base.setHashAction({ add: 1 }, (value) =>
                          setParams((prev) => ({ ...prev, ...value })),
                        )
                      }
                    >
                      Add New
                    </CButton> */}
                    {/* )} */}
                  </CCol>
                </CRow>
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
      )}
    </>
  )
}
