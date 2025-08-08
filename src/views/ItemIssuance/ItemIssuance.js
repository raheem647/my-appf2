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

export default function ItemIssuance() {
  const { id } = useParams();
  const [params, setParams] = useState({ id });
  const Base = new BaseListing();
  const [code, setCode] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [errors, setErrors] = useState({});
  const [employees, setEmployees] = useState([]);
  const [warehouses, setWarehouses] = useState([]);
  const [brands, setBrands] = useState([]);
  const [model, setModel] = useState(InternalRequisitionIssueModel);
  const [data, setData] = useState([]);
  const [isDisabled, setIsDisabled] = useState(false)

  const [pageSize, setPageSize] = useState(10);
  const [currentPage, setCurrentPage] = useState(1);
  const [inputQty, setInputQty] = useState(0);
  const [BrandId, setBrandId] = useState({});
  const [BrandName, setBrandName] = useState({});
  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true);
    wtApiCall(
      'internal_requisition_details/' + id,
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id: id
      },
      'get',
      (response) => {
        const record = { ...model }
        record.internal_requisition_details = [...response.data.internal_requisition_details]
        setModel(record)
        setCode(response.data.code)
        setData(response.data)
        setIsLoading(false)
      },
      (error) => {
        // Handle the error
      }
    );
  };

  const getShow = (page = '', size = '', sorter = {}) => {
    setIsLoading(true);
    wtApiCall(
      'internal_requisition/' + id,
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id: id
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
      record.warehouse_id = val?.value || '';
      record.warehouse.name = val?.label || '';
      setBrandId({});
      setBrandName({});
      setModel(record);
      return;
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
        'item_issuance',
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
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      width: '15%',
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
      sorter: false,
      width: '10%',
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Qty Required
          </div>
        )
      },
      dataIndex: 'quantity',
      width: '10%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Qty Issusd
          </div>
        )
      },
      dataIndex: 'quantity',
      render: (text, record) => data.total_issued_quantity,
      width: '10%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Balance
          </div>
        )
      },
      dataIndex: 'quantity',
      width: '5%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Available Qty
          </div>
        )
      },
      dataIndex: 'quantity',
      render: (text, record) => (record.quantity - data.total_issued_quantity),
      width: '10%',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'required_date',
      title: () => {
        return (
          <div>
            Required Date
          </div>
        )
      },
      width: '10%',

      dataIndex: 'required_date',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
    },
    {
      key: 'brand',
      title: () => {
        return (
          <div>
            Brand
          </div>
        );
      },
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (record) => {
        return (
          <span>
            <WidgetItemBrandSelector
              item_brands={record.brands}
              onChange={(values) => changeValues("brand_id", values, record.id)}
              displayValue={BrandName[record.id] || ""}
              reloadDropdownData={() => Base.dropdownData('item_brands', { item_id: record.item.id }, [setBrands], 1)}
              value={BrandId[record.id] || null}
            />
          </span>
        );
      },
      width: '18%',
    },
    {
      key: 'qty_issued',
      title: () => {
        return (
          <div>
            Quantity Issuing
          </div>
        );
      },
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      render: (record, index) => {
        const availableQty = (record.quantity - data.total_issued_quantity);
        const isDisabled = availableQty <= 0;

        return (
          <CFormInput
            placeholder="Input"
            value={record.qty_issued = inputQty[record.id]}
            onChange={(val) => {
              const inputValue = val.target.value;
              if (!/^\d*$/.test(inputValue)) return;
              const numericValue = inputValue === '' ? 0 : parseInt(inputValue, 10);
              if (isDisabled) return;
              if (numericValue > availableQty) return;
              changeValues("qty_issued", val, record.id);
            }}
            onPressEnter={() => getData()}
            disabled={isDisabled}
          />
        );
      },
      width: '12%',
    }
  ]
  useEffect(() => {
    Base.dropdownData('employees,warehouses', {}, [setEmployees, setWarehouses], 1);
    getShow();
  }, []);

  const { employee_id, employee, warehouse_id, warehouse, ir_id, brand } = model;
  const internal_requisition_details = model?.internal_requisition_details || [];

  return (
    <CRow>
      <CCol md={12}>
        <CCard className="card-dark">
          <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
            <CCardTitle className="text-white">Item Issuance Form</CCardTitle>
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
                      value={id}
                      disabled
                      className={errors.id ? 'is-invalid' : ''}
                    />
                    {errors.id && <ErrorMessage messages={errors.id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Employee *</label>
                    <WidgetEmployeeSelector
                      employees={employees}
                      onChange={(values) => changeValues("employee_id", values)}
                      displayValue={employee.name}
                      reloadDropdownData={() => Base.dropdownData('employees', {}, [setEmployees], 1)}
                      value={employee_id}
                    />
                    {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                  </div>
                </CCol>
                <CCol md={3}>
                  <div className="form-group">
                    <label>Warehouse *</label>
                    <WidgetWarehouseSelector
                      warehouses={warehouses}
                      onChange={(values) => changeValues("warehouse_id", values)}
                      displayValue={warehouse.name}
                      reloadDropdownData={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
                      value={warehouse_id}
                    />
                    {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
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
