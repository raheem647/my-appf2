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
import Loading from '../../helpers/commons/loader';
// import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage';
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector';
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector';
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'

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
  const [model, setModel] = useState({
    employee_id: '',
    employee: { name: '' },
    warehouse_id: '',
    warehouse: { name: '' },
    brand_id: '',
    brand: { name: '' },
  });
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

  const getData = (page = '', size = '', sorter = {}) => {
    // console.log(id)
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
        console.log(response.data.internal_requisition_details)
        setCode(response.data.code)
        setData(response.data.internal_requisition_details);
        setIsLoading(false);
      },
      (error) => {
        // Handle the error
      }
    );
  };
  const navigate = useNavigate();

  const changeValues = (key, val, recordId) => {
    let record = { ...model };
    if (key === 'employee_id') {
      record.employee_id = val.value;
      record.employee.name = val.label;
    }
    if (key === 'warehouse_id') {
      record.warehouse_id = val.value;
      record.warehouse.name = val.label;
    }
    if (key === 'brand_id') {
      record[recordId] = { value: val.value, label: val.label };
    }
    if (key === 'input_qty') {
      setAvailableQuantities((prevQuantities) => ({
        ...prevQuantities,
        [recordId]: val.target.value,
      }));
    }

    setModel(record);
  };

  const save = (e) => {

    let counter = 0;
    Object.values(availableQuantities).forEach((quantity) => {
      if (quantity > 0) {
        counter++;
      }
    });

    if (counter > 0) {
      console.log("Form can be submitted");
      setIsDisabled(true)
      wtApiCall(
        'item_issuance',
        {
          data1: model,
          item_brand: model1,
          item_qty: availableQuantities,
          data2: data
        },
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      width: '50px',

      // ...getColumnSearchProps('id', FilterID, setFilterID, getData),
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

      render: (text, record) => code,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('code', FilterCode, setFilterCode, getData),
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      width: '100px',

      // ...getColumnSearchProps('item_name', FilterItemName, setFilterItemName, getData),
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('unit', FilterItemUnit, setFilterItemUnit, getData),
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'required_date',
      title: () => {
        return (
          <div>
            Required Date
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

      dataIndex: 'required_date',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('required_date', FilterRequiredDate, setFilterRequiredDate, getData),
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
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (record) => (
        <span>
          <WidgetItemBrandSelector
            item_brands={record.item_brands}
            onChange={(values) => changeValues("brand_id", values, record.id)}
            displayValue={model[record.id] ? model[record.id].label : ""}
            reloadDropdownData={() => Base.dropdownData('item_has_brands', { item_id: record.item_id }, [setBrands], 1)}
            value={model[record.id] ? model[record.id].value : ""}

          />
        </span>
      ),
      width: '200px',
    },

    {
      key: 'remarks',
      title: () => {
        return (
          <div>
            Remarks
            {FilterRemarks && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{FilterRemarks}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'remarks',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('remarks', FilterRemarks, setFilterRemarks, getData),
      width: '30px',
    },
    {
      key: 'qty_issuing',
      title: () => {
        return (
          <div>
            Input Quantity
          </div>
        );
      },
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (record) => (
        <span>
          <CFormInput
            placeholder="Input"
            value={availableQuantities[record.id] || ''}
            onChange={(val) => changeValues("input_qty", val, record.id)}
            onPressEnter={() => getData()} // Assuming getData fetches the filtered data

          />
        </span>

      ),
      width: '80px',
    }


  ]
  useEffect(() => {
    Base.dropdownData('employees', {}, [setEmployees], 1);
    Base.dropdownData('warehouses', {}, [setWarehouses], 1);
    // Base.dropdownData('brand_id', {}, [setBrands], 1);
    getData();
  }, []);

  const { employee_id, employee, warehouse_id, warehouse, brand_id, brand } = model;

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
                    <label>Employee</label>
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
                    <label>Warehouse</label>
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
              {/* <DataTable
                data={data}
                columns={columns}
                pageSize={pageSize}
                totalRecords={totalRecords}
                // onTableChange={onTableChange}
                isLoading={isLoading}
                currentPage={currentPage}
              /> */}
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
