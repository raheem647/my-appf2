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

export default function ItemReturnForm() {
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
  const [returnDate, setReturnDate] = useState('')
  const [isTableLoading, setIsTableLoading] = useState(false)
  const [refranceId, setrefranceId] = useState('')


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

        record.warehouse_id = ''
        record.warehouse.name = ''
        record.employee_id = ''
        record.employee.name = ''

        const brandIds = {}
        const brandNames = {}
        response.data.internal_requisition_details.forEach((d) => {
          if (d.item_brand) {
            brandIds[d.id] = d.item_brand.id
            brandNames[d.id] = d.item_brand.name
          } else if (d.brands?.length > 0) {
            brandIds[d.id] = d.brands[0].value
            brandNames[d.id] = d.brands[0].label
          }
        })
        setBrandId(brandIds)
        setBrandName(brandNames)
        setModel(record)
        setData(response.data)
        setrefranceId(response.data.id)
        setCode(response.data.code)
        setIsLoading(false)
      },
      (error) => {
        console.error(error)
        setIsLoading(false)
      },
    )
  }

  const getReturnShow = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    const targeteId = editId || viewId
    wtApiCall(
      'item_return/' + targeteId,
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
        setReturnDate(response.data.return_date)
        setrefranceId(response.data.consume_refrance_id)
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

      },
      (error) => {
        console.error(error)
        setIsLoading(false)
      },
    )
  }


  const changeValues = (key, val, recordId) => {
    let record = { ...model }

    if (key === 'employee_id') {
      record.employee_id = val.value || ''
      record.employee.name = val.label || ''
      setModel(record)

      if (record.warehouse_id) {
        getIssuedItemsForReturn(val.value, record.warehouse_id)
      }
      if (record.warehouse_id != '') {
        getShow()
        setInputQty({})
      }
    }

    if (key === 'warehouse_id') {
      const warehouseCleared = !val?.value

      setModel((prevModel) => {
        let updated = { ...prevModel }
        updated.warehouse_id = val?.value || ''
        updated.warehouse.name = val?.label || ''

        if (warehouseCleared) {
          updated.warehouse_id = ''
          updated.warehouse.name = ''
          getShow()
          setInputQty({})
        } else {
          if (updated.employee_id && val?.value) {
            getIssuedItemsForReturn(updated.employee_id, val.value)
          }
        }

        return updated
      })
      return
    }

    if (key === 'qty_issued') {
      setInputQty((prevState) => ({
        ...prevState,
        [recordId]: val.target.value,
      }))
    }

    setModel(record)
  }

  const save = (e) => {
    const updatedDetails = model.internal_requisition_details.map((row) => ({
      ...row,
      qty_returned: inputQty[row.id] ? parseFloat(inputQty[row.id]) : 0,
    }))

    const filteredDetails = updatedDetails.filter((row) => row.qty_returned > 0)

    if (filteredDetails.length === 0) {
      alert('No Quantity Entered')
      e.preventDefault()
      return
    }

    const payload = {
      ...model,
      return_details: updatedDetails,
      return_date: returnDate,
      consume_refrance_id: refranceId,
    }

    const method = editId ? 'put' : 'post'
    const url = editId ? `item_return/${editId}` : 'item_return'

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

  const getIssuedItemsForReturn = (employeeId, warehouseId) => {
    if (!employeeId || !warehouseId) return;

    setIsTableLoading(true);

    wtApiCall(
      'item_return/get-issued-items',
      {
        ir_id: id,
        employee_id: employeeId,
        warehouse_id: warehouseId,
      },
      'get',
      (response) => {
        const payload = response?.data || {};
        const detailsFromApi = payload.details || [];
        const consumeIds = payload.consume_refrance_ids || [];

        setrefranceId(consumeIds[0] || '');

        setModel((prevModel) => {
          const prevDetails = prevModel.internal_requisition_details || [];

          if (!prevDetails.length) {
            return { ...prevModel, internal_requisition_details: detailsFromApi };
          }

          const updatedDetails = prevDetails.map((row) => {
            const apiDetail = detailsFromApi.find(
              (d) => Number(d.id) === Number(row.id)
            );

            if (!apiDetail) return row;

            const issuedQty = Number(apiDetail.issued_qty ?? row.issued_qty ?? 0);
            const returnedQty = Number(apiDetail.qty_return ?? row.qty_return ?? 0);
            const consumedQty = Number(apiDetail.qty_consumed ?? row.qty_consumed ?? 0);
            const returnAllowed = Math.max(issuedQty - (returnedQty + consumedQty), 0);

            return {
              ...row,
              issued_qty: issuedQty,
              qty_issued: issuedQty,
              qty_return: returnedQty,
              qty_consumed: consumedQty,
              return_allowed: returnAllowed,
              brands: apiDetail.brands || row.brands || [],
            };
          });

          return { ...prevModel, internal_requisition_details: updatedDetails };
        });

        setIsTableLoading(false);
      },
      (error) => {
        console.error('Error fetching issued items:', error);
        setIsTableLoading(false);
      }
    );
  };

  const handleReturnDisable = (record) => {
    if (!editId) {
      const allowed = Number(record.return_allowed ?? 0);
      if (allowed > 0) {
        const issued = 0
        return issued
      } else {
        const issued = 0
        return issued <= 0
      }
    } else {
      const required = Number(record.required_qty ?? record.quantity ?? 0)
      const returned = Number(record.qty_return ?? 0) + Number(record.qty_consumed ?? 0)
      const issued = (Number(record.issued_total ?? record.qty_issued ?? 0) - (Number(record.consumed_total ?? 0))) || 0
      return issued <= 0
    }
  }


  const handleReturnChange = (e, record) => {
    const inputValue = e.target.value
    if (!/^\d*\.?\d*$/.test(inputValue)) return

    setInputQty((prev) => ({
      ...prev,
      [record.id]: inputValue,
    }))

    if (inputValue === '' || inputValue === '.') return
    const numericValue = parseFloat(inputValue)
    const required = editId ? Number(record.required_qty) : Number(record.quantity) || 0
    const returned = editId ? (Number(record.returned_total) - (Number(record.quantity)) + (Number(record.consumed_total ?? 0))) : (Number(record.qty_return) + Number(record.qty_consumed ?? 0)) || 0
    const issued = editId ? (Number(record.issued_total ?? 0) - returned) : (Number(record.qty_issued ?? 0) - returned) || 0
    if (issued <= 0) return

    let finalValue = numericValue
    if (numericValue > issued) finalValue = issued
    if (finalValue !== numericValue) {
      setInputQty((prev) => ({
        ...prev,
        [record.id]: finalValue,
      }))
    }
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
      width: '10%',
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
          return record.issued_total ?? 0
        }
        return record.issued_qty ?? record.qty_issued ?? 0
      },
      width: '10%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'issued_qty',
      title: () => {
        return <div>Qty Returned</div>
      },
      dataIndex: 'issued_qty',
      render: (text, record) => {
        if (editId || viewId) {
          return record.quantity ?? 0
        }
        return record.qty_return ?? 0
      },
      width: '10%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    ...(editId ? [{
      key: 'total-return',
      title: () => <div>Total Returned</div>,
      dataIndex: 'issued_qty',
      render: (text, record) => record.returned_total ?? 0,
      width: '10%',
      sorter: false,
    }] : []),
    {
      key: 'consumed_qty',
      title: () => {
        return <div>Qty consumed</div>
      },
      dataIndex: 'consumed_qty',
      render: (text, record) => {
        if (editId || viewId) {
          return record.consumed_total ?? 0
        }
        return record.qty_consumed ?? 0
      },
      width: '10%',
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
              viewOnly={viewId || editId}
            />
          </span>
        )
      },
      width: '18%',
    },
    {
      key: 'qty_issuing',
      title: () => <div>Quantity Return</div>,
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (record) => {
        return (
          <CFormInput
            placeholder="Input"
            value={inputQty[record.id] ?? ''}
            onChange={(e) => handleReturnChange(e, record)}
            disabled={handleReturnDisable(record)}

          />
        )
      },
      width: '12%',
    },
  ]
  useEffect(() => {
    Base.dropdownData('employees,warehouses', {}, [setEmployees, setWarehouses], 1)

    if (editId || viewId) {
      getReturnShow()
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
              Item Return {viewId ? 'View' : editId ? 'Edit' : 'Form'}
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
                      viewOnly={viewId || editId}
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
                      viewOnly={viewId || editId}
                    />
                    {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                  </div>
                </CCol>

                <CCol md={3}>
                  <div className="form-group">
                    <label>Return Date *</label>
                    <WidgetDatePicker
                      value={editId || viewId ? model.return_date : returnDate}
                      setDate={setReturnDate}
                      disabled={viewId || isDisabled}
                      placeholder="Select Return Date"
                      className={errors.return_date ? 'is-invalid' : ''}
                      viewOnly={viewId}
                    />
                    {errors.return_date && <ErrorMessage messages={errors.return_date} />}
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
