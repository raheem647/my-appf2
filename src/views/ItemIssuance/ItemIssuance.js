import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CForm,
  CFormInput,
  CFormTextarea,
  CRow,
} from '@coreui/react'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage'
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector'
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { InternalRequisitionIssueModel } from 'src/models/internal-requisition-issuance'
import BaseListing from 'src/BaseListings'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useNavigate, useSearchParams } from 'react-router-dom'
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

export default function ItemIssuance() {
  const [searchParams] = useSearchParams()
  const location = useLocation()
  const id = location.state?.id || null
  const viewId = window.location.hash.includes('viewId:')
    ? window.location.hash.split('viewId:')[1]
    : null
  const editId = window.location.hash.includes('editId:')
    ? window.location.hash.split('editId:')[1]
    : null

  const Base = new BaseListing()
  const [code, setCode] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [errors, setErrors] = useState({})
  const [employees, setEmployees] = useState([])
  const [warehouses, setWarehouses] = useState([])
  const [brands, setBrands] = useState([])
  const [model, setModel] = useState(InternalRequisitionIssueModel)
  const [data, setData] = useState([])
  const [isDisabled, setIsDisabled] = useState(false)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [inputQty, setInputQty] = useState(0)
  const [BrandId, setBrandId] = useState({})
  const [BrandName, setBrandName] = useState({})
  const navigate = useNavigate()
  const [IssanceDate, setIssanceDate] = useState('')
  const [isTableLoading, setIsTableLoading] = useState(false)

  const getShow = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'internal_requisition/' + id,
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id: id,
      },
      'get',
      (response) => {
        const record = { ...model }
        record.internal_requisition_details = [...response.data.internal_requisition_details]
        setModel(record)
        setData(response.data)
        setCode(response.data.code)
        setIsLoading(false)
      },
      (error) => {
        // Handle the error
      },
    )
  }

  const changeValues = (key, val, recordId) => {
    let record = { ...model }
    if (key === 'employee_id') {
      record.employee_id = val.value
      record.employee.name = val.label
    }
    if (key === 'warehouse_id') {
      const warehouseCleared = !val?.value
      setModel((prevModel) => {
        let updated = { ...prevModel }
        updated.warehouse_id = val?.value || ''
        updated.warehouse.name = val?.label || ''
        setBrandId({})
        setBrandName({})
        if (warehouseCleared) {
          updated.internal_requisition_details = updated.internal_requisition_details.map(
            (row) => ({
              ...row,
              available_qty: 0,
            }),
          )
          setInputQty({})
        }
        return updated
      })
      return
    }

    if (key === 'brand_id') {
      const isCleared = !val?.value
      setBrandId((prevState) => ({
        ...prevState,
        [recordId]: val.value || null,
      }))

      setBrandName((prevState) => ({
        ...prevState,
        [recordId]: val.label || '',
      }))

      if (val.value == null || val.value == 0) {
        Base.dropdownData('item_brands', {}, [setBrands], 1)
      }

      if (isCleared) {
        setBrandId((prevState) => {
          const newState = { ...prevState }
          newState[recordId] = null
          return newState
        })

        setBrandName((prevState) => {
          const newState = { ...prevState }
          newState[recordId] = ''
          return newState
        })
        setModel((prevModel) => {
          const updated = { ...prevModel }
          updated.internal_requisition_details = updated.internal_requisition_details.map((row) => {
            if (row.id === recordId) {
              return {
                ...row,
                available_qty: 0,
              }
            }
            return row
          })
          return updated
        })

        setInputQty((prev) => {
          const newQty = { ...prev }
          delete newQty[recordId]
          return newQty
        })

        return
      }

      const warehouseId = model.warehouse_id
      const selectedItem = model.internal_requisition_details.find((item) => item.id === recordId)

      if (warehouseId && selectedItem?.item?.id && val.value) {
        setIsLoading(true)
        wtApiCall(
          'item-stock',
          {
            warehouse_id: warehouseId,
            item_id: selectedItem.item.id,
            brand_id: val.value,
            item_unit_id: selectedItem.item_unit_id,
            ir_id: id,
          },
          'get',
          (response) => {
            setModel((prevModel) => {
              const updated = { ...prevModel }
              updated.internal_requisition_details = updated.internal_requisition_details.map(
                (row) => {
                  if (row.id === recordId) {
                    return {
                      ...row,
                      available_qty: response.data.available_quantity
                        ? response.data.available_quantity
                        : 0,
                      issued_qty: response.data.issued_quantity ? response.data.issued_quantity : 0,
                    }
                  }
                  return row
                },
              )
              return updated
            })
            setIsLoading(false)
          },
          (error) => {
            console.error(error)
            setIsLoading(false)
          },
        )
      }
    }

    if (key === 'qty_issued') {
      setInputQty((prevState) => ({
        ...prevState,
        [recordId]: val.target.value,
      }))
    }
    setModel(record)
  }
  const getIssuanceShow = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    const targeteId = editId || viewId
    wtApiCall(
      'item_issuance/' + targeteId,
      {
        _page_index: page || currentPage,
        _page_size: size || pageSize,
        _sort_order: sorter || [],
        id: targeteId,
      },
      'get',
      (response) => {
        const record = { ...response.data }

        record.internal_requisition_details = response.data.details.map((d) => ({
          ...d,
          brands: d.item_brands || d.brands || [],
        }))

        setModel(record)
        setData(response.data)
        setCode(response.data.code)
        setIssanceDate(response.data.issuance_date)
        setIsLoading(false)

        const brandIds = {}
        const brandNames = {}
        response.data.details.forEach((d) => {
          brandIds[d.id] = d.item_brand?.id || null
          brandNames[d.id] = d.item_brand?.name || ''
        })
        setBrandId(brandIds)
        setBrandName(brandNames)

        const qtys = {}
        response.data.details.forEach((d) => {
          qtys[d.id] = d.issued_qty ?? d.qty_issued ?? ''
        })
        setInputQty(qtys)

        const warehouseId = response.data.warehouse_id
        response.data.details.forEach((d) => {
          if (warehouseId && d.item?.id && d.item_brand?.id) {
            setIsLoading(true)
            wtApiCall(
              'item-stock',
              {
                warehouse_id: warehouseId,
                item_id: d.item.id,
                brand_id: d.item_brand.id,
                item_unit_id: d.item_unit_id,
                ir_id: id,
              },
              'get',
              (res) => {
                setModel((prev) => {
                  const updated = { ...prev }
                  updated.internal_requisition_details = updated.internal_requisition_details.map(
                    (row) => {
                      if (row.id === d.id) {
                        return {
                          ...row,
                          available_qty: res.data.available_quantity || 0,
                          issued_qty: res.data.issued_quantity || 0,
                        }
                      }
                      return row
                    },
                  )
                  return updated
                })
                setIsLoading(false)
              },
              (err) => {
                console.error(err)
                setIsLoading(false)
              },
            )
          }
        })
      },
      (error) => {
        console.error(error)
        setIsLoading(false)
      },
    )
  }

  const save = (e) => {
    const updatedDetails = model.internal_requisition_details.map((row) => ({
      ...row,
      qty_issued: inputQty[row.id] ? parseFloat(inputQty[row.id]) : 0,
    }))

    const filteredDetails = updatedDetails.filter((row) => row.qty_issued > 0)

    if (filteredDetails.length === 0) {
      alert('No Quantity Entered')
      e.preventDefault()
      return
    }

    const payload = {
      ...model,
      internal_requisition_details: updatedDetails,
      issuance_date: IssanceDate,
    }

    const method = editId ? 'put' : 'post'
    const url = editId ? `item_issuance/${editId}` : 'item_issuance'

    wtApiCall(
      url,
      payload,
      method,
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        navigate(-1)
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

  const isDisabledField = viewId || isDisabled

  const columns = [
    {
      key: 'item_id',
      title: () => {
        return <div>Item Name</div>
      },
      dataIndex: 'item_name',
      render: (text, record) => record.item.name,
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      width: '15%',
    },
    {
      key: 'item_unit_id',
      title: () => {
        return <div>Item Unit</div>
      },
      dataIndex: 'item_unit_id',
      render: (text, record) => record.item_unit.name,
      sorter: false,
      width: '10%',
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'quantity',
      title: () => <div>Qty Required</div>,
      dataIndex: 'quantity',
      width: '10%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => {
        if (editId || viewId) {
          return record.required_qty
        }
        return text
      },
    },
    {
      key: 'issued_qty',
      title: () => {
        return <div>Qty Issued</div>
      },
      dataIndex: 'issued_qty',
      render: (text, record) => {
        if (editId || viewId) {
          return record.quantity
        }
        return record.issued_qty ?? record.qty_issued ?? 0
      },
      width: '10%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'balance_qty',
      title: () => {
        return <div>Balance</div>
      },
      render: (text, record) => {
        if (editId || viewId) {
          const total_return = Number(record.returned_total)
          return ((record.required_qty - record.issued_total) + total_return )
        } else {
          if (!record.issued_qty) {
            return (record.quantity - (record.qty_issued - record.qty_return))
          }

          const required = Number(record.quantity) || 0
          const Returned_QTY = Number(record.qty_return) || 0
          const issued = Number(record.issued_qty) || 0
          return (required - issued + Returned_QTY)
        }
      },
      width: '5%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'available_qty',
      title: () => {
        return <div>Available Qty</div>
      },
      dataIndex: 'available_qty',
      render: (text, record) => record.available_qty ?? 0,
      width: '10%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'required_date',
      title: () => {
        return <div>Required Date</div>
      },
      width: '10%',

      dataIndex: 'required_date',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'brand',
      title: () => {
        return <div>Brand</div>
      },
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (record) => {
        return (
          <span>
            <WidgetItemBrandSelector
              item_brands={record.brands || []}
              onChange={(values) => changeValues('brand_id', values, record.id)}
              displayValue={BrandName[record.id] || ''}
              reloadDropdownData={() =>
                Base.dropdownData('item_brands', { item_id: record.item.id }, [setBrands], 1)
              }
              value={BrandId[record.id] || null}
              viewOnly={viewId}
            />
          </span>
        )
      },
      width: '18%',
    },
    {
      key: 'qty_issuing',
      title: () => <div>Quantity Issuing</div>,
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (record) => {
        return (
          <CFormInput
            placeholder="Input"
            value={inputQty[record.id] ?? ''}
            onChange={(e) => {
              const inputValue = e.target.value
              if (!/^\d*\.?\d*$/.test(inputValue)) return

              setInputQty((prev) => ({
                ...prev,
                [record.id]: inputValue,
              }))

              if (inputValue === '' || inputValue === '.') return

              const numericValue = parseFloat(inputValue)
              const required = editId ? Number(record.required_qty) : Number(record.quantity) || 0
              const returned_qty = Number(record.qty_return) || Number(record.returned_total) || 0
              const issued =  editId ? Number(record.issued_total) : (Number(record.issued_qty ?? 0))
              const row_issued = editId ? Number(record.quantity) : 0
              const balance = editId ? (required - issued  + row_issued ) : (required - issued + returned_qty)
              //  const available = Number(record.available_qty ?? 0)
              const balance_edit = editId ? required - Number(record.quantity) : required - issued
              let available = Number(record.available_qty ?? 0)
              const require_balance = (required + available)
              if (balance_edit >= available) {
                available = editId ? parseInt(require_balance) || 0 : Number(record.available_qty ?? 0)
              } else {
                available = editId ? parseInt(balance) || 0 : Number(record.available_qty ?? 0)
              }
              if (balance <= 0 || available <= 0) return

              let finalValue = numericValue
              if (numericValue > balance) finalValue = balance
              if (numericValue > available) finalValue = available
              if(required < available) finalValue = balance

              if (finalValue !== numericValue) {
                setInputQty((prev) => ({
                  ...prev,
                  [record.id]: finalValue,
                }))
              }
            }}
            disabled={(() => {
               const required = editId ? Number(record.required_qty) : Number(record.quantity) || 0
              const returned_qty = Number(record.qty_return) || Number(record.returned_total) || 0
              const issued =  editId ? Number(record.issued_total) : (Number(record.issued_qty ?? 0))
              const row_issued = editId ? Number(record.quantity) : 0
              const balance = editId ? (required - issued  + row_issued ) : (required - issued + returned_qty)
              const balance_edit = editId ? record.required_qty - record.quantity : required - issued
              //  const available = Number(record.available_qty ?? 0)
              let available = Number(record.available_qty ?? 0)
              const require_balance = (required + available)

              if (balance_edit > available) {
                available = editId ? parseInt(require_balance) || 0 : Number(record.available_qty ?? 0)
              } else {
                available = editId ? parseInt(balance) || 0 : Number(record.available_qty ?? 0)
              }
              return !!viewId || balance <= 0 || available <= 0
            })()}
          />
        )
      },
      width: '12%',
    },
  ]
  useEffect(() => {
    Base.dropdownData('employees,warehouses', {}, [setEmployees, setWarehouses], 1)

    if (editId || viewId) {
      getIssuanceShow()
    } else {
      getShow()
    }
  }, [id, editId, viewId])

  const { employee_id, employee, warehouse_id, warehouse, ir_id, brand } = model
  const internal_requisition_details = model?.internal_requisition_details || []

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">
              Item Issuance {viewId ? 'View' : editId ? 'Edit' : 'Form'}
            </CCardTitle>
          </CCardHeader>
          <CCardBody>
            <CButton className="btn-sm" color="warning" onClick={() => navigate(-1)}>
              <i className="fa fa-arrow-left"></i> Back
            </CButton>

            <br />
            <CForm>
              <CRow>
                <CCol md={3}>
                  <div className="form-group">
                    <label>IR ID *</label>
                    <CFormInput
                      placeholder="Enter Code"
                      value={editId || viewId ? model.ir_id : id}
                      disabled
                      className={
                        editId || viewId
                          ? errors.ir_id
                            ? 'is-invalid'
                            : ''
                          : errors.id
                            ? 'is-invalid'
                            : ''
                      }
                    />
                    {editId || viewId
                      ? errors.ir_id && <ErrorMessage messages={errors.ir_id} />
                      : errors.id && <ErrorMessage messages={errors.id} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Employee *</label>
                    <WidgetEmployeeSelector
                      employees={employees}
                      onChange={(values) => changeValues('employee_id', values)}
                      displayValue={employee.name}
                      reloadDropdownData={() =>
                        Base.dropdownData('employees', {}, [setEmployees], 1)
                      }
                      value={employee_id}
                      viewOnly={viewId}
                    />
                    {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Warehouse *</label>
                    <WidgetWarehouseSelector
                      warehouses={warehouses}
                      onChange={(values) => changeValues('warehouse_id', values)}
                      displayValue={warehouse.name}
                      reloadDropdownData={() =>
                        Base.dropdownData('warehouses', {}, [setWarehouses], 1)
                      }
                      value={warehouse_id}
                      viewOnly={viewId}
                    />
                    {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Issusance Date *</label>
                    <WidgetDatePicker
                      value={IssanceDate}
                      setDate={setIssanceDate}
                      disabled={viewId || isDisabled}
                      placeholder="Select Issusance Date"
                      className={errors.issuance_date ? 'is-invalid' : ''}
                    />
                    {errors.issuance_date && <ErrorMessage messages={errors.issuance_date} />}
                  </div>
                </CCol>
              </CRow>
              <br />
              <br />
              <br />
              <br />
              <DataTable
                data={internal_requisition_details}
                columns={columns}
                pagination={false}
                isLoading={isLoading}
              />
              {!viewId && (
                <CButton
                  color="primary"
                  disabled={isDisabled}
                  style={{ float: 'right' }}
                  onClick={save}
                >
                  {editId ? 'Update' : 'Save'}
                </CButton>
              )}
            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>
  )
}
