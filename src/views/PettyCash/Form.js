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
    CInputGroup
} from '@coreui/react';
import { cilPlus, cilTrash } from '@coreui/icons'
import WidgetSelector from 'src/widgets/Selectors/WidgetSelector'

import CIcon from '@coreui/icons-react'

import Loading from '../../helpers/commons/loader';
// import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage';
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector';
import WidgetBranchSelector from 'src/widgets/Selectors/WidgetBranchSelector';
import WidgetDepartmentSelector from 'src/widgets/Selectors/WidgetDepartmentSelector';
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector';
import WidgetBankSelector from 'src/widgets/Selectors/WidgetBankSelector';
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized';
import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker'

import { PettyCashRequestModel, EMPLOYEE_SALARY_PAYMENT_METHOD_NAME, EMPLOYEE_SALARY_PAYMENT_METHOD_DROPDOWN_OPTIONS } from 'src/models/petty-cash-request'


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
    const [branches, setBranches] = useState([]);
    const [departments, setDepartments] = useState([]);
    const [projects, setProjects] = useState([]);
    const [warehouses, setWarehouses] = useState([]);
    const [banks, setBanks] = useState([]);
    const [accounts, setAccounts] = useState([]);
    const [model, setModel] = useState(PettyCashRequestModel);
    const [model1, setModel1] = useState({});
    const [data, setData] = useState([]);
    const [isDisabled, setIsDisabled] = useState(false)

    const [ChequeDate, setChequeDate] = useState('')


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

    // const getTableFooter = () => {
    //     // const record = [...model]

    //     let grandTotal = 0
    //     return (
    //         <tr>
    //             <th colSpan={2} style={{ textAlign: 'right' }}>Total</th>
    //             <th></th>
    //             <th></th>
    //             <th></th>
    //             <th></th>
    //             <th></th>
    //         </tr>
    //     )
    // }

    const getData = (page = '', size = '', sorter = {}) => {
        // console.log(id)
        setIsLoading(true);
        wtApiCall(
            'petty_request/' + id,
            {
                _page_index: page ? page : currentPage,
                _page_size: size ? size : pageSize,
                _sort_order: sorter ? sorter : [],
                id: id
            },
            'get',
            (response) => {
                setModel(response.data)
                // setData(response.data)
                setIsLoading(false)
                console.log(model)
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
        if (key === 'account_id') {
            // Set account_id and reset account.name
            record.account_id = val;
            // Ensure account exists before trying to set its name

            record.account = '';

        }

        if (key === 'pay_through') {
            record.pay_through = val.value
        }
        if (key === 'bank_id') {
            record.bank_id = val.value
            record.bank = val.label
        }
        if (key === 'amount') {
            record.amount = val.value
        }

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
            dataIndex: 'code',
            // render: (text, record) => code,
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
            //   render: (text, record) => record.item.name,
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
            //   render: (text, record) => record.item_unit.name,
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
            render: (record) => {

                return (
                    <span>
                        <WidgetItemBrandSelector
                            item_brands={record.item_brands}
                            onChange={(values) => changeValues("brand_id", values, record.id)}
                            displayValue={BrandName[record.id] || ""}
                            reloadDropdownData={() => Base.dropdownData('item_brands', { item_id: record.item_id }, [setBrands], 1)}
                            value={BrandId[record.id] || ""}
                        />
                    </span>
                );
            },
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
                        value={record.qty_issued = inputQty[record.id]}
                        onChange={(val) => changeValues("qty_issued", val, record.id)}
                        onPressEnter={() => getData()} // Assuming getData fetches the filtered data

                    />
                </span>

            ),
            width: '80px',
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
        Base.dropdownData('banks', {}, [setBanks], 1);
        Base.dropdownData('accounts', {}, [setAccounts], 1);
        // Base.dropdownData('department', {}, [setDepartments], 1);
        // Base.dropdownData('employees', {}, [setEmployees], 1);
        // Base.dropdownData('warehouses', {}, [setWarehouses], 1);
        // Base.dropdownData('brand_id', {}, [setBrands], 1);
        getData();
    }, []);

    const { branch_id, branch, department_id, department, project, project_id, bank, bank_id, pay_through, amount, cheque_date, petty_request_details, pett_remark, account_id, account } = model;
    //   const internal_requisition_details = model?.internal_requisition_details || [];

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
                                        <label>Petty Request No *</label>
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
                                        <label>Branch</label>
                                        <WidgetBranchSelector
                                            branches={branches}
                                            onChange={(values) => changeValues("warehouse_id", values)}
                                            displayValue={branch.name}
                                            //   reloadDropdownData={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
                                            value={branch_id}
                                            // viewOnly={true}
                                        />
                                        {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Department</label>
                                        <WidgetDepartmentSelector
                                            departments={departments}
                                            onChange={(values) => changeValues("warehouse_id", values)}
                                            displayValue={department.name}
                                            //   reloadDropdownData={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
                                            value={department_id}
                                            // viewOnly={true}
                                        />
                                        {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                                    </div>
                                </CCol>
                                <CCol md={3}>
                                    <div className="form-group">
                                        <label>Project</label>
                                        <WidgetProjectSelector
                                            projects={projects}
                                            onChange={(values) => changeValues("warehouse_id", values)}
                                            displayValue={project.name}
                                            //   reloadDropdownData={() => Base.dropdownData('warehouses', {}, [setWarehouses], 1)}
                                            value={project_id}
                                            // viewOnly={true}
                                        />
                                        {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                                    </div>
                                </CCol>

                                <CCol md={3}>
                                    <CInputGroup>
                                        <label>Payment Method</label>
                                        <WidgetSelector
                                            selectedValue={pay_through}
                                            displayValue={EMPLOYEE_SALARY_PAYMENT_METHOD_NAME[pay_through]}
                                            options={EMPLOYEE_SALARY_PAYMENT_METHOD_DROPDOWN_OPTIONS}
                                            showCloudIcon={false}
                                            onChange={(values) => changeValues('pay_through', values)}
                                        />
                                        {/* {errors.paid_through && <ErrorMessage messages={errors.paid_through} />} */}
                                    </CInputGroup>
                                </CCol>


                                {pay_through === 2 && (
                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Bank</label>
                                            <WidgetBankSelector
                                                banks={banks}
                                                onChange={(values) => changeValues("bank_id", values)}
                                                reloadDropdownData={() => Base.dropdownData('banks', {}, [setBanks], 1)}
                                                value={bank_id}
                                                displayValue={bank}
                                            />
                                            {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                                        </div>
                                    </CCol>
                                )}

                                {pay_through === 1 && (
                                    <>
                                        <CCol md={3}>
                                            <div className="form-group">
                                                <label style={{ fontWeight: 'bold' }}>Cheque Date</label>
                                                <WidgetDatePicker value={ChequeDate} setDate={setChequeDate} />
                                                {errors.beneficiary_name && <ErrorMessage messages={errors.beneficiary_name} />}
                                            </div>
                                        </CCol>

                                        <CCol md={3}>
                                            <div className="form-group">
                                                <label style={{ fontWeight: 'bold' }}>Amount</label>
                                                <CFormInput
                                                    type="number"
                                                    placeholder="Enter Amount"
                                                    value={amount}
                                                    onChange={(ev) => changeValues('amount', ev.target.value)}
                                                    className={errors.beneficiary_name ? 'is-invalid' : ''}
                                                />
                                                {errors.beneficiary_name && <ErrorMessage messages={errors.beneficiary_name} />}
                                            </div>
                                        </CCol>
                                    </>
                                )}

                                <CCol md={3}>
                                    <div className="form-group">
                                        <label style={{ fontWeight: 'bold' }}>Account</label>
                                        <WidgetAccountsSelectorVirtualized
                                            // onChange={(value) => HandleAccountChange(value, i)}
                                            onChange={(values) => changeValues("account_id", values)}

                                            data={accounts}
                                            value={account_id}
                                            displayValue={account}
                                            // viewOnly={viewOnly}
                                            reloadDropdownData={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}

                                            showFormInputView={true}
                                        />
                                    </div>
                                </CCol>
                            </CRow>

                            <CRow>
                                <CCol>
                                    <div className="form-group">
                                        <label style={{ fontWeight: 'bold' }}>Remarks</label>
                                        <textarea
                                            className='form-control form-control-sm'
                                            rows={4}  // Increased number of rows
                                            cols={50}  // Specify the number of columns
                                            value={pett_remark}
                                            onWheel={() => document.activeElement.blur()}
                                            onChange={(ev) => changeValues("remarks", ev.target.value)}
                                        />

                                    </div>
                                </CCol>
                            </CRow>
                            {/* <CCol md={3}>
                  <div className="form-group">
                    <label>Employee</label>
                    <WidgetEmployeeSelector
                    //   branches={branches}
                    //   onChange={(values) => changeValues("branch_id", values)}
                      displayValue={employee.name}
                    //   reloadDropdownData={() => Base.dropdownData('branches', {}, [setEmployees], 1)}
                      value={employee_id}
                    />
                    {errors.employee_id && <ErrorMessage messages={errors.employee_id} />}
                  </div>
                </CCol> */}


                            {/* <DataTable
                                // data={internal_requisition_details}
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
