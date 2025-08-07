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
// import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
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
    // console.log(id)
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
        console.log(model);
      },
      (error) => {
        // Handle the error
      }
    );
  };
  const navigate = useNavigate();

  // const HandleRemove = (index) => {
  //   const updatedDetails = [...model.internal_requisition_details];
  //   updatedDetails.splice(index, 1);
  //   const updatedModel = {
  //     ...model,
  //     internal_requisition_details: updatedDetails
  //   };
  //   setModel(updatedModel);
  // };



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

  // const deleteItem = (index) => {
  //   alert("sd");
  //   let record = { ...model }
  //   if (inputQty > 0) {
  //     record.internal_requisition_details.splice(index, 1)
  //   }
  //   setModel(record)
  // }


  const columns = [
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
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      width: '25%',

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
      sorter: false,
      width: '10',
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('unit', FilterItemUnit, setFilterItemUnit, getData),
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Qty Demanded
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
      width: '10',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Qty Issusd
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
      render: (text, record) => record.total_issued_quantity,
      width: '10',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Qty Returned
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
      width: '10',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Balance Qty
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
      width: '10',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('quantity', FilterQuantity, setFilterQuantity, getData),
    },
    {
      key: 'quantity',
      title: () => {
        return (
          <div>
            Available Qty
            {availableQuantities && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{availableQuantities}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'quantity',
      render: (text, record) => record.remaining_quantity,
      width: '10',
      sorter: false,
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
      width: '20%',

      dataIndex: 'required_date',
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('required_date', FilterRequiredDate, setFilterRequiredDate, getData),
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
      sorter: false,
      sortDirections: ['ascend', 'descend'],
      // ...getColumnSearchProps('remarks', FilterRemarks, setFilterRemarks, getData),
      width: '10%',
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
      width: '40%',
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
      render: (record, index) => (
        <span>
          <CFormInput
            placeholder="Input"
            value={record.qty_issued = inputQty[record.id]}
            onChange={(val) => changeValues("qty_issued", val, record.id)}
            onPressEnter={() => getData()} // Assuming getData fetches the filtered data

          />
        </span>

      ),
      width: '15%',
    },

    // {
    //   key: 'index',
    //   title: 'Remove',
    //   render: (text, record, index) => (
    //     <CButton
    //       className="text-white btn-sm"
    //       shape="rounded-pill"
    //       color="danger"
    //       onClick={() => HandleRemove(index)}
    //     >
    //       <CIcon icon={cilTrash} />
    //     </CButton>
    //   ),
    //   width: '80px',
    // }





  ]
  useEffect(() => {
    Base.dropdownData('employees,warehouses', {}, [setEmployees, setWarehouses], 1);
    // Base.dropdownData('brand_id', {}, [setBrands], 1);
    // getData();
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
