import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

export default function EmailConfigurations() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('email_configurations', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [companies, setCompanies] = useState([])
  const [filterCompanyId, setFilterCompanyId] = useState('')
  const [filterCompanyName, setFilterCompanyName] = useState('')
  const [Branches, setBranches] = useState([])
  const [emailTypes, setEmailTypes] = useState([])
  const [filterBranchId, setFilterBranchId] = useState('')
  const [filterBranchName, setFilterBranchName] = useState('')
  const [filterEmailTypeName, setFilterEmailTypeName] = useState('')
  const [filterEmailType, setFilterEmailType] = useState('')
  const [filterSendTo, setFilterSendTo] = useState('')
  const [filterSendCC, setFilterSendCC] = useState('')
  const [filterSendBCC, setFilterSendBCC] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'company_id') {
      setFilterCompanyId(val.value)
      setFilterCompanyName(val.label)
      Base.dropdownData('branches', { company_id: val.value }, [setBranches], 1)
    }
    if (key === 'branch_id') {
      setFilterBranchId(val.value)
      setFilterBranchName(val.label)
    }
    if (key === 'email_types') {
      setFilterEmailType(val.value)
      setFilterEmailTypeName(val.label)
    }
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
      'email_configurations',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        company_id: filterCompanyId,
        email_type: filterEmailType,
        send_to: filterSendTo,
        branch_id: filterBranchId,
        send_cc: filterSendCC,
        send_bcc: filterSendBCC,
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

  // data Table columns
  const columns = [
    {
      key: 'company_id',
      title: () => {
        return (
          <div>
            Company
            {filterCompanyName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCompanyName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.company.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('company_id', companies, changeValues, 'Select Company', getData),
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
      render: (record) => record.branch.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps('branch_id', Branches, changeValues, 'Select Branch', getData),
    },
    {
      key: 'email_types',
      title: () => {
        return (
          <div>
            Email Type
            {filterEmailTypeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEmailTypeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.email_type_name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'email_types',
        emailTypes,
        changeValues,
        'Select Email Type',
        getData,
      ),
    },

    {
      key: 'send_to',
      title: () => {
        return (
          <div>
            Send To
            {filterSendTo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterSendTo}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'send_to',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('send_to', filterSendTo, setFilterSendTo, getData),
    },

    {
      key: 'send_cc',
      title: () => {
        return (
          <div>
            Send CC
            {filterSendCC && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterSendCC}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'send_cc',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('send_cc', filterSendCC, setFilterSendCC, getData),
    },

    {
      key: 'send_bcc',
      title: () => {
        return (
          <div>
            Send BCC
            {filterSendBCC && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterSendBCC}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'send_bcc',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('send_bcc', filterSendBCC, setFilterSendBCC, getData),
    },
    // {
    //   key: 'branches',
    //   title: () => {
    //     return (
    //       <div>
    //         Branches

    //       </div>
    //     )
    //   },
    //   render: (record) => record.branches.map((item) => item.name),
    //   dataIndex: 'branches',
    //   sorter: true,
    //   sortDirections: ['ascend', 'descend'],
    //   // ...getColumnSearchProps('send_bcc', filterSendBCC, setFilterSendBCC, getData),
    // },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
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
            <CButton
              className="text-white btn-sm"
              color="primary"
              shape="rounded-pill"
              onClick={() =>
                Base.setHashAction({ edit: record.id }, (value) =>
                  setParams((prev) => ({ ...prev, ...value })),
                )
              }
            >
              <CIcon icon={cilPencil} />
            </CButton>
            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="danger"
              onClick={() => Base.deleteData('email_configurations', record.id, getData)}
            >
              <CIcon icon={cilTrash} />
            </CButton>
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData('companies,email_types', {}, [setCompanies, setEmailTypes], 1)
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  // if(isLoading){
  //   return Loading
  // }

  return (
    <>
      {isAdding && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          companies={companies}
          reloadCompanies={() => Base.dropdownData('companies', {}, [setCompanies], 1)}
          emailTypes={emailTypes}
          reloadEmailTypes={() => Base.dropdownData('email_types', {}, [setEmailTypes], 1)}
        />
      )}

      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          companies={companies}
          reloadCompanies={() => Base.dropdownData('companies', {}, [setCompanies], 1)}
          emailTypes={emailTypes}
          reloadEmailTypes={() => Base.dropdownData('email_types', {}, [setEmailTypes], 1)}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          viewOnly={viewId}
        />
      )}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard>
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Email Configurations</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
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
