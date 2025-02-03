import { CCard, CCardHeader, CCol, CRow, CCardTitle, CCardBody, CInputGroup, CButton } from '@coreui/react'
import React, { act, useEffect, useRef, useState } from 'react'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from 'src/helpers/commons/notifications'
import "./style.css";
import { cilCheck, cilFile, cilList, cilPencil, cilHandPointRight, cilTrash, cilX, cilArrowRight, cilCash } from '@coreui/icons'

import EmployeeSalaryExpenseTabs from 'src/widgets/tabs/EmployeeSalaryExpenseTabs'
import RowCount from '../../widgets/DataTables/RowCount'
import DataTable from '../../widgets/DataTables/DataTable'
import CIcon from '@coreui/icons-react'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateTimeFormat } from 'src/helpers/commons/moment'
import { useNavigate } from 'react-router-dom';
import { numberFormat } from 'highcharts'
import { wtFormatMoneyRoundData } from 'src/helpers/commons/utils'
import { EMPLOYEE_SALARY_PAYMENT_METHOD_NAME, EMPLOYEE_SALARY_PAYMENT_STATUS_APPROVED, EMPLOYEE_SALARY_PAYMENT_STATUS_JUST_PLACED, EMPLOYEE_SALARY_PAYMENT_STATUS_NAMES, EMPLOYEE_SALARY_PAYMENT_STATUS_REVIEWED } from 'src/models/employee-salary-payment'
import ChequePrintPDFAll from 'src/PDF/ChequePrintingPDFAll'
import VoucherPDFBatch from 'src/PDF/VoucherPDFBatch'

export default function EmployeeSalaryExpenses() {
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const navigate = useNavigate();
  const [data, setData] = useState([])
  const [isLoading, setIsLoading] = useState(false)
  const [currentPage, setCurrentPage] = useState(1)
  const [FilterID, setFilterID] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [FilterStatus, setFilterStatus] = useState('')
  const [selectedRowKeys, setSelectedRowKeys] = useState([]);
  const [selectedRows, setSelectedRows] = useState([]);
  const [modalVisible, setModalVisible] = useState(false) // State to handle modal visibility
  const Base = new BaseListing('employee_salary_payments')
  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }
  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall('employee_salary_payments',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
      },
      "GET",
      (response) => {
        setData(response.data.data)
        setIsLoading(false)
        setDisplayFromCount(response.data.from)
        setDisplayToCount(response.data.to)
        setTotalRecords(response.data.total)
      },
      (error) => {
        setIsLoading(false)
        lzNotifyErrorMessageFromResult(error)
      }
    )
  }


  const onSelectChange = (newSelectedRowKeys, selectedRows) => {
    setSelectedRowKeys(newSelectedRowKeys);
    setSelectedRows(selectedRows)
  };
  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    getCheckboxProps: (record) => {
      if (record.status !== EMPLOYEE_SALARY_PAYMENT_STATUS_JUST_PLACED && record.status !== EMPLOYEE_SALARY_PAYMENT_STATUS_REVIEWED) {
        return { disabled: true };
      }
    },
  };

  const ApproveSalaryPaymentBatch = (rowIds, status) => {
    if (confirm('Are you sure you want to approve the selected records?')) {
      wtApiCall(
        'employee_salary_payment_approve',
        {
          salary_payment_id_array: rowIds,
          action: status,
        },
        'post',
        (response) => {
          lzNotifySuccessMessage(response.data)
          setModalVisible(false)
          getData();
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  };


  const handleAllChequePrint = (id) => {
    if (id !== 0) {
      wtApiCall(
        'employee_salary_payments/' + id,
        {},
        'get',
        (response) => {
          ChequePrintPDFAll(response);
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    }
  }

  const getVouchers = (id) => {
    if (id !== 0) {
      setIsLoading(true)
      wtApiCall(
        'employee_salary_payments/vouchers/' + id,
        {},
        'get',
        (response) => {
          setIsLoading(false)
          VoucherPDFBatch(response.data);
          // console.log(response.data)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
          setIsLoading(false)
        },
      )
    }
  }


  const handleClick = (salary_payment_id, payment_method) => {
    navigate('/employee_salary_payment_view_detail', { state: { salary_payment_id, payment_method } });
  };
  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const columns = [
    {
      key: 'id',
      title: () => {
        return (
          <div>
            ID#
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
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),

    },

    {
      key: 'month',
      title: () => {
        return (
          <div>
            Month
            {FilterID && (
              <>
                <br />
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                </span>
              </>
            )}
          </div>
        );
      },
      dataIndex: 'month',
      render: (text, record) => monthNames[record.month - 1] + '-' + record.year,  // Convert month number to month name
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'payment_month',
      title: () => {
        return (
          <div>
            Payment Method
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
      render: (text, record) => <span style={{ color: 'blue' }}>{EMPLOYEE_SALARY_PAYMENT_METHOD_NAME[record.payment_method]}</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    {
      key: 'total_payment',
      title: () => {
        return (
          <div>
            Total Payment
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

      render: (text, record) => wtFormatMoneyRoundData(record.total_amount_paying, ""),

      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
            {FilterStatus && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterStatus}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      // dataIndex:'status',
      render: (text, record) => EMPLOYEE_SALARY_PAYMENT_STATUS_NAMES[record.status],
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('status', FilterStatus, setFilterStatus, getData),

    },
    {
      key: 'id',
      title: () => {
        return (
          <div>
            Created Date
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
      render: (text, record) => wtGetDateTimeFormat(record.created_at),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('id', FilterID, setFilterID, getData),

    },
    {
      key: 'created_by_id',
      title: () => {
        return (
          <div>
            Created By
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
      render: (text, record) => record.created_by.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },
    {
      key: 'no_of_employees',
      title: () => {
        return (
          <div>
            No Of Employees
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
      render: (text, record) => record.no_of_employees,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
    },


    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            <CButton
              color="success"
              className="text-white btn-sm"
              shape="rounded-pill"
              onClick={() => handleClick(record.id, record.payment_method)}
            >
              <CIcon icon={cilList} />
            </CButton>
            {Base.hasRights("View Cheque Printing") && (  // Show delete button only if status is not 2
              <CButton
                color="primary"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => handleAllChequePrint(record.id)}
                title='Print Cheque'
              >
                <CIcon icon={cilCash} />
              </CButton>
            )}
            {Base.hasRights("Print Vouchers") && (  // Show delete button only if status is not 2
              <CButton
                color="primary"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => getVouchers(record.id)}
                title='Print Vouchers'
              >
                <CIcon icon={cilFile} />
              </CButton>
            )}
            {/* <CButton
                color="danger"
                className="text-white btn-sm"
                shape="rounded-pill"
                onClick={() => Base.deleteData('employee_salary_payments', record.id, getData)}
                title='Remove'
              >
                <CIcon icon={cilTrash} />
              </CButton> */}



            {/* <CButton
              color="danger"
              className="text-white btn-sm"
              shape="rounded-pill"
              // onClick={() => handleStatus(INTERNAL_REQUISITION_STATUS_CANCELLED, record.id)}
              title='Cancel'
            >
              <CIcon icon={cilX} />
            </CButton>

            <CButton
              color="success"
              className="text-white btn-sm"
              shape="rounded-pill"
              title='Approve'
              // onClick={() => handleStatus(INTERNAL_REQUISITION_STATUS_APPROVED, record.id)}
            >
              <CIcon icon={cilCheck} />
            </CButton> */}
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
      <EmployeeSalaryExpenseTabs tab_id={4} />
      <CRow>
        <CCol>
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Employee Salary Payment View</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol>

                  {Base.hasRights("Approve Employee Salary Payment") && (
                    <CButton
                      className="btn-sm"
                      style={{ float: 'right', marginRight: '20px', color: 'white' }}
                      color="success"
                      onClick={() => {
                        if (selectedRows.length > 0) {
                          ApproveSalaryPaymentBatch(selectedRows.map(row => row.id), EMPLOYEE_SALARY_PAYMENT_STATUS_APPROVED); // Call the function here
                        } else {
                          lzNotifyErrorMessageFromResult('Please select at least one record!');
                        }
                      }}
                    >
                      Approve
                    </CButton>
                  )}

                  {Base.hasRights("Review Employee Salary Payment") && (
                    <CButton
                      className="btn-sm"
                      style={{ float: 'right', color: 'white' }}
                      color="primary"
                      onClick={() => {
                        if (selectedRows.length > 0) {
                          ApproveSalaryPaymentBatch(selectedRows.map(row => row.id), EMPLOYEE_SALARY_PAYMENT_STATUS_REVIEWED); // Call the function here
                        } else {
                          lzNotifyErrorMessageFromResult('Please select at least one record!');
                        }
                      }}
                    >
                      Post Vouchers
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
                rowSelection={rowSelection}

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
