import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilFile, cilList, cilPencil, cilHandPointRight, cilRecycle, cilTrash, cilX, cilArrowRight } from '@coreui/icons'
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

export default function InternalRequisition() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('internal_requisition', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [departments, setDepartments] = useState([])
  const [projects, setProjects] = useState([])
  const [filterDepartmentId, setFilterDepartmentId] = useState(0)
  const [filterDepartmentName, setFilterDepartmentName] = useState('')
  const [filterProjectName, setFilterProjectName] = useState('')

  const navigate = useNavigate()
  const [FilterID, setFilterID] = useState('')
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterStatus, setFilterStatus] = useState([])
  const [FilterCode, setFilterCode] = useState('')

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
      'internal_requisition',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        department_id: filterDepartmentId,
        branch_id: filterBranchId,
        code: FilterCode,
        status: filterStatus,
        project: filterProjectName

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

  const handleManagmentApproval = (id) => {
    if (confirm('Are you sure? This action is irreversible.')) {
      wtApiCall(
        'internal_requisition_managment_approval/' + id,
        {},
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

  // data Table columns
  const columns = [
    // {
    //   key: 'id',
    //   title: () => {
    //     return (
    //       <div>
    //         ID
    //         {FilterID && (
    //           <>
    //             <br></br>
    //             <span style={{ color: 'blue' }}>
    //               Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
    //             </span>
    //           </>
    //         )}
    //       </div>
    //     )
    //   },
    //   dataIndex: 'id',
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    //   ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    // },
    {
      key: 'code',
      width: '10%',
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
      dataIndex: 'code',
      // render: (text, record) => record.department.name,

      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('code', FilterCode, setFilterCode, getData),
    },
    {
      key: 'branch_id',
      width: '10%',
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
      key: 'department_id',
      width: '15%',
      title: () => {
        return (
          <div>
            Department
            {filterDepartmentName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDepartmentName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.department.name,

      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'department_id',
        departments,
        changeValues,
        'Select Department',
        getData,
      ),
    },
    {
      key: 'project_id',
      width: '10%',
      title: () => {
        return (
          <div>
            Project
            {filterProjectName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterProjectName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (text, record) => record.project.name,

      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps("project_id", filterProjectName, setFilterProjectName, getData)
    },
    {
      key: 'status',
      width: '7%',
      title: () => {
        return (
          <div>
            Status
            {filterStatus.length > 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "{filterStatus.map((item) => INTERNAL_REQUISITION_STATUS_NAME[item] + ',')}"
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (status) => INTERNAL_REQUISITION_STATUS_NAME[status],
      ...getCheckboxFilterProps(
        'status',
        INTERNAL_REQUISITION_STATUS_DROPDOWN_OPTIONS,
        filterStatus,
        changeValues,
        getData,
      ),
    },
    {
      key: 'approved',
      title: 'Finance Approval',
      width: '15%',
      render: (record) => {
        return (
          <>
            {record.status === INTERNAL_REQUISITION_STATUS_JUST_PLACED &&
              record.status !== INTERNAL_REQUISITION_STATUS_CANCELLED &&
              Base.hasRights("Approve Internal Requisition") ? (
              <CButton
                color="success"
                className="text-white btn-sm"
                shape="rounded-pill"
                title="Approve IR"
                onClick={() => handleStatus(INTERNAL_REQUISITION_STATUS_APPROVED, record.id)}
              >
                <CIcon icon={cilCheck} />
              </CButton>
            ) : record.status === INTERNAL_REQUISITION_STATUS_APPROVED ? (
              <span style={{ color: 'green' }}>Approved By {record.approved_by ? record.approved_by.name : '-'} <br /> {record.approved_at}</span>
            ) : record.status === INTERNAL_REQUISITION_STATUS_CANCELLED ? (
              <span style={{ color: 'red' }}>Cancelled By {record.cancelled_by ? record.cancelled_by.name : '-'} <br /> {record.cancelled_at}</span>
            ) : null}

          </>
        )
      },
    },
    {
      key: 'managment_approval',
      title: 'Managment Approval',
      width: '15%',
      render: (record) => {
        return (
          <>
            {record.status === INTERNAL_REQUISITION_STATUS_APPROVED &&
              record.managment_approved_at == null &&
              Base.hasRights("Approve Internal Requisition") ? (
              <CButton
                color="success"
                className="text-white btn-sm"
                shape="rounded-pill"
                title="Approve IR"
                onClick={() => handleManagmentApproval(record.id)}
              >
                <CIcon icon={cilCheck} />
              </CButton>
            ) : record.status === INTERNAL_REQUISITION_STATUS_APPROVED ? (
              <span style={{ color: 'green' }}>Approved By {record.managment_approved_by ? record.managment_approved_by.name : '-'} <br /> {record.managment_approved_at}</span>
            ) : record.status === INTERNAL_REQUISITION_STATUS_CANCELLED ? (
              <span style={{ color: 'red' }}>Cancelled By {record.cancelled_by ? record.cancelled_by.name : '-'} <br /> {record.cancelled_at} </span>
            ) : (
              <span style={{ color: 'blue' }}>Pending</span>
            )}
          </>
        );
      }

    },

    {
      key: 'issuance',
      width: '10%',

      title: () => (
        <div>
          Issuance
        </div>
      ),
      dataIndex: 'issuance',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        Base.hasRights('Issue Item Internal Requisition') && (
          <CButton
            color="link"
            onClick={() => navigate('/item-issuance', { state: { id: record.id } })}
          >
            <CIcon icon={cilHandPointRight} />
          </CButton>
        )
      ),
    },
    {
      key: 'issuance',
      width: '10%',

      title: () => (
        <div>
          Return
        </div>
      ),
      dataIndex: 'issuance',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        Base.hasRights('Issue Item Internal Requisition') && (
          <CButton
            color="link"
            onClick={() => navigate('/item-return', { state: { id: record.id } })}
          >
            <CIcon icon={cilRecycle} />
          </CButton>
        )
      ),
    },

    {
      key: 'action',
      title: 'Action',
      width: '15%',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Internal Requisition') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() =>
                  Base.setHashAction({ view: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Internal Requisition') && (
              <CButton
                color="primary"
                shape="rounded-pill"
                className="text-white btn-sm"
                onClick={() =>
                  Base.setHashAction({ edit: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Internal Requisition') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('internal_requisition', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}

            {record.status !== INTERNAL_REQUISITION_STATUS_CANCELLED && Base.hasRights("Cancel Internal Requisition") && (
              <CButton
                color="danger"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => handleStatus(INTERNAL_REQUISITION_STATUS_CANCELLED, record.id)}
                title='Cancel IR'
              >
                <CIcon icon={cilX} />
              </CButton>
            )}
            {/* {record.status === INTERNAL_REQUISITION_STATUS_JUST_PLACED && record.status !== INTERNAL_REQUISITION_STATUS_CANCELLED && Base.hasRights("Approve Internal Requisition") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                shape="rounded-pill"
                title='Approve IR'
                onClick={() => handleStatus(INTERNAL_REQUISITION_STATUS_APPROVED, record.id)}
              >
                <CIcon icon={cilCheck} />
              </CButton>
            )} */}
            {/* {record.status === INTERNAL_REQUISITION_STATUS_APPROVED && record.status !== INTERNAL_REQUISITION_STATUS_CANCELLED && Base.hasRights("Post Vouchers") && (
              <CButton
                color="success"
                className="text-white btn-sm"
                shape="rounded-pill"
                title='Post IR'
                onClick={() => handleStatus(STATUS_POSTED, record.id)}
              >
                <CIcon icon={cilArrowRight} />
              </CButton>
            )}
     */}
            {Base.hasRights('Print Internal Requisition') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="info"
                onClick={() => generateIRpdf(record.id)}
              >
                <CIcon icon={cilFile} />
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
      'branches,departments,projects',
      {},
      [setBranches, setDepartments, setProjects],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params
  return (

    <>
      <InternalRequisitionTab tab_id={1} />

      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          branches={branches}
          departments={departments}
          reloadDepartments={() => Base.dropdownData('departments', {}, [setDepartments], 1)}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          branches={branches}
          departments={departments}
          reloadDepartments={() => Base.dropdownData('departments', {}, [setDepartments], 1)}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}


        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          viewOnly={viewId}
          branches={branches}
          departments={departments}
          reloadDepartments={() => Base.dropdownData('departments', {}, [setDepartments], 1)}
          reloadBranches={() => Base.dropdownData('branches', {}, [setBranches], 1)}
          projects={projects}
          reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Internal Requisition</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {/* {Base.hasRights('Add Internal Requisition') && ( */}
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
