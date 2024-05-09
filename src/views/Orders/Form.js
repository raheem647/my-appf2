import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CInputGroup,
  CRow,
  CTable,
  CTableBody,
  CTableDataCell,
  CTableFoot,
  CTableHead,
  CTableHeaderCell,
  CTableRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import Loading from '../../helpers/commons/loader'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import { cilPlus, cilTrash } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'
import WidgetRpsCompaniesSelector from 'src/widgets/Selectors/WidgetRpsCompaniesSelector'
import WidgetRpsTermsSelector from 'src/widgets/Selectors/WidgetRpsTermsSelector'
import WidgetCurrenciesSelector from 'src/widgets/Selectors/WidgetCurrenciesSelector'
export default function Form(props) {
  const {
    onClose,
    editId,
    RpsCompanies,
    reloadRpsCompanies,
    RpsTerms,
    reloadRpsTerms,
    Currencies,
    reloadCurrencies,
    viewOnly,
  } = props

  const [isDisabled, setIsDisabled] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [RpsCompanyId, setRpsCompanyId] = useState(0)
  const [RpsCompanyName, setRpsCompanyName] = useState('')
  const [RpsTermId, setRpsTermId] = useState(0)
  const [RpsTermName, setRpsTermName] = useState('')
  const [CurrencyId, setCurrencyId] = useState(0)
  const [CurrencyName, setCurrencyName] = useState('')
  const [Date, setDate] = useState('')
  const [AmountPaid, setAmountPaid] = useState('')
  const [ItemCode, setItemCode] = useState('')
  const [ItemName, setItemName] = useState('')
  const [UnitOfMeasure, setUnitOfMeasure] = useState('')
  const [UnitPrice, setUnitPrice] = useState('')
  const [Quantity, setQuantity] = useState('')
  const [TotalUnitPrice, setTotalUnitPrice] = useState('')
  const [TotalQuantity, setTotalQuantity] = useState('')
  const [TotalAmount, setTotalAmount] = useState('')

  const [OrderDetails, setOrderDetails] = useState([
    {
      item_code: '',
      item_name: '',
      unit_of_measure: '',
      unit_price: '',
      quantity: '',
      total_amount: 0,
    },
  ])

  const HandleInputChange = (e, index) => {
    const { name, value } = e.target
    const list = [...OrderDetails]
    list[index][name] = value

    // Calculate total amount for the current row
    const unitPrice = parseFloat(list[index].unit_price) || 0
    const quantity = parseFloat(list[index].quantity) || 0
    list[index].total_amount = unitPrice * quantity

    setOrderDetails(list)

    // Calculate and update the total unit price, total quantity, and total amount
    const totalUnitPrice = list.reduce((total, item) => total + parseFloat(item.unit_price) || 0, 0)
    const totalQuantity = list.reduce((total, item) => total + parseFloat(item.quantity) || 0, 0)
    const totalAmount = list.reduce((total, item) => total + parseFloat(item.total_amount) || 0, 0)

    setTotalUnitPrice(totalUnitPrice)
    setTotalQuantity(totalQuantity)
    setTotalAmount(totalAmount)
  }

  const HandleRemove = (index) => {
    const list = [...OrderDetails]
    list.splice(index, 1)
    setOrderDetails(list)
  }

  const HandleAddClick = () => {
    setOrderDetails([
      ...OrderDetails,
      {
        item_code: '',
        item_name: '',
        unit_of_measure: '',
        unit_price: '',
        quantity: '',
        total_amount: 0,
      },
    ])
  }

  const [errors, setErrors] = useState([])

  const changeValues = (key, val) => {
    if (key === 'rps_company_id') {
      setRpsCompanyId(val.value)
      setRpsCompanyName(val.label)
    }
    if (key === 'rps_term_id') {
      setRpsTermId(val.value)
      setRpsTermName(val.label)
    }
    if (key === 'currency_id') {
      setCurrencyId(val.value)
      setCurrencyName(val.label)
    }
  }

  const save = () => {
    setIsDisabled(true)
    console.log(OrderDetails)
    wtApiCall(
      'orders' + (editId > 0 ? '/' + editId : ''),
      {
        rps_company_id: RpsCompanyId,
        rps_term_id: RpsTermId,
        currency_id: CurrencyId,
        amount_paid: AmountPaid,
        date: Date,
        order_details: OrderDetails,
      },
      editId > 0 ? 'put' : 'post',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error.message)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'orders/' + editId,
        {},
        'get',
        (response) => {
          setRpsCompanyId(response.data.rps_company_id)
          setRpsCompanyName(response.data.rps_company.name)
          setRpsTermId(response.data.rps_term_id)
          setRpsTermName(response.data.rps_term.terms_and_conditions)
          setCurrencyId(response.data.currency_id)
          setCurrencyName(response.data.CurrencyName)
          setAmountPaid(response.data.amount_paid)
          setDate(response.data.date)
          setOrderDetails(response.data.order_details)

          setTotalUnitPrice(response.data.total_unit_price)
          setTotalQuantity(response.data.total_quantity)
          setTotalAmount(response.data.total_amount)
          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error.message)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])
  if (isLoading) {
    return Loading
  }
  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">{editId ? 'Edit' : 'Add New'} Order</CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
              Back
            </CButton>
            <br />
            <br />
            <CForm>
              <CRow>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Company Name</label>
                    <WidgetRpsCompaniesSelector
                      rps_companies={RpsCompanies}
                      displayValue={RpsCompanyName}
                      value={RpsCompanyId}
                      placeholder="Select Rps Company"
                      onChange={(values) => changeValues('rps_company_id', values)}
                      reloadDropdownData={() => reloadRpsCompanies()}
                      viewOnly={viewOnly}
                    />
                    {errors.rps_company_id && <ErrorMessage messages={errors.rps_company_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Date</label>
                    <WidgetDatePicker
                      value={Date}
                      setDate={setDate}
                      placeholder="Select Date"
                      className={errors.date ? 'is-invalid' : ''}
                    />
                    {errors.date && <ErrorMessage messages={errors.date} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Currency</label>
                    <WidgetCurrenciesSelector
                      currencies={Currencies}
                      displayValue={CurrencyName}
                      value={CurrencyId}
                      placeholder="Select Currency"
                      onChange={(values) => changeValues('currency_id', values)}
                      reloadDropdownData={() => reloadCurrencies()}
                      viewOnly={viewOnly}
                    />
                    {errors.currency_id && <ErrorMessage messages={errors.currency_id} />}
                  </CInputGroup>
                </CCol>
                <CCol md={4}>
                  <div className="form-group">
                    <label>Amount paid</label>
                    <CFormInput
                      placeholder="Enter Amount paid"
                      value={AmountPaid}
                      onChange={(ev) => setAmountPaid(ev.target.value)}
                      readOnly={viewOnly}
                      className={errors.amount_paid ? 'is-invalid' : ''}
                    />
                    {errors.amount_paid && <ErrorMessage messages={errors.amount_paid} />}
                  </div>
                </CCol>
                <CCol md={4}>
                  <CInputGroup>
                    <label>Terms & Conditions</label>
                    <WidgetRpsTermsSelector
                      rps_terms={RpsTerms}
                      displayValue={RpsTermName}
                      value={RpsTermId}
                      placeholder="Select Terms & Conditions"
                      onChange={(values) => changeValues('rps_term_id', values)}
                      reloadDropdownData={() => reloadRpsTerms()}
                      viewOnly={viewOnly}
                    />
                    {errors.rps_term_id && <ErrorMessage messages={errors.rps_term_id} />}
                  </CInputGroup>
                </CCol>
              </CRow>
              <hr />
              <CRow>
                <CCol>
                  <CButton
                    color="success"
                    className="text-white btn-sm"
                    style={{ float: 'right' }}
                    onClick={HandleAddClick}
                  >
                    {' '}
                    <CIcon icon={cilPlus} />
                    Add More
                  </CButton>
                </CCol>
                <br />
                <br />
              </CRow>

              <CTable>
                <CTableHead>
                  <CTableRow>
                    <CTableHeaderCell>Item Code</CTableHeaderCell>
                    <CTableHeaderCell>Item Name</CTableHeaderCell>
                    <CTableHeaderCell>UOM</CTableHeaderCell>
                    <CTableHeaderCell>Unit Price</CTableHeaderCell>
                    <CTableHeaderCell>Quantity</CTableHeaderCell>
                    <CTableHeaderCell>Total Amount</CTableHeaderCell>
                  </CTableRow>
                </CTableHead>

                <CTableBody>
                  {OrderDetails.map((val, i) => {
                    return (
                      <>
                        <CTableRow>
                          <CTableDataCell>
                            <CFormInput
                              name="item_code"
                              value={val.item_code}
                              onChange={(e) => HandleInputChange(e, i)}
                              readOnly={viewOnly}
                              className={errors.item_code ? 'is-invalid' : ''}
                            />
                            {errors.item_code && <ErrorMessage messages={errors.item_code} />}
                          </CTableDataCell>
                          <CTableDataCell>
                            <CFormInput
                              name="item_name"
                              value={val.item_name}
                              onChange={(e) => HandleInputChange(e, i)}
                              readOnly={viewOnly}
                              className={errors.item_name ? 'is-invalid' : ''}
                            />
                            {errors.item_name && <ErrorMessage messages={errors.item_name} />}
                          </CTableDataCell>
                          <CTableDataCell>
                            <CFormInput
                              name="unit_of_measure"
                              value={val.unit_of_measure}
                              onChange={(e) => HandleInputChange(e, i)}
                              readOnly={viewOnly}
                              className={errors.unit_of_measure ? 'is-invalid' : ''}
                            />
                            {errors.unit_of_measure && (
                              <ErrorMessage messages={errors.unit_of_measure} />
                            )}
                          </CTableDataCell>
                          <CTableDataCell>
                            <CFormInput
                              type="number"
                              name="unit_price"
                              value={val.unit_price}
                              onChange={(e) => HandleInputChange(e, i)}
                              readOnly={viewOnly}
                              className={errors.unit_price ? 'is-invalid' : ''}
                            />
                            {errors.unit_price && <ErrorMessage messages={errors.unit_price} />}
                          </CTableDataCell>
                          <CTableDataCell>
                            <CFormInput
                              type="number"
                              name="quantity"
                              value={val.quantity}
                              onChange={(e) => HandleInputChange(e, i)}
                              readOnly={viewOnly}
                              className={errors.quantity ? 'is-invalid' : ''}
                            />
                            {errors.quantity && <ErrorMessage messages={errors.quantity} />}
                          </CTableDataCell>
                          <CTableDataCell>
                            <CFormInput
                              onChange={(e) => HandleInputChange(e, i)}
                              readOnly={viewOnly}
                              className={errors.total_amount ? 'is-invalid' : ''}
                              value={val.total_amount}
                            />
                            {errors.total_amount && <ErrorMessage messages={errors.total_amount} />}
                          </CTableDataCell>
                          <CTableDataCell md={1}>
                            {OrderDetails.length !== 1 && (
                              <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => HandleRemove(i)}
                              >
                                <CIcon icon={cilTrash} />
                              </CButton>
                            )}
                          </CTableDataCell>
                        </CTableRow>
                      </>
                    )
                  })}
                </CTableBody>

                <CTableFoot>
                  <CTableRow>
                    <th style={{ color: '#046ecc', textAlign: 'center' }} colSpan={3}>Total</th>
                    <th style={{ textAlign: 'center' }}>{TotalUnitPrice}</th>
                    <th style={{ textAlign: 'center' }}>{TotalQuantity}</th>
                    <th style={{ textAlign: 'center' }}>{TotalAmount}</th>
                  </CTableRow>
                </CTableFoot>
              </CTable>
              <br />
              {!viewOnly && (
                <CButton color="primary" onClick={() => save()} disabled={isDisabled}>
                  Submit
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
