import React, { useEffect, useState } from 'react';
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

} from '@coreui/react';
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage';
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector';
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector';
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'

import { InternalRequisitionIssueModel } from 'src/models/internal-requisition-issuance'


import BaseListing from 'src/BaseListings';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useNavigate, useSearchParams, useLocation } from 'react-router-dom';
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector';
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
  const [params, setParams] = useState({ id });
  const Base = new BaseListing();
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [employees, setEmployees] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [model, setModel] = useState(InternalRequisitionIssueModel);
  const [model1, setModel1] = useState({});
  const [data, setData] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false)

  const [displayFromCount, setDisplayFromCount] = useState(0);
  const [displayToCount, setDisplayToCount] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [inputQty, setInputQty] = useState(0);
  const [BrandId, setBrandId] = useState({});
  const [BrandName, setBrandName] = useState({});
  const [ConsumptionDate, setConsumptionDate] = useState('')
  const [refranceId, setrefranceId] = useState('')



  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true);
    wtApiCall(
      'item_issuance/' + id,
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id: id
      },
      'get',
      (response) => {
        const record = { ...model }
        record.internal_requisition_details = [...response.data.details]
        setModel(record)
        setData(response.data)
        setrefranceId(response.data.id)
        setIsLoading(false)
      },
      (error) => {
        // Handle the error
      }
    );
  };
  const navigate = useNavigate();



  const changeValues = (key, val, recordId) => {
    let record = { ...model };
    console.log(record);
    if (key === 'employee_id') {
      record.employee_id = val.value;
      record.employee.name = val.label;
    }
    if (key === 'warehouse_id') {
      record.warehouse_id = val.value;
      record.warehouse.name = val.label;
    }
    if (key === 'brand_id') {
      setBrandId(prevState => ({
        ...prevState,
        [recordId]: val.value
      }));

      setBrandName(prevState => ({
        ...prevState,
        [recordId]: val.label
      }));
    }

    if (key === 'qty_issued') {
      setInputQty(prevState => ({
        ...prevState,
        [recordId]: val.target.value
      }));
    };
    setModel(record);
  };

  const save = (e) => {

    let counter = 0;
    const updatedModel = {
      ...model,
      employee_id: model.employee_id ?? data.employee_id,
      warehouse_id: model.warehouse_id ?? data.warehouse_id,
      issuance_date: ConsumptionDate ?? data.issuance_date,
      consume_refrance_id: refranceId,
    };
    updatedModel.internal_requisition_details =
      updatedModel.internal_requisition_details.map((detail) => {
        const consumed = parseFloat(inputQty[detail.id]) || 0;
        if (consumed > 0) counter++;
        return {
          ...detail,
          qty_consumed: consumed,
        };
      });

    if (counter > 0) {
      const method = editId ? 'put' : 'post'
      const url = editId ? `item_consumption/${editId}` : 'item_consumption'

      wtApiCall(
        url,
        updatedModel,
        method,
        (response) => {
          setIsDisabled(false)
          lzNotifySuccessMessage(response.data)
          // onClose()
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
    } else {
      alert("No Quantity Entered");
      e.preventDefault();
    }
  }

  const getConsumptionShow = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    const targetId = editId || viewId
    wtApiCall(
      'item_consumption/' + targetId,
      {
        _page_index: page || currentPage,
        _page_size: size || pageSize,
        _sort_order: sorter || [],
        id: targetId,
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
        setConsumptionDate(response.data.issuance_date)
        setrefranceId(response.data.consume_refrance_id)
        setIsLoading(false)

        // map brand ids/names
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
          qtys[d.id] = d.consumed_qty ?? d.qty_consumed ?? ''
        })
        setInputQty(qtys)
      },
      (error) => {
        console.error(error)
        setIsLoading(false)
      },
    )
  }

  const handleinputValue = (e, record) => {
    const inputValue = e.target.value
    if (!/^\d*\.?\d*$/.test(inputValue)) return
    if (inputValue === '' || inputValue === '.') {
      setInputQty((prev) => ({
        ...prev,
        [record.id]: inputValue,
      }))
      return
    }
    const numericValue = parseFloat(inputValue)
    const required = editId ? (Number(record.issued_total) -((Number(record.consumed_total))+(Number(record.returned_total)))+ (Number(record.quantity))) : (Number(record.quantity) - (Number(record.consumed_total) + (Number(record.returned_total)))) || 0
    console.log("total allowed", record.quantity)
    if (required <= 0) return
    let finalValue = numericValue
    if (numericValue > required) finalValue = required
    setInputQty((prev) => ({
      ...prev,
      [record.id]: finalValue,
    }))
  }

  const handleReturnDisable = (record) => {
    const required = editId ? (Number(record.quantity)) : (Number(record.quantity) - (Number(record.consumed_total) + (Number(record.returned_total)))) || 0
    return !!viewId || required <= 0
  }

  const isDisabledField = viewId || isDisabled


  const columns = [
    {
      key: 'id',
      title: () => {
        return (
          <div>
            ID
          </div>
        )
      },
      dataIndex: 'id',
      width: '50px',
    },
    {
      key: 'ir_id',
      title: () => {
        return (
          <div>
            Code
          </div>
        )
      },
      width: '100px',
      dataIndex: 'code',
      render: (text, record) => data.internal_requisition?.code,
    },
    {
      key: 'item_id',
      title: () => {
        return (
          <div>
            Item Name
          </div>
        )
      },
      dataIndex: 'item_name',
      render: (text, record) => record.item.name,
      width: '100px',
    },
    {
      key: 'item_unit_id',
      title: () => {
        return (
          <div>
            Item Unit
          </div>
        )
      },
      dataIndex: 'item_unit_id',
      render: (text, record) => record.item_unit.name,
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Quantity
          </div>
        )
      },
      // dataIndex: 'quantity',
        render: (text, record) => {
        if (editId || viewId) {
          return (Number(record.issued_total) || 0)
        }
        return record.quantity
      },
    },
    {
      key: 'returned_total',
      title: () => {
        return (
          <div>
            Returned qty
          </div>
        )
      },

      dataIndex: 'returned_total',
    },
    {
      key: 'consumed_total',
      title: () => {
        return (
          <div>
            Consumed qty
          </div>
        )
      },
      dataIndex: 'consumed_total',
    },
    {
      key: 'brand',
      title: () => {
        return (
          <div>
            Brand
          </div>
        )
      },
      width: '80px',
      render: (text, record) => record.item_brand.name,
    },
    {
      key: 'required_date',
      title: () => {
        return (
          <div>
            Issued Date
          </div>
        )
      },
      width: '90px',
      dataIndex: 'created_at',
      render: (text) => {
        const date = new Date(text);
        const formattedDate = date.toISOString().split('T')[0]; // Formats to 'YYYY-MM-DD'
        return formattedDate;
      },
    },
    {
      key: 'qty_issued',
      title: () => {
        return (
          <div>
            Input Quantity
          </div>
        );
      },
      sortDirections: ['ascend', 'descend'],
      render: (record, index) => (
        <span>
          <CFormInput
            placeholder="Input"
            value={inputQty[record.id] ?? ''}
            onChange={(e) => handleinputValue(e, record)}
            disabled={handleReturnDisable(record)}
          />
        </span>
      ),
      width: '80px',
    }

  ]
  useEffect(() => {
    Base.dropdownData('employees,warehouses', {}, [setEmployees, setWarehouses], 1)

    if (editId || viewId) {
      getConsumptionShow()
    } else {
      getData()
    }
  }, [id, editId, viewId])

  const { employee_id, employee, warehouse_id, warehouse, ir_id, brand } = model;
  const internal_requisition_details = model?.internal_requisition_details || [];

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">Item Consumption {viewId ? 'View' : editId ? 'Edit' : 'Form'}</CCardTitle>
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
                    <label> IR ID *</label>
                    <CFormInput
                      placeholder="Enter Code"
                      value={data.ir_id || ''}
                      disabled
                      className={errors.ir_id ? 'is-invalid' : ''}
                    />
                    {errors.ir_id && <ErrorMessage messages={errors.ir_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label> Employee </label>
                    <WidgetEmployeeSelector
                      employees={employees}
                      onChange={(values) => changeValues("employee_id", values)}
                      displayValue={employee.name}
                      reloadDropdownData={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
                      value={data.employee_id}
                      viewOnly
                    />
                    {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Warehouse</label>
                    <WidgetWarehouseSelector
                      warehouses={warehouses}
                      onChange={(values) => changeValues("warehouse_id", values)}
                      displayValue={warehouse.name}
                      reloadDropdownData={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
                      value={data.warehouse_id}
                      viewOnly
                    />
                    {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Consumption Date *</label>
                    <WidgetDatePicker
                      value={ConsumptionDate}
                      setDate={setConsumptionDate}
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
                pageSize={pageSize}
                totalRecords={totalRecords}
                // onTableChange={onTableChange}
                isLoading={isLoading}
                currentPage={currentPage}
              />
              <RowCount
                displayFromCount={displayFromCount}
                displayToCount={displayToCount}
                totalRecords={totalRecords}
              />

              {!viewId && (
                <CButton
                  color="primary"
                  disabled={isDisabled}
                  style={{ float: 'right' }}
                  onClick={save}
                >
                  Save
                </CButton>
              )}

            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>

  );
}
