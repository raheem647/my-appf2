import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash, cilPrint } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import { useNavigate } from 'react-router-dom'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat } from 'src/helpers/commons/moment'
// import Print from './Print'
export default function Orders() {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [RpsCompanies, setRpsCompanies] = useState([])
  const [filterRpsCompanyId, setFilterRpsCompanyId] = useState(0)
  const [filterRpsCompanyName, setFilterRpsCompanyName] = useState('')
  const [RpsTerms, setRpsTerms] = useState([])
  const [filterRpsTermId, setFilterRpsTermId] = useState(0)
  const [filterRpsTermName, setFilterRpsTermName] = useState('')
  const [Currencies, setCurrencies] = useState([])
  const [filterCurrencyId, setFilterCurrencyId] = useState(0)
  const [filterCurrencyName, setFilterCurrencyName] = useState('')
  const [filterDate, setFilterDate] = useState('')
  const [filterAmountPaid, setFilterAmountPaid] = useState('')
  const [filterTotalAmount, setFilterTotalAmount] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewOnly, setViewOnly] = useState(false)

  const onClose = () => {
    setIsAdding(false)
    setViewOnly(false)
    setEditId(0)
    getData()
  }

  const changeValues = (key, val) => {
    if (key === 'rps_company_id') {
      setFilterRpsCompanyId(val.value)
      setFilterRpsCompanyName(val.label)
    }
    if (key === 'rps_term_id') {
      setFilterRpsTermId(val.value)
      setFilterRpsTermName(val.label)
    }
    if (key === 'currency_id') {
      setFilterCurrencyId(val.value)
      setFilterCurrencyName(val.label)
    }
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
  const onTableChange = (pagination, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }
  const navigate = useNavigate()

  // const printOrder = (orderId) =>{
  //   wtApiCall(
  //     'print/' + orderId,
  //     {},
  //     'get',
  //     (response) => {
  //       const { data } = response
  //       Print(data)
  //     },
  //     (error) => {
  //       lzNotifyErrorMessageFromResult(error)
  //     },
  //   )
  // }



  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'orders',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        rps_company_id: filterRpsCompanyId,
        rps_term_id: filterRpsTermId,
        currency_id: filterCurrencyId,
        amount_paid: filterAmountPaid,
        total_amount: filterTotalAmount,
        date: filterDate,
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
      key: 'rps_company_id',
      title: () => {
        return (
          <div>
            Company Name
            {filterRpsCompanyName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterRpsCompanyName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.rps_company.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'rps_company_id',
        RpsCompanies,
        changeValues,
        'Select Rps Company',
        getData,
      ),
    },

    {
      key: 'currency_id',
      title: () => {
        return (
          <div>
            Currency
            {filterCurrencyName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCurrencyName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.currency.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'currency_id',
        Currencies,
        changeValues,
        'Select Currency',
        getData,
      ),
    },

    {
      key: 'amount_paid',
      title: () => {
        return (
          <div>
            Amount Paid
            {filterAmountPaid && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterAmountPaid}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'amount_paid',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('amount_paid', filterAmountPaid, setFilterAmountPaid, getData),
    },
    {
      key: 'total_amount',
      title: () => {
        return (
          <div>
            Total Amount
            {filterTotalAmount && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterTotalAmount}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_amount',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('total_amount', filterTotalAmount, setFilterTotalAmount, getData),
    },

    {
      key: 'date',
      title: () => {
        return (
          <div>
            Date
            {filterDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('date', filterDate, setFilterDate, getData),
      render: (text) => {
        return <span >{wtGetDateMonthYearFormat(text)}</span>
      },
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Orders') && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Orders') && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Orders') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('orders', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            { (
            <CButton
              className="text-white btn-sm"
              shape="rounded-pill"
              color="warning"
              // onClick={() => navigate({ pathname: '/print', search: `?id=${record.id}`,target:'blank' })}
              onClick={() => window.open(`/print?id=${record.id}`,'_blank')}
              // onClick={() => printOrder(record.id)}
            >
              <CIcon icon={cilPrint} />
            </CButton>
          )}
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData(
      'rps_companies,rps_terms,currencies',
      {},
      [setRpsCompanies, setRpsTerms, setCurrencies],
      1,
    )
    getData()
  }, [])

  return (
    <>
      {isAdding ? (
        <Form
          onClose={() => onClose()}
          editId={editId}
          RpsCompanies={RpsCompanies}
          reloadRpsCompanies={() => Base.dropdownData('rps_companies', {}, [setRpsCompanies], 1)}
          RpsTerms={RpsTerms}
          reloadRpsTerms={() => Base.dropdownData('rps_terms', {}, [setRpsTerms], 1)}
          Currencies={Currencies}
          reloadCurrencies={() => Base.dropdownData('currencies', {}, [setCurrencies], 1)}
          viewOnly={viewOnly}
        />
      ) : (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Orders</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Orders') && (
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
