import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useLocation } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash , cilCheck} from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'

export default function EmployeeLoanDetails({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterLoanAmount, setFilterLoanAmount] = useState('')
  const [filterLoanStatus, setFilterLoanStatus] = useState('')
  const [filterDeductionType, setfilterDeductionType] = useState('')
  // const [filterRelationship, setFilterRelationship] = useState('')
  const [filterLoanPaid, setFilterLoanPaid] = useState('')
  const [filterLoanReturn, setFilterLoanReturn] = useState('')
  // const [filterEmail, setFilterEmail] = useState('')
  const [filterLoanLeft, setFilterLoanLeft] = useState('')
  const [filterDedcutionType, setfilterDedcutionType] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewOnly, setViewOnly] = useState(false)
  const { state } = useLocation()

  const onClose = () => {
    setIsAdding(false)
    setViewOnly(false)
    setEditId(0)
    getData()
  }

  const onEdit = (editId) => {
    setEditId(editId)
    setIsAdding(true)
  }

  const onView = (editId) => {
    setEditId(editId)
    setIsAdding(true)
    setViewOnly(true)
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
        'employee_loan_details',
        {
          _page_index: page ? page : currentPage,
          _page_size: size ? size : pageSize,
          _sort_order: sorter ? sorter : [],
          employee_id: employee_id,
        },
        'get',
        (response) => {
          console.log(response);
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


    const handleApprove = (loanId) => {
      const confirmed = window.confirm("Are you sure you want to approve this loan?");
      
      if (!confirmed) return;
    
      setIsLoading(true); // optional: show loader during approval
    
      wtApiCall(
        'employee_loan_details/approve',
        { loan_id: loanId },
        'post',
        (response) => {
          alert('Loan approved successfully.');
          getData(); // refresh table
          setIsLoading(false);
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error);
          setIsLoading(false);
        }
      );
    };
    

 
  // data Table columns
  const columns = [
    {
      key: 'loan_amount',
      title: () => {
        return (
          <div>
            Loan Amount 
            {filterLoanAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterLoanAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'loan_amount',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('loan_amount', filterLoanAmount, setFilterLoanAmount, getData),
    },
    {
      key: 'Loan Paid',
      title: () => {
        return (
          <div>
            Loan Paid
            {filterLoanPaid && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterLoanPaid}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'amount_paid',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('amount_paid', filterLoanPaid, setFilterLoanPaid, getData),
    },
    {
      key: 'amount_return',
      title: () => {
        return (
          <div>
            Loan Return 
            {filterLoanReturn && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterLoanReturn}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'amount_return',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('amount_return', filterLoanReturn, setFilterLoanReturn, getData),
    },
    {
      key: 'loan_left',
      title: () => {
        return (
          <div>
            Loan Left
            {filterLoanLeft && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterLoanLeft}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'loan_left',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('loan_left', filterLoanLeft, setFilterLoanLeft, getData),
    },
    {
      key: 'loan_status',
      title: () => {
        return (
          <div>
            Loan Status
            {filterLoanStatus && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterLoanStatus}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (status) => (
        <span style={{ color: status === 1 ? 'green' : 'red' }}>
          {status === 1? 'Approved' : 'Pending'}
        </span>
      ),
      ...getColumnSearchProps('status', filterLoanStatus, setFilterLoanStatus, getData),
    },
    {
      key: 'deduction_type',
      title: () => {
        return (
          <div>
            Deduction Type
            {filterDeductionType && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDeductionType}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'deduction_type',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (deduction_type ) => (
        <span style={{ color: deduction_type === 1 ? 'green' : 'red' }}>
          {deduction_type === 1 ? 'Per Month' : 'Specfic Date'}
        </span>
      ),
      ...getColumnSearchProps('deduction_type', filterDeductionType, setfilterDeductionType, getData),
    },
    {
      key: 'voucher',
      title: () => {
        return (
          <div>
          Voucher
            {filterDedcutionType && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDedcutionType}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'voucher',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('deduction_type', filterDedcutionType, setfilterDedcutionType, getData),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Employee Loan') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            { record.status === 0 && Base.hasRights('Edit Employee Loan') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {record.status === 0 && Base.hasRights('Delete Employee Loan') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_loan_details', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {record.status === 0 &&  Base.hasRights('Edit Employee Loan') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="success"
                onClick={() => handleApprove(record.id)}
              >
                <CIcon icon={cilCheck} />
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

  return (
    <>
      {isAdding ? (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          employee_id={employee_id}
        />
      ) : (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardBody>
                <h4>Employee Loan Details</h4>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Employee Loan') && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() => setIsAdding(true)}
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
