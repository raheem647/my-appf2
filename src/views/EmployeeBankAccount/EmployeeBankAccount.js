import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'

export default function EmployeeBankAccount({ employeeId }) {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [FilterBankName, setFilterBankName] = useState('')
  const [filterAccount, setFilterAccount] = useState('')
  const [filterBranch, setfilterBranch] = useState('')
  const [filterTitle, setfilterTitle] = useState('')
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [isVisible, setIsVisible] = useState(false)
  const [Banks, setBanks] = useState([])

  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
  }

  const onAdd = () => {
    setParams((prevState) => ({
      ...prevState,
      isAdding: true,
    }))
    setIsVisible(true)
  }
  const closeModal = () => {
    setIsVisible(false)
    getData()
  }

  const onEdit = (editId) => {
    setParams((prevState) => ({
      ...prevState,
      editId: editId,
      isAdding: false,
    }))

    setIsVisible(true)
  }

  const onView = (viewId) => {
    setParams((prevState) => ({
      ...prevState,
      viewId: viewId,
      isAdding: false,
    }))
    setIsVisible(true)
  }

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
      'employee_bank_accounts',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        bank_name: FilterBankName,
        branch: filterBranch,
        title: filterTitle,
        account: filterAccount,
        employee_id: employeeId,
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
      key: 'bank_id',
      title: () => {
        return (
          <div>
            Bank Name
            {FilterBankName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterBankName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.bank.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('bank name', FilterBankName, setFilterBankName, getData),
    },

    {
      key: 'branch',
      title: () => {
        return (
          <div>
            Branch
            {filterBranch && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterBranch}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'branch',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('branch', filterBranch, setfilterBranch, getData),
    },

    {
      key: 'title',
      title: () => {
        return (
          <div>
            Title
            {filterTitle && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterTitle}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'title',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('title', filterTitle, setfilterTitle, getData),
    },
    {
      key: 'acccount',
      title: () => {
        return (
          <div>
            Account
            {filterAccount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterAccount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'account',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('account', filterAccount, setFilterAccount, getData),
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Employee Bank Details') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Employee Bank Details') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Employee Bank Details') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('employee_bank_accounts', record.id, getData)}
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
    Base.dropdownData('banks', {}, [setBanks], 1)
    Base.loadActionFromHash((value) => setParams(value))
    getData()
  }, [])
  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && (
        <Form
          onClose={() => closeModal()}
          editId={editId}
          banks={Banks}
          reloadBanks={() => Base.dropdownData('banks', {}, [setBanks], 1)}
          employeeId={employeeId}
          visible={isVisible}
        />
      )}
      {editId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          banks={Banks}
          reloadBanks={() => Base.dropdownData('banks', {}, [setBanks], 1)}
          viewOnly={viewId}
          visible={isVisible}
          employeeId={employeeId}
        />
      )}
      {viewId > 0 && (
        <Form
          onClose={() => onClose()}
          editId={viewId}
          banks={Banks}
          reloadBanks={() => Base.dropdownData('banks', {}, [setBanks], 1)}
          viewOnly={viewId}
          visible={isVisible}
          employeeId={employeeId}
        />
      )}

      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardBody>
              <h4>Employee Bank Account</h4>
              <CRow>
                <CCol md={12}>
                  {Base.hasRights('Add Employee Bank Details') && (
                    <CButton
                      color="success"
                      className="text-white"
                      style={{ float: 'right' }}
                      onClick={() => onAdd()}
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
    </>
  )
}
