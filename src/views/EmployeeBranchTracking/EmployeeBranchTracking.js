import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import { useNavigate, useSearchParams } from 'react-router-dom'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'

export default function EmployeeBranchTracking() {
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [searchParams] = useSearchParams()
  const employee_id = searchParams.get('employee_id')
  const navigate = useNavigate()
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  // data Table columns
  const columns = [
    {
      key: 'old_branch_id',
      title: 'Old Branch',
      render: (record) => <span style={{ color: 'red' }}>{record.old_branch.name}</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'new_branch_id',
      title: 'new Branch',
      render: (record) => <span style={{ color: 'green' }}>{record.new_branch.name}</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'old_department_id',
      title: 'Old Department',
      render: (record) => <span style={{ color: 'red' }}>{record.old_department.name}</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'new_department_id',
      title: 'new Department',
      render: (record) => <span style={{ color: 'green' }}>{record.new_department.name}</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'effective_date',
      title: 'Effective Date',
      dataIndex: 'effective_date',
      render: (text) => {
        return <span style={{ color: 'blue' }}>{text}</span>
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'remarks',
      title: 'Remarks',
      dataIndex: 'remarks',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },
  ]

  //handling pagination and sorting
  const onTableChange = (pagination, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_branch_trackings',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        employee_id: employee_id,
      },
      'get',
      (response) => {
        // console.log(response);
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

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Branch Tracking</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CButton
                className="btn-sm"
                color="warning"
                onClick={() =>
                  navigate({ pathname: '/employee-profile', search: `?id=${employee_id}` })
                }
              >
                <i className="fa fa-arrow-left"></i>Back
              </CButton>
              <br />
              <br />
              <DataTable
                data={data}
                columns={columns}
                pageSize={pageSize}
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
