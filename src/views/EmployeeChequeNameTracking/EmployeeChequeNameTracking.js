import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilFile } from '@coreui/icons'

export default function EmployeeProjectTracking() {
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
      key: 'old_desigation_id',
      title: 'Old Desigation',
      render: (record) => <span style={{ color: 'red' }}>{record.old_designation.name}</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    {
      key: 'new_desigation_id',
      title: 'new Desigation',
      render: (record) => <span style={{ color: 'green' }}>{record.new_designation.name}</span>,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
    },

    // {
    //   key: 'effective_date',
    //   title: 'Effective Date',
    //   dataIndex: 'effective_date',
    //   render: (text) => {
    //     return <span style={{ color: 'blue' }}>{text}</span>
    //   },
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    // },

    // {
    //   key: 'remarks',
    //   title: 'Remarks',
    //   dataIndex: 'remarks',
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    // },

    // {
    //   key: 'attachments',
    //   title: 'Designation Letter',
    //   dataIndex: 'attachments',
    //   render: (text, record) => (
    //     <Link target="_blank" to={record.designation_letter}>
    //       <CIcon icon={cilFile}></CIcon>
    //     </Link>
    //   ),
    // },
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
      'employee_designation_trackings',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        employee_id: employee_id,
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

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Designation Tracking</CCardTitle>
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
