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
import { cilPlus, cilTrash, cilList, cilPencil } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import Loading from '../../helpers/commons/loader';
// import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage';
import WidgetEmployeeSelector from 'src/widgets/Selectors/WidgetEmployeeSelector';
import WidgetWarehouseSelector from 'src/widgets/Selectors/WidgetWarehouseSelector';
import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector';
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized';
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker';
import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import { PettyItemCashesDetailModel } from 'src/models/petty-item-cashes-detail'
import BaseListing from 'src/BaseListings';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useNavigate } from 'react-router-dom';
import WidgetItemBrandSelector from 'src/widgets/Selectors/WidgetItemBrandSelector';
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector';


export default function PettyCashesDetail() {
    const { id } = useParams();
    const [params, setParams] = useState({ id });
    const Base = new BaseListing();
    const [code, setCode] = useState('');
    const [isLoading, setIsLoading] = useState(true);
    const [errors, setErrors] = useState({});
    const [pettyItems, setPettyItems] = useState([]);
    const [accounts, setAccounts] = useState([]);
    const [projects, setProjects] = useState([]);

    const [model, setModel] = useState(PettyItemCashesDetailModel);
    const [model1, setModel1] = useState({});
    // const [data, setData] = useState([]);
    const [data, setData] = useState({ petty_category: [], petty_cashes_detail: { data: [] } });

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
        setIsLoading(true);
        wtApiCall(
            'petty_cashes_detail',
            {
                _page_index: page ? page : currentPage,
                _page_size: size ? size : pageSize,
                _sort_order: sorter ? sorter : [],
                petty_cash_id: id,

            },
            'get',
            (response) => {
                setData(response.data);
                // setTotalRecords(response.data.total)
                // setDisplayFromCount(response.data.from)
                // setDisplayToCount(response.data.to)
                // setIsLoading(false);
            },
            (error) => {
                lzNotifyErrorMessageFromResult(error);
            }
        );
    };

    const onTableChange = (pagination, sorter) => {
        const current_page = pagination.current;
        const Size = pagination.pageSize;
        getData(current_page, Size, sorter);
    };

    const navigate = useNavigate();

    const changeValues = (key, val, recordId) => {
        let record = { ...model };
        record.petty_cash_id = id
        if (key === 'date') {
            record.date = val;
        }

        if (key === 'item_id') {
            record.item_id = val.value;
            record.item.name = val.label;
            record.unit_name = val.unit_name;
            record.category_id = val.category_id;
            record.category_name = val.category_name;
        }
        if (key === 'account_id') {
            record.account_id = val;

            if (val === null) {
                record.account.name = '';
            }
            getItemsForAccount(record.account_id)

        }

        if (key === 'price') {
            record.price = val;
            if (record.qty) {
                record.total = record.qty * record.price; // Calculate total only if qty is set
            }
        }

        if (key === 'qty') {
            record.qty = val;
            if (record.price) {
                record.total = record.qty * record.price; // Calculate total only if price is set
            }
        }

        if (key === 'project_id') {
            record.project_id = val;

            if (val === null) {
                record.project.name = '';
            }
        }

        if (key === 'remarks') {
            record.remarks = val;
        }
        setModel(record);
    };

    const getItemsForAccount = (id) => {
        if (id != 0) {
            Base.dropdownData('petty_item_has_account', { account_id: id }, [setPettyItems], 1)
        }
    }

    const save = (e) => {
        console.log("Form can be submitted");
        // setIsDisabled(true)
        wtApiCall(
            'petty_cashes_detail',
            model,
            'post',
            (response) => {
                setIsDisabled(false)
                lzNotifySuccessMessage(response.data)
                getData()

                setModel(PettyItemCashesDetailModel);
                // onClose()
                // navigate(-1)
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
    const onChecked = (index, value) => {
        const record = [...model]
        record[index].is_checked = value
        setData(record)
      }
    
      const selectAll = (value) => {
        const record = [...model]
        record.map((item, index) => item.is_checked = value)
        setData(record)
      }


    

    useEffect(() => {
        // Base.dropdownData('items', {}, [setItems], 1);
        Base.dropdownData('accounts', {}, [setAccounts], 1);
        Base.dropdownData('projects', {}, [setProjects], 1);
        // Base.dropdownData('brand_id', {}, [setBrands], 1);
        getData();
    }, []);

    const { account_id, account, item_id, item, date, unit_name, category_name, price, qty, total, project_id, project, remarks } = model;


    return (
        <>
            < CRow >
                <CCol md={12}>
                    <CCard className="card-dark">
                        <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                            <CCardTitle className="text-white text-center">Add New Expenses</CCardTitle>
                        </CCardHeader>
                        <CCardBody>
                            <CButton className="btn-sm" color="warning" onClick={() => navigate(-1)}>
                                <i className="fa fa-arrow-left"></i> Back
                            </CButton>

                            <br />
                            <br />
                            <CForm>
                                <CRow>
                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Date</label>
                                            <WidgetDatePicker
                                                value={date}
                                                setDate={(values) => changeValues("date", values)}
                                            // viewOnly={viewOnly}
                                            />

                                        </div>
                                    </CCol>

                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Account</label>

                                            <WidgetAccountsSelectorVirtualized
                                                onChange={(values) => changeValues("account_id", values)}
                                                data={accounts}
                                                value={account_id}
                                                displayValue={account ? account.name : ''}
                                                reloadDropdownData={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
                                                showFormInputView={true}
                                            // viewOnly={viewOnly}
                                            />


                                        </div>
                                    </CCol>

                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Project</label>
                                            <WidgetProjectSelector
                                                onChange={(value) => changeValues('project_id', value)}
                                                data={projects}
                                                displayValue={project.name}
                                                reloadDropdownData={() => Base.dropdownData('projects', {}, [setProjects], 1)}
                                                value={project_id}
                                            // viewOnly={true}
                                            />
                                            {errors.warehouse_id && <ErrorMessage messages={errors.warehouse_id} />}
                                        </div>
                                    </CCol>



                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Petty Items</label>

                                            <WidgetItemSelector
                                                items={pettyItems}
                                                onChange={(values) => changeValues("item_id", values)}
                                                displayValue={item.name}
                                                // viewOnly={viewOnly}
                                                reloadDropdownData={() =>
                                                    Base.dropdownData(
                                                        'petty_item_has_account',
                                                        { account_id: account_id },
                                                        [setPettyItems],
                                                        1,
                                                    )
                                                }
                                                placeHolder={"Select Item"}
                                                value={item_id}
                                                size={'sm'}
                                            />
                                        </div>
                                    </CCol>

                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Item Unit</label>



                                            <CFormInput
                                                placeholder="Input"
                                                value={unit_name}
                                                // onChange={(val) => changeValues("qty_issued", val, record.id)}
                                                // onPressEnter={() => getData()} // Assuming getData fetches the filtered data
                                                viewOnly={true}
                                                size='sm'
                                            // style={{ width: '80px' }}
                                            />

                                        </div>
                                    </CCol>


                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Item Category</label>



                                            <CFormInput
                                                placeholder="Input"
                                                value={category_name}
                                                // onChange={(val) => changeValues("qty_issued", val, record.id)}
                                                // onPressEnter={() => getData()} // Assuming getData fetches the filtered data
                                                viewOnly={true}
                                                size='sm'
                                            // style={{ width: '80px' }}
                                            />

                                        </div>
                                    </CCol>

                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Price</label>


                                            <CFormInput
                                                placeholder="Input"
                                                type="number"

                                                value={price}
                                                // onChange={(val) => changeValues("price", val)}
                                                onChange={(ev) => changeValues("price", ev.target.value)}

                                                // onPressEnter={() => getData()} // Assuming getData fetches the filtered data
                                                // viewOnly={true}
                                                size='sm'
                                            // style={{ width: '80px' }}
                                            />

                                        </div>
                                    </CCol>

                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Quantity</label>
                                            <CFormInput
                                                type="number"
                                                placeholder="Input"
                                                value={qty}
                                                // onChange={(val) => changeValues("qty", val)}
                                                onChange={(ev) => changeValues("qty", ev.target.value)}

                                                // onPressEnter={() => getData()} // Assuming getData fetches the filtered data
                                                // viewOnly={true}
                                                size='sm'
                                            // style={{ width: '80px' }}
                                            />
                                        </div>
                                    </CCol>

                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Total</label>
                                            <CFormInput
                                                placeholder="Input"
                                                type="number"

                                                value={total}
                                                // onChange={(val) => changeValues("qty_issued", val, record.id)}
                                                // onPressEnter={() => getData()} // Assuming getData fetches the filtered data
                                                viewOnly={true}
                                                size='sm'
                                            // style={{ width: '80px' }}
                                            />

                                        </div>
                                    </CCol>

                                    <CCol md={3}>
                                        <div className="form-group">
                                            <label>Remarks</label>
                                            <textarea
                                                className='form-control form-control-sm'
                                                rows={1}
                                                // cols={50}
                                                value={remarks}
                                                onWheel={() => document.activeElement.blur()}
                                                // readOnly={viewOnly}
                                                onChange={(ev) => changeValues("remarks", ev.target.value)}
                                            />
                                        </div>
                                    </CCol>


                                </CRow>
                                <br></br>
                                <CButton
                                    color="primary"
                                    disabled={isDisabled}
                                    style={{ float: 'right' }}
                                    onClick={save}
                                >
                                    Save
                                </CButton>
                                <br /><br />
                            </CForm>
                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow>
            <br />
            <CRow>
                <CCol md="12">
                    <CCard className="card-dark">
                        <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                            <CCardTitle className="text-white text-center">Petty Cashes Detail</CCardTitle>
                        </CCardHeader>
                        <CCardBody>

                            <CButton
                                color="success"
                                disabled={isDisabled}
                                style={{ float: 'right' }}
                                // onClick={save}
                                className="text-white"
                            >
                                Approve
                            </CButton>

                            <h5>Select All&nbsp;&nbsp;&nbsp;
                                <input type="checkbox" />
                            </h5>
                            {data.length > 0 && data.map((row) => (
                                <>



                                    <h4 className="text-center">{row.name}</h4>
                                    <br />
                                    <table className='table table-striped' style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                                        <thead>
                                            <tr>
                                                <td className='text-center text-white bg-info p-2 border'>Select</td>
                                                <td className='text-center text-white bg-info p-2 border'>Date</td>
                                                <td className='text-center text-white bg-info p-2 border'>Item Name</td>
                                                <td className='text-center text-white bg-info p-2 border'>Project</td>
                                                <td className='text-center text-white bg-info p-2 border'>Account</td>
                                                <td className='text-center text-white bg-info p-2 border'>Unit</td>
                                                <td className='text-center text-white bg-info p-2 border'>Quantity</td>
                                                <td className='text-center text-white bg-info p-2 border'>Price</td>
                                                <td className='text-center text-white bg-info p-2 border'>Total Price</td>
                                                <td className='text-center text-white bg-info p-2 border'>Remarks</td>
                                                <td className='text-center text-white bg-info p-2 border'>Actions</td>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {row.petty_cash_details.length > 0 && row.petty_cash_details.map((col) => (
                                                <tr key={col.id}>
                                                    <td className='text-center p-2 border'>
                                                        <input type="checkbox" value={col.id} />
                                                    </td>
                                                    <td className='text-center p-2 border'>{col.date}</td>
                                                    <td className='text-center p-2 border'>{col.petty_item.name}</td>
                                                    <td className='text-center p-2 border'>{col.project.name}</td>
                                                    <td className='text-center p-2 border'>{col.account.name}</td>
                                                    <td className='text-center p-2 border'>{col.unit_name}</td>
                                                    <td className='text-center p-2 border'>{col.qty}</td>
                                                    <td className='text-center p-2 border'>{col.price}</td>
                                                    <td className='text-center p-2 border'>{col.total}</td>
                                                    <td className='text-center p-2 border'>{col.remarks}</td>
                                                    <td className='text-center p-2 border'>
                                                        <>
                                                            <CButton
                                                                className="text-white btn-sm"
                                                                color="success"
                                                                shape="rounded-pill"
                                                                onClick={() =>
                                                                    Base.setHashAction({ view: col.id }, (value) =>
                                                                        setParams((prev) => ({ ...prev, ...value })),
                                                                    )
                                                                }
                                                            >
                                                                <CIcon icon={cilList} />
                                                            </CButton>

                                                            <CButton
                                                                className="text-white btn-sm"
                                                                color="primary"
                                                                shape="rounded-pill"
                                                                onClick={() =>
                                                                    Base.setHashAction({ edit: col.id }, (value) =>
                                                                        setParams((prev) => ({ ...prev, ...value })),
                                                                    )
                                                                }
                                                            >
                                                                <CIcon icon={cilPencil} />
                                                            </CButton>

                                                            <CButton
                                                                className="text-white btn-sm"
                                                                shape="rounded-pill"
                                                                color="danger"
                                                                onClick={() => Base.deleteData('petty_cash', col.id, getData)}
                                                            >
                                                                <CIcon icon={cilTrash} />
                                                            </CButton>
                                                        </>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>


                                </>

                            ))}

                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow >
        </>
    );
}


