import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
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
import { render } from '@testing-library/react'
import { SOURCE_TYPE_NAME } from 'src/models/account-configuration'

export default function TrainingTitles() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('training_titles', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [FilterAccount, setFilterAccount] = useState('')
  const [SourceType, setSourceType] = useState('')

  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [Accounts, setAccounts] = useState([])
  
  const onClose = () => {
    Base.setHashAction({}, (value) => setParams(value))
    getData()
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
      'account_configuration',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        acount_name: FilterAccount,
        source_type: SourceType,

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
      key: 'source_type',
      title: () => {
        return (
          <div>
            Type
            {SourceType && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{SourceType}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => SOURCE_TYPE_NAME[record.source_type],
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('account id', SourceType, setSourceType, getData),
    },
    {
      key: 'account_id',
      title: () => {
        return (
          <div>
            Account
            {FilterAccount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterAccount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.account_id ? record.account.name : '' ,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('account id', FilterAccount, setFilterAccount, getData),
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Configuration') && (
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
            {Base.hasRights('Edit Configuration') && (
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
            {/* {Base.hasRights('Delete Configuration') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('configuration', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )} */}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData('accounts', {}, [ setAccounts], 1)

    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding &&
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewId}
          accounts={Accounts}
          reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}

        />}

      {editId > 0 && <Form onClose={() => onClose()}
        editId={editId}
        viewOnly={viewId}
        accounts={Accounts}
        reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}


      />}
      {viewId > 0 && <Form onClose={() => onClose()}
        editId={viewId}
        viewOnly={viewId}
        accounts={Accounts}
        reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}


      />}

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Account Configuration</CCardTitle>
              </CCardHeader>
              <CCardBody>
                {/* <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Configuration') && (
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
                </CRow> */}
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
