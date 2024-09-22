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
    CRow,
} from '@coreui/react';
import DataTable from '../../widgets/DataTables/DataTable';
import { wtFormatMoney } from 'src/helpers/commons/utils'
import { cilTrash, cilList, cilPencil } from '@coreui/icons'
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
import { PETTY_CASH_DETAIL_APPROVED, PettyItemCashesDetailModel } from 'src/models/petty-item-cashes-detail'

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
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [displayFromCount, setDisplayFromCount] = useState(0);
    const [displayToCount, setDisplayToCount] = useState(0);

    const onTableChange = (pagination, sorter) => {
        const current_page = pagination.current;
        const Size = pagination.pageSize;
        getData(current_page, Size, sorter);
    };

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

    const columns = [
        {
            key: 'select',
            title: 'Select',
            render: (record) => (
                <td className='text-center p-2'>
                    <input
                        type="checkbox"
                        value={record.id}
                        checked={selectedRows.includes(record.id)}  
                        onChange={() => handleSelectRow(record.id)} 
                        style={{ cursor: 'pointer' }}
                    />
                </td>
            ),
        },
        {
            key: 'date',
            title: 'Date',
            dataIndex: 'date',
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'petty_cash_id',
            title: 'Petty Cash Id',
            dataIndex: 'petty_cash_id',
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'petty_item',
            title: 'Petty Item',
            render: (record) => {
                return record.petty_item.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'project',
            title: 'Project',
            render: (record) => {
                return record.project.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'account',
            title: 'Account',
            render: (record) => {
                return record.account.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'unit_name',
            title: 'Unit Name',
            dataIndex: 'unit_name',
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'qty',
            title: 'Quantity',
            dataIndex: 'qty',
            sorter: true,
            sortDirection: ['ascend', 'descend'],
        },
        {
            key: 'price',
            title: 'Price',
            dataIndex: 'price',
            sorter: true,
            sortDirections: ['ascend', 'descend'],
            render: (price) => wtFormatMoney(price, 'Rs'),
        },
        {
            key: 'total',
            title: 'Total',
            dataIndex: 'total',
            sorter: true,
            sortDirections: ['ascend', 'descend'],
            render: (total) => wtFormatMoney(total, 'Rs'),
        },
        {
            key: 'action',
            title: 'Action',
            render: (record) => {
                return (
                    <>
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
                    </>
                )
            },
        },


    ]

    let totalSum = 0;
    if (data.length > 0) {
        totalSum = data.reduce((grandTotal, row) => {
            const rowTotal = row.petty_cash_details.reduce((sum, detail) => sum + detail.total, 0);
            return grandTotal + rowTotal;
        }, 0);
    }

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
                                                        viewOnly={true}
                                                        size='sm'
                                                    />
                                                </div>
                                            </CCol>

                                            <CCol md={3}>
                                                <div className="form-group">
                                                    <label>Item Category</label>
                                                    <CFormInput
                                                        placeholder="Input"
                                                        value={category_name}
                                                        viewOnly={true}
                                                        size='sm'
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
                                                        onChange={(ev) => changeValues("price", ev.target.value)}
                                                        size='sm'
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
                                                        onChange={(ev) => changeValues("qty", ev.target.value)}
                                                        size='sm'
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
                                                        viewOnly={true}
                                                        size='sm'
                                                    />
                                                </div>
                                            </CCol>

                                            <CCol md={3}>
                                                <div className="form-group">
                                                    <label>Remarks</label>
                                                    <textarea
                                                        className='form-control form-control-sm'
                                                        rows={1}
                                                        value={remarks}
                                                        onWheel={() => document.activeElement.blur()}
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
                                    <DataTable
                                        data={row.petty_cash_details}
                                        columns={columns}
                                        isLoading={isLoading}
                                        // footer={() => (
                                        //     <tr>
                                        //         <td colSpan={columns.length - 1} style={{ textAlign: 'center', fontWeight: 'bold' }}>Grand Total:</td>
                                        //         <td>{wtFormatMoney(totalSum, 'Rs')}</td>
                                        //     </tr>
                                        // )}
                                    />
                                </>
                            ))}
                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow >
        </>
    );
}