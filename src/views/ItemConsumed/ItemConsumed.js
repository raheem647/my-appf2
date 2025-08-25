import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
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
import { cilPlus, cilTrash } from '@coreui/icons'

import CIcon from '@coreui/icons-react'

import Loading from '../../helpers/commons/loader';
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
import { useNavigate } from 'react-router-dom';
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector';
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'


export default function ItemIssuance() {
  const { id } = useParams();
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



  const [FilterID, setFilterID] = useState('');
  const [filterBranchName, setFilterBranchName] = useState('');
  const [filterBranchId, setFilterBranchId] = useState(0);
  const [FilterQuantity, setFilterQuantity] = useState('');
  const [availableQuantities, setAvailableQuantities] = useState('');
  const [FilterRequiredDate, setFilterRequiredDate] = useState('');
  const [FilterRemarks, setFilterRemarks] = useState('');
  const [FilterItemName, setFilterItemName] = useState('');
  const [FilterItemUnit, setFilterItemUnit] = useState('');
  const [FilterCode, setFilterCode] = useState('');
  const [displayFromCount, setDisplayFromCount] = useState(0);
  const [displayToCount, setDisplayToCount] = useState(0);
  const [totalRecords, setTotalRecords] = useState(0);
  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [inputQty, setInputQty] = useState(0);
  const [BrandId, setBrandId] = useState({});
  const [BrandName, setBrandName] = useState({});
  const [ConsumptionDate, setConsumptionDate] = useState('')



  const getData = (page = '', size = '', sorter = {}) => {
    // console.log(id)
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
    Object.entries(inputQty).forEach(([id, quantity], index) => {
      if (quantity > 0) {
        counter++;
      }
    });

    if (counter > 0) {
      console.log("Form can be submitted");
      // setIsDisabled(true)
      wtApiCall(
        'item_consumption',
        model,
        'post',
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

  const columns = [
    {
      key: 'id',
      title: () => {
        return (
          <div>
            ID
            {FilterID && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterID}"</span>
                </span>
              </>
            )}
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
            {FilterCode && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterCode}"</span>
                </span>
              </>
            )}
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
            {FilterItemName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterItemName}"</span>
                </span>
              </>
            )}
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
            {FilterItemUnit && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterItemUnit}"</span>
                </span>
              </>
            )}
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
            {FilterQuantity && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterQuantity}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'quantity',
    },
    {
      key: 'required_date',
      title: () => {
        return (
          <div>
            Brand
            {FilterRequiredDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterRequiredDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      width: '130px',
      render: (text, record) => record.item_brand.name,
    },
    {
      key: 'required_date',
      title: () => {
        return (
          <div>
            Issued Date
            {FilterRequiredDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterRequiredDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      width: '130px',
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (record, index) => (
        <span>
          <CFormInput
            placeholder="Input"
            value={inputQty[record.id] ?? ''}
            onChange={(e) => {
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
              const required = Number(record.quantity) || 0
              if (required <= 0) return
              let finalValue = numericValue
              if (numericValue > required) finalValue = required
              setInputQty((prev) => ({
                ...prev,
                [record.id]: finalValue,
              }))
            }}
            disabled={(() => {
              const required = Number(record.quantity) || 0
              return required <= 0
            })()}
          />

        </span>

      ),
      width: '80px',
    }

  ]
  useEffect(() => {
    Base.dropdownData('employees', {}, [setEmployees], 1);
    Base.dropdownData('warehouses', {}, [setWarehouses], 1);
    getData();
  }, []);

  const { employee_id, employee, warehouse_id, warehouse, ir_id, brand } = model;
  const internal_requisition_details = model?.internal_requisition_details || [];

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">Item Consumption Form</CCardTitle>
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
                      value={data.ir_id || ''}
                      disabled
                      className={errors.ir_id ? 'is-invalid' : ''}
                    />
                    {errors.ir_id && <ErrorMessage messages={errors.ir_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Employee</label>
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
                      placeholder="Select Issusance Date"
                      className={errors.consumption_date ? 'is-invalid' : ''}
                    />
                    {errors.consumption_date && <ErrorMessage messages={errors.consumption_date} />}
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
              <CButton
                color="primary"
                disabled={isDisabled}
                style={{ float: 'right' }}
                onClick={save}
              >
                Save
              </CButton>

            </CForm>
          </CCardBody>
        </CCard>
      </CCol>
    </CRow>

  );
}
