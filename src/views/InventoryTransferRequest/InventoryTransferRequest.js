import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage
} from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import {
  cilList,
  cilPencil,
  cilTrash,
  cilX,
  cilCheck,
  cilFile,
} from '@coreui/icons'
import BaseListing from 'src/BaseListings'

import getColumnSearchProps, {
  getDropdownSearchProps
} from 'src/widgets/Filters/ColumnSearch'

import { useNavigate } from 'react-router-dom'
import 'jspdf-autotable'
import {
  INVENTORY_TRANSFER_REQUEST_STATUS_DROPDOWN_OPTIONS,
  INVENTORY_TRANSFER_REQUEST_STATUS_NAME,
  INVENTORY_TRANSFER_REQUEST_STATUS_PENDING,
  INVENTORY_TRANSFER_REQUEST_STATUS_APPROVED,
  INVENTORY_TRANSFER_REQUEST_STATUS_CANCELLED,
} from 'src/models/invetory_transfere_request'
import InventoryTransferRequestPDF from 'src/PDF/InventoryTransferRequestPDF'


export default function InventoryTransferRequest() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('inventory_transfer_request', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [projects, setProjects] = useState([])
  const [departments, setDepartments] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const navigate = useNavigate()

  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterProjectId, setFilterProjectId] = useState(0)
  const [filterProjectName, setFilterProjectName] = useState('')
  const [filterDepartmentId, setFilterDepartmentId] = useState(0)
  const [filterDepartmentName, setFilterDepartmentName] = useState('')
  const [filterWarehouseId, setFilterWarehouseId] = useState(0)
  const [filterWarehouseName, setFilterWarehouseName] = useState('')
  const [filterId, setFilterId] = useState('')
  const [filterRequiredDate, setFilterRequiredDate] = useState('')
  const [filterStatus, setFilterStatus] = useState('')

  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const generateITRpdf = (id) => {
    wtApiCall(
      'inventory_transfer_request/' + id,
      {},
      'get',
      (response) => {
        const { data } = response
        InventoryTransferRequestPDF(data)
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

  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = { order: 'descend', columnKey: 'created_at' }) => {
    setIsLoading(true)
    if (!sorter || Object.keys(sorter).length === 0) {
      sorter = { order: 'descend', columnKey: 'created_at' }
    }
    const pageIndex = typeof page === 'number' ? page : parseInt(page, 10) || currentPage
    wtApiCall(
      'inventory_transfer_request',
      {
        _page_index: pageIndex,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id: filterId,
        branch_id: filterBranchId,
        project_id: filterProjectId,
        department_id: filterDepartmentId,
        warehouse_id: filterWarehouseId,
        required_date: filterRequiredDate,
        status: filterStatus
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
    if (key === 'project_id') {
      setFilterProjectId(val.value)
      setFilterProjectName(val.label)
    }
    if (key === 'department_id') {
      setFilterDepartmentId(val.value)
      setFilterDepartmentName(val.label)
    }
    if (key === 'warehouse_id') {
      setFilterWarehouseId(val.value)
      setFilterWarehouseName(val.label)
    }
  }
  const handleStatus = (status, id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'inventory_transfer_request/status/' + id,
        {
          status: status,
        },
        'put',
        (response) => {
          lzNotifySuccessMessage(response.data)
          onClose()
        },
        (error) => {
          setIsDisabled(false)
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }
  const columns = [
    {
      key: 'id',
      title: () => (
        <div>
          ID#
          {filterId && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering: <span style={{ color: 'green' }}>"{filterId}"</span>
              </span>
            </>
          )}
        </div>
      ),
      dataIndex: 'id',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      defaultSortOrder: 'descend',
      ...getColumnSearchProps('id', filterId, setFilterId, getData),
    },
    {
      key: 'branch_id',
      title: () => (
        <div>
          Branch
          {filterBranchName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering: <span style={{ color: 'green' }}>"{filterBranchName}"</span>
              </span>
            </>
          )}
        </div>
      ),
      render: (text, record) => record.branch?.name || '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('branch_id', branches, changeValues, 'Select Branch', getData),
    },
    {
      key: 'department_id',
      title: () => (
        <div>
          Department
          {filterDepartmentName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering: <span style={{ color: 'green' }}>"{filterDepartmentName}"</span>
              </span>
            </>
          )}
        </div>
      ),
      render: (text, record) => record.department?.name || '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('department_id', departments, changeValues, 'Select Department', getData),
    },
    {
      key: 'project_id',
      title: () => (
        <div>
          Project
          {filterProjectName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering: <span style={{ color: 'green' }}>"{filterProjectName}"</span>
              </span>
            </>
          )}
        </div>
      ),
      render: (text, record) => record.project?.name || '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('project_id', projects, changeValues, 'Select Project', getData),
    },
    {
      key: 'warehouse_id',
      title: () => (
        <div>
          Warehouse
          {filterWarehouseName && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering: <span style={{ color: 'green' }}>"{filterWarehouseName}"</span>
              </span>
            </>
          )}
        </div>
      ),
      render: (text, record) => record.warehouse?.name || '-',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('warehouse_id', warehouses, changeValues, 'Select Warehouse', getData),
    },
    {
      key: 'required_date',
      title: () => (
        <div>
          Required Date
          {filterRequiredDate && (
            <>
              <br />
              <span style={{ color: 'blue' }}>
                Filtering: <span style={{ color: 'green' }}>"{filterRequiredDate}"</span>
              </span>
            </>
          )}
        </div>
      ),
      dataIndex: 'required_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('required_date', filterRequiredDate, setFilterRequiredDate, getData),
    },
    {
      key: 'status',
      title: () => (
        <div>
          Status
        </div>
      ),
      render: (text, record) => {
        const statusName = INVENTORY_TRANSFER_REQUEST_STATUS_NAME[record.status] || '-'

        let color = 'blue'
        if (record.status === 2) color = 'green'
        if (record.status === 3) color = 'red'
        return (<span style={{ color: color, fontWeight: 'bold' }}> {statusName} </span>)
      },

      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'status',
        INVENTORY_TRANSFER_REQUEST_STATUS_DROPDOWN_OPTIONS.map((x) => ({
          value: x.value,
          label: x.label,
        })),
        (key, selected) => {
          setFilterStatus(selected.value)
        },
        'Select Status',
        getData
      ),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => (
        <>
          {Base.hasRights('View Inventory Transfer Request') && (
            <CButton
              className="text-white btn-sm"
              color="success"
              shape="rounded-pill"
              onClick={() =>
                Base.setHashAction({ view: record.id }, (value) => setParams((prev) => ({ ...prev, ...value })))
              }
            >
              <CIcon icon={cilList} />
            </CButton>
          )}
          {Base.hasRights('Edit Inventory Transfer Request') && (
            <CButton
              color="primary"
              shape="rounded-pill"
              className="text-white btn-sm"
              onClick={() =>
                Base.setHashAction({ edit: record.id }, (value) => setParams((prev) => ({ ...prev, ...value })))
              }
            >
              <CIcon icon={cilPencil} />
            </CButton>
          )}
          {Base.hasRights('Delete Inventory Transfer Request') && (
            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="danger"
              onClick={() => Base.deleteData('inventory_transfer_request', record.id, getData)}
            >
              <CIcon icon={cilTrash} />
            </CButton>
          )}

          {record.status === INVENTORY_TRANSFER_REQUEST_STATUS_PENDING &&
            Base.hasRights('Approve Inventory Transfer Request') && (
              <CButton
                color="success"
                className="text-white btn-sm"
                shape="rounded-pill"
                title="Approve ITR"
                onClick={() => handleStatus(INVENTORY_TRANSFER_REQUEST_STATUS_APPROVED, record.id)}
              >
                <CIcon icon={cilCheck} />
              </CButton>
            )}
          {record.status === INVENTORY_TRANSFER_REQUEST_STATUS_PENDING &&
            Base.hasRights('Cancel Inventory Transfer Request') && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => handleStatus(INVENTORY_TRANSFER_REQUEST_STATUS_CANCELLED, record.id)}
                title="Cancel ITR"
              >
                <CIcon icon={cilX} />
              </CButton>
            )}
          {record.status === INVENTORY_TRANSFER_REQUEST_STATUS_APPROVED && (
            Base.hasRights('Generate PDF Inventory Transfer Request') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="info"
                onClick={() => generateITRpdf(record.id)}
                title="print ITR"
              >
                <CIcon icon={cilFile} />
              </CButton>
            )
          )}

        </>
      ),
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData(
      'branches,projects,departments,warehouses',
      {},
      [setBranches, setProjects, setDepartments, setWarehouses],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {(isAdding || editId > 0 || viewId > 0) && (
        <Form
          onClose={onClose}
          editId={editId || viewId}
          viewOnly={viewId > 0}
          branches={branches}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
          departments={departments}
          reloadDepartments={() => Base.dropdownData('departments', {}, [setDepartments], 1)}
          warehouses={warehouses}
          reloadWarehouses={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Inventory Transfer Request</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Inventory Transfer Request') && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() =>
                          Base.setHashAction({ add: 1 }, (value) =>
                            setParams((prev) => ({ ...prev, ...value })),
                          )
                        }
                      >
                        Add New
                      </CButton>
                    )}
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
