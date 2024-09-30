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
import { cilCheck, cilFile, cilList, cilPencil, cilHandPointRight, cilTrash, cilArrowThickRight, cilX, cilArrowRight } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import { PETTY_CASH_APPROVED, PETTY_CASH_REJECTED, PETTY_CASH_JUST_PLACED } from 'src/models/petty-cash-request'

import { InternalRequisitionModel, INTERNAL_REQUISITION_STATUS_JUST_PLACED, INTERNAL_REQUISITION_STATUS_APPROVED, INTERNAL_REQUISITION_STATUS_CANCELLED, INTERNAL_REQUISITION_STATUS_NAME, INTERNAL_REQUISITION_STATUS_DROPDOWN_OPTIONS } from 'src/models/internal-requisition'

import { wtFormatMoneyRoundData, wtFormatRoundedValue } from 'src/helpers/commons/utils'
import InternalRequisitionPDF from 'src/PDF/InternalRequisitionPDF'
import { useNavigate } from 'react-router-dom'
import InternalRequisitionTab from 'src/widgets/tabs/InternalRequisitionTabs'
import { render } from '@testing-library/react'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
import { useLocation } from 'react-router-dom'


export default function PettyRequest() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('sale_orders', params)
  const [isLoading, setIsLoading] = useState(true)
  const { state } = useLocation()
  const [HodApprovalStatus, setHodApprovalStatus] = useState(state ? state.hod_status_pending : '')
  const [FinanceApprovalStatus, setFinanceApprovalStatus] = useState(state ? state.finance_status_pending : '')


  const [data, setData] = useState([])
  const [branches, setBranches] = useState([])
  const [departments, setDepartments] = useState([])
  const [projects, setProjects] = useState([])
  const [filterDepartmentId, setFilterDepartmentId] = useState(0)
  const [filterDepartmentName, setFilterDepartmentName] = useState('')
  const [filterProjectId, setFilterProjectId] = useState(0)
  const [filterProjectName, setFilterProjectName] = useState('')

  const navigate = useNavigate()
  const [FilterID, setFilterID] = useState('')
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterBranchId, setFilterBranchId] = useState(0)
  const [filterStatus, setFilterStatus] = useState([])
  const [FilterCode, setFilterCode] = useState('')

  const [filterAmount, setFilterAmount] = useState('')
  const [filterRequiredDate, setFilterRequiredDate] = useState('')
  const [filterRemarks, setFilterRemarks] = useState('')


  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [filterDeptApprovalStatus, setDeptApprovalStatus] = useState(0)
  // const [filterFinanceApprovalStatus, setFinanceApprovalStatus] = useState(0)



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
      'petty_request',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id: FilterID,
        branch_id: filterBranchId,
        department_id: filterDepartmentId,
        project_id: filterProjectId,
        amount: filterAmount,
        required_date: filterRequiredDate,
        remarks: filterRemarks,
        hod_approved_status: HodApprovalStatus,
        finance_approved_status: FinanceApprovalStatus

      },
      'get',
      (response) => {
        setData(response.data.data)
        // console.log(response.data)
        setTotalRecords(response.data.total)
        setDeptApprovalStatus(response.data.hod_approved_status)
        setFinanceApprovalStatus(response.data.finance_approved_status)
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
    if (key === 'project_id') {
      setFilterProjectId(val.value)
      setFilterProjectName(val.label)
    }

    if (key === 'status') {
      setFilterStatus(val)
    }
  }

  const approve = (id, action, level) => {
    wtApiCall(
      'approve_petty_request/' + id,
      {
        action: action,
        level: level,
      },
      'post',
      (response) => {
        lzNotifySuccessMessage(response.data)
        getData()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },

    )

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
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}>"{FilterID}"</span>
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
      key: 'branch_id',
      title: () => {
        return (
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
        )
      },
      render: (text, record) => record.branch ? record.branch.name : '',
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
      title: () => {
        return (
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
        )
      },
      render: (text, record) => record.department ? record.department.name : '',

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
      title: () => {
        return (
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
        )
      },
      render: (text, record) => record.project.name,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'project_id',
        projects,
        changeValues,
        'Select Project',
        getData,
      ),
    },
    {
      key: 'amount',
      title: () => {
        return (
          <div>
            Amount
            {filterAmount && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}>"{filterAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'amount',
      render: (text, record) => (wtFormatMoneyRoundData(record.amount, "")),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('amount', filterAmount, setFilterAmount, getData),

    },
    {
      key: 'amount_paid',
      title: 'Amount Paid',
      dataIndex: 'amount_paid',
      render: (text, record) => (wtFormatMoneyRoundData(record.amount_paid, "")),
    },
    {
      key: 'balance',
      title: 'Balance',
      dataIndex: 'balance',
      render: (text, record) => (wtFormatMoneyRoundData(record.balance, "")),
    },
    {
      key: 'required_date',
      title: () => {
        return (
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
        )
      },
      render: (text) => {
        return <span style={{ color: 'blue' }}>{wtGetDateMonthYearFormat(text)}</span>
      },
      // dataIndex: 'required_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('required_date', filterRequiredDate, setFilterRequiredDate, getData),

    },
    {
      key: 'remarks',
      title: () => {
        return (
          <div>
            Remarks
            {filterRemarks && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering: <span style={{ color: 'green' }}>"{filterRemarks}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'remarks',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('remarks', filterRemarks, setFilterRemarks, getData),

    },
    // {
    //   key: 'status',
    //   title: () => {
    //     return (
    //       <div>
    //         Status
    //         {filterStatus.length > 0 && (
    //           <>
    //             <br />
    //             <span style={{ color: 'blue' }}>
    //               Filtering:
    //               <span style={{ color: 'green' }}>
    //                 "{filterStatus.map((item) => INTERNAL_REQUISITION_STATUS_NAME[item] + ',')}"
    //               </span>
    //             </span>
    //           </>
    //         )}
    //       </div>
    //     )
    //   },
    //   dataIndex: 'status',
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    //   render: (text, record) => record.status,

    //   ...getCheckboxFilterProps(
    //     'status',
    //     INTERNAL_REQUISITION_STATUS_DROPDOWN_OPTIONS,
    //     filterStatus,
    //     changeValues,
    //     getData,
    //   ),
    // },


    {
      key: 'department_approval',
      title: () => {
        return (
          <div>
            Department Approval
            {filterDeptApprovalStatus && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:
                  <span style={{ color: 'green' }}>
                    "
                    {filterDeptApprovalStatus === 1
                      ? 'Approved By'
                      : filterDeptApprovalStatus === 2
                        ? 'Rejected By'
                        : filterDeptApprovalStatus === 0
                          ? 'Pending'
                          : ''}
                    "
                  </span>
                </span>
              </>
            )}
          </div>
        )
      },
      // title: 'Department Approval',
      render: (record) => {
        return (
          <>
            {record.hod_approved_status === PETTY_CASH_APPROVED && (
              <span style={{ color: 'green' }}>Approved By {record.hod_approved_by.name}</span>
            )}
            {record.hod_approved_status === PETTY_CASH_REJECTED && (
              <span style={{ color: 'red' }}>Rejected By {record.hod_approved_by.name}</span>
            )}
            {record.hod_approved_status === PETTY_CASH_JUST_PLACED &&
              <>
                {Base.hasRights('Hod Approve Petty Request') && (
                  <>
                    <CButton className='text-white btn-sm' shape='rounded-pill' color='success' onClick={() => approve(record.id, 'approve', 'department_appr')}>
                      <CIcon icon={cilCheck} />
                    </CButton>

                    <CButton className='text-white btn-sm' shape='rounded-pill' color='danger' onClick={() => approve(record.id, 'reject', 'department_appr')}>
                      <CIcon icon={cilX} />
                    </CButton>
                  </>
                )}
              </>
            }

          </>
        )

      }
    },

    {
      key: 'finance_approval',
      title: 'Finance Approval',
      render: (record) => {
        return (
          <>
            {record.finance_approved_status === PETTY_CASH_APPROVED && (
              <span style={{ color: 'green' }}>Approved By {record.finance_approved_by.name}</span>
            )}
            {record.finance_approved_status === PETTY_CASH_REJECTED && (
              <span style={{ color: 'red' }}>Rejected By {record.finance_approved_by.name}</span>
            )}
            {
              record.hod_approved_status === PETTY_CASH_APPROVED &&
              record.finance_approved_status === PETTY_CASH_JUST_PLACED &&
              <>
                {Base.hasRights('Finance Approve Petty Request') && (
                  <>
                    <CButton
                      className="text-white btn-sm"
                      shape="rounded-pill"
                      color="success"
                      onClick={() => approve(record.id, 'approve', 'finance_appr')}
                    >
                      <CIcon icon={cilCheck} />
                    </CButton>
                    <CButton
                      className="text-white btn-sm"
                      shape="rounded-pill"
                      color="danger"
                      onClick={() => approve(record.id, 'reject', 'finance_appr')}
                    >
                      <CIcon icon={cilX} />
                    </CButton>
                  </>
                )}
              </>
            }
          </>
        )
      }
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Petty Cash Request') && (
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
            {Base.hasRights('Edit Petty Cash Request') && (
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
            {Base.hasRights('Delete Petty Cash Request') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('petty_request', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {/* {Base.hasRights('Edit Petty Cashes') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="info"
                onClick={() => navigate(`/petty_cash/${record.id}`)}
              >
                <CIcon icon={cilArrowThickRight} />
              </CButton>
            )} */}
          </>
        )
      },
    }

  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData('branches,departments,projects',
      {},
      [setBranches, setDepartments, setProjects],
      1,
    )
    getData('', '', { order: 'descend', columnKey: 'created_at' })
  }, [])

  const { isAdding, editId, viewId } = params
  return (

    <>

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
                <CCardTitle className="text-white">Petty Request</CCardTitle>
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
