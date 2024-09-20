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
import { cilPlus, cilTrash, cilList, cilPencil, cilCheck, cilX } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import Loading from '../../helpers/commons/loader';

import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage';

import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector';
import WidgetAccountsSelectorVirtualized from 'src/widgets/Selectors/WidgetAccountsSelectorVirtualized';
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker';
import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import BaseListing from 'src/BaseListings';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import { useNavigate } from 'react-router-dom';
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector';
import { PETTY_CASH_DETAIL_APPROVED, PETTY_CASH_Detail_STATUS_NAME, PettyItemCashesDetailModel } from 'src/models/petty-item-cashes-detail'


export default function PettyCashesDetail() {
    const { id } = useParams();
    const [params, setParams] = useState({ id });
    const Base = new BaseListing();
    const [errors, setErrors] = useState({});
    const [pettyItems, setPettyItems] = useState([]);
    const [accounts, setAccounts] = useState([]);
    const [projects, setProjects] = useState([]);
    const [model, setModel] = useState(PettyItemCashesDetailModel);
    const [data, setData] = useState({ petty_category: [], petty_cashes_detail: { data: [] } });
    const [isDisabled, setIsDisabled] = useState(false)
    const [hideshow, setHideshow] = useState(false);
    const [selectedRows, setSelectedRows] = useState([]);
    const [selectAll, setSelectAll] = useState(false);
    const [isLoading, setIsLoading] = useState(true);

    const getShow = (request_id) => {
        if (request_id != 0) {
            wtApiCall(
                'petty_cash_detail/' + request_id,
                {},
                'get',
                (response) => {
                    const record = response.data;

                    const newModel = {
                        date: record.date,
                        price: record.price,
                        qty: record.qty,
                        total: record.total,
                        remarks: record.remarks,
                        unit_name: record.unit_name,
                        account_id: record.account_id,
                        account: {
                            name: record.account.name,
                        },
                        item_id: record.item_id,
                        item: {
                            name: record.item.name,
                        },
                        category_id: record.category_id,
                        category_name: record.category.name,

                        project_id: record.project_id,
                        project: {
                            name: record.project.name,
                        },

                    };

                    setModel(newModel);
                    setIsLoading(false);
                },
                (error) => {
                    lzNotifyErrorMessageFromResult(error.message);
                    setIsLoading(false);
                }
            );
        }
    }

    const getData = () => {
        setIsLoading(true);
        wtApiCall(
            'petty_cash_detail',
            {
                petty_cash_id: id,

            },
            'get',
            (response) => {
                setData(response.data);
                setIsLoading(false)

            },
            (error) => {
                lzNotifyErrorMessageFromResult(error);
            }
        );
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
                record.total = record.qty * record.price;
            }
        }

        if (key === 'qty') {
            record.qty = val;
            if (record.price) {
                record.total = record.qty * record.price;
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

    const handleSelectAll = (e) => {
        setSelectAll(e.target.checked);
        if (e.target.checked) {
            const allIds = data.flatMap(row => row.petty_cash_details.map(detail => detail.id));
            setSelectedRows(allIds);
        } else {
            setSelectedRows([]);
        }
    };

    const handleSelectRow = (id) => {
        if (selectedRows.includes(id)) {
            setSelectedRows(selectedRows.filter(rowId => rowId !== id));
        } else {
            setSelectedRows([...selectedRows, id]);
        }
    };



    const save = (e) => {
        console.log("Form can be submitted");
        setIsDisabled(true)
        wtApiCall(
            'petty_cash_detail',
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


    const hideAndShow = () => {
        setHideshow(!hideshow); // Toggle visibility
    };



    const handleApprove = () => {
        if (selectedRows.length === 0) {
            return
        }
        wtApiCall(
            'petty_cash_detail/status',
            {
                data: selectedRows,
            },
            'post',
            (response) => {
                setIsDisabled(false)
                lzNotifySuccessMessage(response.data)
                getData()
            },
            (error) => {
                setIsDisabled(false)
                lzNotifyErrorMessageFromResult(error.message)
            },
        )
    }

    // const clear = () => {
    //     const newModel = {
    //         date: '',
    //         price: '',
    //         qty: '',
    //         total: '',
    //         remarks: '',
    //         unit_name: '',
    //         account_id: '',
    //         account: {
    //             name: '',
    //         },
    //         item_id: '',
    //         item: {
    //             name: '',
    //         },
    //         category_id: '',
    //         category_name: '',

    //         project_id: '',
    //         project: {
    //             name: '',
    //         },

    //     };
    //     setModel(newModel)
    // }

    useEffect(() => {
        Base.dropdownData('accounts', {}, [setAccounts], 1);
        Base.dropdownData('projects', {}, [setProjects], 1);
        getData();
    }, [])
    if (isLoading) {
        return Loading
    }

    const { account_id, account, item_id, item, date, unit_name, category_name, price, qty, total, project_id, project, remarks } = model;


    return (
        <>
            < CRow >
                <CCol md={12}>

                    <CCard className="card-dark">
                        {hideshow && (
                            <>
                                <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                                    <CCardTitle className="text-white text-center">Add New Expense</CCardTitle>
                                </CCardHeader>



                                <CCardBody>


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


                                        {/* <CButton
                                            color="warning"
                                            disabled={isDisabled}
                                            style={{ float: 'right', marginRight: '10px' }}
                                            onClick={clear}
                                            className='text-white'
                                        >
                                            Clear
                                        </CButton> */}

                                        <CButton
                                            color="primary"
                                            disabled={isDisabled}
                                            style={{ float: 'right' }}
                                            onClick={save}
                                        >
                                            Save
                                        </CButton>

                                        <CButton
                                            color="dark"
                                            disabled={isDisabled}
                                            style={{ float: 'right', marginRight: '10px' }}
                                            onClick={hideAndShow}
                                        >
                                            Close
                                        </CButton>

                                    </CForm>
                                </CCardBody>
                            </>
                        )}
                    </CCard>
                </CCol>
            </CRow >

            <CRow>
                <CCol md="12">
                    <CCard className="card-dark">
                        <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                            <CCardTitle className="text-white text-center">Petty Cashes Detail</CCardTitle>
                        </CCardHeader>
                        <CCardBody>
                            <CButton className="btn-sm" color="warning" onClick={() => navigate('/petty_cash')}>
                                <i className="fa fa-arrow-left"></i> Back
                            </CButton>
                            <CButton
                                color="info"
                                disabled={selectedRows.length === 0}
                                style={{ float: 'right' }}
                                onClick={() => handleApprove(PETTY_CASH_DETAIL_APPROVED, selectedRows)}
                                className="btn-sm text-white"
                            >
                                Approve
                            </CButton>

                            <CButton
                                color="success"
                                disabled={isDisabled}
                                style={{ float: 'right', marginRight: '10px' }}
                                // onClick={handleStatus(PETTY_CASH_DETAIL_APPROVED, record.id)}
                                className="btn-sm text-white"
                                onClick={hideAndShow}
                            >
                                Add New
                            </CButton>
                            <br />
                            <br />
                            <h5>Select All&nbsp;&nbsp;&nbsp;
                                <input
                                    type="checkbox"
                                    checked={selectAll}
                                    onChange={handleSelectAll}
                                />
                            </h5>
                            <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', width: '100%' }}>
                                <h4 style={{ margin: '0 10px 0 0' }}>Grand Total: </h4>

                                <div className='p-2 text-info' style={{ textAlign: 'right', fontSize: '1.5rem' }}>
                                    {data.length > 0 && data.reduce((grandSum, row) => {
                                        return grandSum + row.petty_cash_details.reduce((sum, col) => sum + col.total, 0);
                                    }, 0)}
                                </div>
                            </div>





                            {data.length > 0 && data.map((row) => (
                                <>
                                    <h4 className="text-center fw-bold text-dar pt-4 mb-0">{row.name}</h4>
                                    <br />
                                    <table className='table table-striped' style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
                                        <thead style={{ backgroundColor: '#f5f5f5', textAlign: 'left', fontWeight: 'bold' }}>
                                            <tr>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Select</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Date</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Petty Cash ID</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Item Name</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Project</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Account</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Unit</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Quantity</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Prie</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Total Price</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Remarks</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Status</th>
                                                <th className='p-2' style={{ borderBottom: '2px solid #ddd' }}>Actions</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {row.petty_cash_details.length > 0 && row.petty_cash_details.map((col) => (
                                                <tr key={col.id} style={{ borderBottom: '1px solid #ddd' }}>
                                                    <td className='text-center p-2'>
                                                        <input
                                                            type="checkbox"
                                                            value={col.id}
                                                            checked={selectedRows.includes(col.id)}
                                                            onChange={() => handleSelectRow(col.id)}
                                                            style={{ cursor: 'pointer' }}
                                                        />
                                                    </td>
                                                    <td className='p-2'>{col.date}</td>
                                                    <td className='p-2'>{col.petty_cash_id}</td>
                                                    <td className='p-2'>{col.petty_item.name}</td>
                                                    <td className='p-2'>{col.project.name}</td>
                                                    <td className='p-2'>{col.account.name}</td>
                                                    <td className='p-2'>{col.unit_name}</td>
                                                    <td className='p-2'>{col.qty}</td>
                                                    <td className='p-2'>{col.price}</td>
                                                    <td className='p-2'>{col.total}</td>

                                                    <td className='p-2'>{col.remarks}</td>
                                                   
                                                    <td className='p-2'>{PETTY_CASH_Detail_STATUS_NAME[col.status]}</td>
                                                    <td className='p-2'>
                                                        <CButton
                                                            className="text-white btn-sm"
                                                            color="success"
                                                            shape="rounded-pill"
                                                            onClick={() => getShow(col.id)}
                                                        >
                                                            <CIcon icon={cilList} />
                                                        </CButton>
                                                        <CButton
                                                            className="text-white btn-sm"
                                                            color="primary"
                                                            shape="rounded-pill"
                                                            onClick={() => getShow(col.id)}
                                                        >
                                                            <CIcon icon={cilPencil} />
                                                        </CButton>
                                                        <CButton
                                                            className="text-white btn-sm"
                                                            shape="rounded-pill"
                                                            color="danger"
                                                            onClick={() => Base.deleteData('petty_cash_detail', col.id, getData)}
                                                        >
                                                            <CIcon icon={cilTrash} />
                                                        </CButton>
                                                    </td>
                                                </tr>
                                            ))}
                                        </tbody>
                                        <tfoot>
                                            <tr>
                                                <th className='p-2 text-center border-0' colSpan={9}>Total</th>
                                                <td className='p-2 border-0'>
                                                    {(() => {
                                                        const total1 = row.petty_cash_details.reduce((sum, col) => {
                                                            return sum + col.total;
                                                        }, 0);
                                                        return total1;
                                                    })()}
                                                </td>
                                            </tr>



                                        </tfoot>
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


