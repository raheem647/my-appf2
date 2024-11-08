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
    CNav,
    CNavItem,
    CNavLink,

} from '@coreui/react';
import DataTable from '../../widgets/DataTables/DataTable';
import { wtFormatMoney } from 'src/helpers/commons/utils'
import { cilTrash, cilList, cilPencil, cisEye } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import Loading from '../../helpers/commons/loader';
import ErrorMessage from 'src/widgets/ErrorComponent/ErrorMessage';
import WidgetItemSelector from 'src/widgets/Selectors/WidgetItemSelector';
import WidgetPettyCategorySelector from 'src/widgets/Selectors/WidgetPettyCategorySelector';
import WidgetDatePicker from 'src/widgets/DatePickers/WidgetDatePicker';
import {
    lzNotifyErrorMessageFromResult,
    lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import BaseListing from 'src/BaseListings';
import PettyCashAdditionalPayments from '../PettyCashAdditionalPayments/PettyCashAdditionalPayments.js'
import PettyCashReturns from '../PettyCashReturns/PettyCashReturns.js'
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import { useNavigate } from 'react-router-dom';
import WidgetProjectSelector from 'src/widgets/Selectors/WidgetProjectSelector';
import { PETTY_CASH_Detail_STATUS_NAME, PETTY_CASH_DETAIL_APPROVED, PettyItemCashesDetailModel } from 'src/models/petty-item-cashes-detail'
import PettyCashDetailAttachment from './PettyCashDetailAttachment'
import UploaderModal from './UploaderModal'
import { render } from '@testing-library/react';
import { quantityInputRegex, quantityRegex } from 'src/helpers/commons/regular_expressions/specific_format';
import { useLocation } from 'react-router-dom';
const CURRENT_TAB_DETAILS = 1
const CURRENT_TAB_ATTACHMENTS = 2
const CURRENT_TAB_PETTY_CASH_ADDITIONAL_PAYMENTS = 3
const CURRENT_TAB_PETTY_CASH_RETURNS = 4



export default function PettyCashesDetail() {
    // const { id } = useParams();
    // const [params, setParams] = useState({ id });
    const location = useLocation();
    const { id } = location.state || {}; 
    const [PettyId, setPettyId] = useState(id);
    const Base = new BaseListing();
    const [errors, setErrors] = useState({});
    const [pettyItems, setPettyItems] = useState([]);
    const [petty_categories, setPettyCategories] = useState([]);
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
    const [isVisible, setIsVisible] = useState(false);
    const [bookExpenseModel, setBookExpenseModel] = useState(false);
    const [attachmentsModel, setAttachmentsModel] = useState(false);
    const [isEdit, setIsEdit] = useState(false);
    const [currentTab, setCurrentTab] = useState(CURRENT_TAB_DETAILS)
    const [attachmentData, setAttachmentData] = useState([])
    const [ppp, setppp] = useState(0);
    const [viewOnly, setViewOnly] = useState(false);

    const onTableChange = (pagination, sorter) => {
        const current_page = pagination.current;
        const Size = pagination.pageSize;
        getData(current_page, Size, sorter);
    };

    // const getShow = (request_id) => {
    //     if (request_id != 0) {
    //         wtApiCall(
    //             'petty_cash_detail/' + request_id,
    //             {},
    //             'get',
    //             (response) => {
    //                 const record = response.data;
    //                 const newModel = {
    //                     petty_detail_id: record.id,
    //                     date: record.date,
    //                     price: record.price,
    //                     qty: record.qty,
    //                     total: record.total,
    //                     remarks: record.remarks,
    //                     unit_name: record.unit_name,
    //                     petty_item_category_id: record.petty_item_category_id,
    //                     petty_item_category: {
    //                         name: record.petty_item_category.name,
    //                     },
    //                     petty_item_id: record.item_id,
    //                     item: {
    //                         name: record.item.name,
    //                     },
    //                     petty_item_category_id: record.petty_item_category_id,
    //                     petty_item_category: {
    //                         name: record.petty_item_category.name,
    //                     },

    //                     project_id: record.project_id,
    //                     project: {
    //                         name: record.project.name,
    //                     },

    //                 };
    //                 setModel(newModel);
    //                 setIsLoading(false);
    //                 setIsEdit(true)
    //                 setHideshow(true)
    //                 // setViewOnly(false)
    //             },
    //             (error) => {
    //                 lzNotifyErrorMessageFromResult(error.message);
    //                 setIsLoading(false);
    //             }
    //         );
    //     }
    // }

    const getView = (request_id) => {
        if (request_id != 0) {
            wtApiCall(
                'petty_cash_detail/' + request_id,
                {},
                'get',
                (response) => {
                    const record = response.data;
                    const newModel = {
                        petty_detail_id: record.id,
                        date: record.date,
                        price: record.price,
                        qty: record.qty,
                        total: record.total,
                        remarks: record.remarks,
                        item_unit_id: record.item_unit_id,
                        item_unit_name: record.item_unit.name,
                        // item_unit: {
                        //     name: record.item_unit.name,
                        // },
                        petty_item_id: record.petty_item_id,
                        item: {
                            name: record.petty_item.name,
                        },
                        petty_item_category_id: record.petty_item_category_id,
                        petty_item_category: {
                            name: record.petty_item_category.name,
                        },

                        project_id: record.project_id,
                        project: {
                            name: record.project.name,
                        },

                    };
                    setModel(newModel);
                    setIsLoading(false);
                    setViewOnly(true)
                    setHideshow(true)

                    // setIsEdit(false)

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
                petty_cash_id: PettyId,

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
        record.petty_cash_id = PettyId
        if (key === 'date') {
            record.date = val;
        }
        else if (key === 'petty_item_id') {
            // alert(val.label)
            record.petty_item_id = val.value;
            record.petty_item.name = val.label;

            // record.unit_name = val.unit_name;
            record.item_unit_id = val.item_unit_id
            record.item_unit_name = val.item_unit_name
            // record.petty_item_category_id = val.petty_item_category_id;
            // alert(record.petty_item_category_id)
        }
        else if (key === 'petty_category_id') {
            record.petty_item_category_id = val.value;
            record.petty_item_category.name = val.label;
            record.petty_item_id = 0;
            record.petty_item.name = '';
            record.item_unit_id = 0;
            record.item_unit_name = null;
            setPettyItems([])
            getItemsForCategory(record.petty_item_category_id)


        }
        else if (key === 'price') {
            if (quantityInputRegex.test(val)) {
                record.price = val;
            }
            if (record.qty) {
                record.total = record.qty * record.price;
            }
        }


        else if (key === 'qty') {
            if (quantityRegex.test(val)) {
                record.qty = val;
            }

            if (record.price) {
                record.total = record.qty * record.price;
            }
        }
        else if (key === 'project_id') {
            record.project_id = val;

            if (val === null) {
                record.project.name = '';
            }
        }
        else if (key === 'remarks') {
            record.remarks = val;
        }
        setModel(record);
    };

    const getItemsForCategory = (id) => {
        if (id != 0) {
            Base.dropdownData('petty_categories_has_item', { petty_item_category_id: id }, [setPettyItems], 1)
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
        setIsDisabled(true)

        wtApiCall(
            'petty_cash_detail' + (model.petty_detail_id > 0 ? '/' + model.petty_detail_id : ''),
            model,
            model.petty_detail_id > 0 ? 'put' : 'post',
            (response) => {
                setIsDisabled(false)
                setIsEdit(false)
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
        if (confirm('Are you sure? This action is irreversible.')) {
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
                    setSelectedRows([]);
                    setSelectAll(false)
                },
                (error) => {
                    setIsDisabled(false)
                    lzNotifyErrorMessageFromResult(error.message)
                },
            )
        }
    }

    const handleBookExpense = () => {
        if (selectedRows.length === 0) {
            return
        }
        if (confirm('Are you sure? This action is irreversible.')) {
            wtApiCall(
                'petty_cash_detail_book_expense/',
                {
                    data: selectedRows,
                    petty_cash_id: PettyId
                },
                'post',
                (response) => {
                    lzNotifySuccessMessage(response.data)
                    // onClose()
                    // setIsLoading(true);
                    getData()
                    setSelectAll(false)

                },
                (error) => {
                    lzNotifyErrorMessageFromResult(error.message)
                    if (error.hasOwnProperty('errors')) {
                        setErrors(error.errors)
                    }
                },
            )
        }
    }

    const handleBookExpenseModel = (id) => {
        if (selectedRows.length === 0) {
            return
        }
        // alert(id);
        setIsVisible(true)
        setBookExpenseModel(true)
    }

    const handleAttachments = () => {
        setIsVisible(true)
        setAttachmentsModel(true)
    }

    const closeModal = () => {
        setIsVisible(false)
        setModel('')
        setBookExpenseModel(false)
        setAttachmentsModel(false)
    }




    const columns = [
        {
            key: 'select',
            title: 'Select',
            render: (record) => (
                record.is_expense_book !== PETTY_CASH_DETAIL_APPROVED && (
                    <td className='text-center p-2'>
                        <input
                            type="checkbox"
                            value={record.id}
                            checked={selectedRows.includes(record.id)}
                            onChange={() => handleSelectRow(record.id)}
                            style={{ cursor: 'pointer' }}
                        />
                    </td>
                )
            ),
        },

        {
            key: 'date',
            title: 'Date',
            dataIndex: 'date',
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        // {
        //     key: 'petty_cash_id',
        //     title: 'Petty Cash Id',
        //     dataIndex: 'petty_cash_id',
        //     sorter: true,
        //     sortDirection: ['ascend', 'descend']
        // },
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
        // {
        //     key: 'unit_name',
        //     title: 'Unit Name',
        //     dataIndex: 'unit_name',
        //     sorter: true,
        //     sortDirection: ['ascend', 'descend']
        // },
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
            key: 'status',
            title: 'Status',
            render: (record) => PETTY_CASH_Detail_STATUS_NAME[record.status],
            sorter: true,
            sortDirections: ['ascend', 'descend'],
        },
        {
            key: 'action',
            title: 'Action',
            render: (record) => {
                return (
                    <>
                        {/* <CButton
                            className="text-white btn-sm"
                            color="success"
                            shape="rounded-pill"
                            onClick={() => getView(record.id)}
                        >
                            <CIcon icon={cilList} />
                        </CButton> */}
                        {/* <CButton
                            className="text-white btn-sm"
                            color="primary"
                            shape="rounded-pill"
                            onClick={() => getShow(record.id)}
                        >
                            <CIcon icon={cilPencil} />
                        </CButton> */}
                        <CButton
                            className="text-white btn-sm"
                            shape="rounded-pill"
                            color="danger"
                            onClick={() => Base.deleteData('petty_cash_detail', record.id, getData)}
                        >
                            <CIcon icon={cilTrash} />
                        </CButton>
                    </>
                )
            },
        },


    ]

    const attachmentsColumns = [
        {
            key: 'id',
            title: 'ID',
            dataIndex: 'id',
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'name',
            title: 'Name',
            dataIndex: 'name',
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'file_path',
            title: 'Preview',
            render: (record) => {
                return (
                    <a href={record.file_preview_path}>
                        {record.file_preview_path}
                    </a>
                );
            },
            sorter: false,
            sortDirection: ['ascend', 'descend']
        }


    ]
    // const handleClick = () => {
    //     if (isEdit) {
    //         edit()
    //     } else {
    //         // Edit logic here
    //         save()
    //     }
    //     setIsEdit(!isEdit); // Toggle edit state
    // };

    useEffect(() => {
        Base.dropdownData('projects,petty_categories', {}, [setProjects, setPettyCategories], 1);
        getData();
    }, [])

    if (isLoading) {
        return Loading
    }

    const { petty_detail_id, petty_item_category_id, petty_item_category, petty_item_id, petty_item, date, item_unit_name, item_unit_id, price, qty, total, project_id, project, remarks } = model;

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
                                                        viewOnly={viewOnly}
                                                        className={errors.date ? 'is-invalid' : ''}
                                                    />
                                                    {errors.date && <ErrorMessage messages={errors.date} />}
                                                </div>
                                            </CCol>

                                            {/* <CCol md={3}>
                                                <div className="form-group">
                                                    <label>Account</label>
                                                    <WidgetAccountsSelectorVirtualized
                                                        onChange={(values) => changeValues("account_id", values)}
                                                        data={accounts}
                                                        value={account_id}
                                                        displayValue={account ? account.name : ''}
                                                        reloadDropdownData={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
                                                        showFormInputView={true}
                                                        viewOnly={viewOnly}
                                                        className={errors.account_id ? 'is-invalid' : ''}
                                                    />
                                                    {errors.account_id && <ErrorMessage messages={errors.account_id} />}
                                                </div>
                                            </CCol> */}

                                            <CCol md={3}>
                                                <div className="form-group">
                                                    <label>Project</label>
                                                    <WidgetProjectSelector
                                                        onChange={(value) => changeValues('project_id', value)}
                                                        data={projects}
                                                        displayValue={project ? project.name : ''}
                                                        reloadDropdownData={() => Base.dropdownData('projects', {}, [setProjects], 1)}
                                                        value={project_id}
                                                        viewOnly={viewOnly}
                                                        className={errors.project_id ? 'is-invalid' : ''}
                                                    />
                                                    {errors.project_id && <ErrorMessage messages={errors.project_id} />}
                                                </div>
                                            </CCol>

                                            <CCol md={3}>
                                                <div className="form-group">
                                                    <label>Category</label>
                                                    <WidgetPettyCategorySelector
                                                        onChange={(value) => changeValues('petty_category_id', value)}
                                                        petty_categories={petty_categories}
                                                        displayValue={petty_item_category ? petty_item_category.name : ''}
                                                        reloadDropdownData={() => Base.dropdownData('petty_categories', {}, [setPettyCategories], 1)}
                                                        value={petty_item_category_id}
                                                        viewOnly={viewOnly}
                                                        className={errors.petty_item_category_id ? 'is-invalid' : ''}
                                                    />
                                                    {errors.petty_item_category_id && <ErrorMessage messages={errors.petty_item_category_id} />}
                                                </div>
                                            </CCol>

                                            <CCol md={3}>
                                                <div className="form-group">
                                                    <label>Petty Items</label>
                                                    <WidgetItemSelector
                                                        items={pettyItems}
                                                        onChange={(values) => changeValues("petty_item_id", values)}
                                                        displayValue={petty_item ? petty_item.name : ''}
                                                        // reloadDropdownData={() =>
                                                        //     Base.dropdownData(
                                                        //         'petty_categories_has_item',
                                                        //         { petty_item_category_id: petty_item_category_id },
                                                        //         [setPettyItems],
                                                        //         1,
                                                        //     )
                                                        // }
                                                        placeHolder={"Select Item"}
                                                        value={petty_item_id}
                                                        size={'sm'}
                                                        viewOnly={viewOnly}
                                                        className={errors.petty_item_id ? 'is-invalid' : ''}
                                                    />
                                                    {errors.petty_item_id && <ErrorMessage messages={errors.petty_item_id} />}
                                                </div>
                                            </CCol>

                                            <CCol md={3}>
                                                <div className="form-group">
                                                    <label>Item Unit</label>
                                                    <CFormInput
                                                        placeholder="Input"
                                                        value={item_unit_name}
                                                        viewOnly={true}
                                                        size='sm'
                                                        className={errors.item_unit_id ? 'is-invalid' : ''}
                                                        disabled={true}
                                                    />
                                                    {errors.item_unit_id && <ErrorMessage messages={errors.item_unit_id} />}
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
                                                        viewOnly={viewOnly}
                                                        className={errors.qty ? 'is-invalid' : ''}
                                                    />
                                                    {errors.qty && <ErrorMessage messages={errors.qty} />}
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
                                                        viewOnly={viewOnly}
                                                        className={errors.price ? 'is-invalid' : ''}
                                                    />
                                                    {errors.price && <ErrorMessage messages={errors.price} />}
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
                                                        className={errors.total ? 'is-invalid' : ''}
                                                        disabled={true}
                                                    />
                                                    {errors.total && <ErrorMessage messages={errors.total} />}
                                                </div>
                                            </CCol>

                                            <CCol md={3}>
                                                <div className="form-group">
                                                    <label>Remarks</label>
                                                    <textarea
                                                        rows={1}
                                                        value={remarks}
                                                        onWheel={() => document.activeElement.blur()}
                                                        onChange={(ev) => changeValues("remarks", ev.target.value)}
                                                        viewOnly={viewOnly}
                                                        className={`form-control form-control-sm ${errors.remarks ? 'is-invalid' : ''}`}
                                                    />
                                                    {errors.remarks && <ErrorMessage messages={errors.remarks} />}
                                                </div>
                                            </CCol>
                                        </CRow>

                                        <br></br>
                                        {viewOnly == false &&
                                            <CButton
                                                color="primary"
                                                disabled={isDisabled}
                                                style={{ float: 'right' }}
                                                onClick={() => save()}
                                            >
                                                {isEdit ? 'Update' : 'Save'}
                                            </CButton>
                                        }
                                        {/* <CButton
                                            color="primary"
                                            disabled={isDisabled}
                                            style={{ float: 'right' }}
                                            onClick={save}
                                        >
                                            Save
                                        </CButton> */}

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
            <br />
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
                                color="primary"
                                disabled={selectedRows.length === 0}
                                style={{ float: 'right' }}
                                onClick={() => handleBookExpense(selectedRows)}
                                className="btn-sm text-white"
                            >
                                Book Expense
                            </CButton>

                            <CButton
                                color="info"
                                disabled={selectedRows.length === 0}
                                style={{ float: 'right', marginRight: '10px' }}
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

                            <br></br>
                            <CNav variant="tabs">
                                <CNavItem>
                                    <CNavLink href="#" onClick={() => setCurrentTab(CURRENT_TAB_DETAILS)} active={currentTab === CURRENT_TAB_DETAILS}>
                                        Details
                                    </CNavLink>
                                </CNavItem>
                                <CNavItem>
                                    <CNavLink href="#" onClick={() => setCurrentTab(CURRENT_TAB_ATTACHMENTS)} active={currentTab === CURRENT_TAB_ATTACHMENTS}>Attachements</CNavLink>
                                </CNavItem>
                                {Base.hasRights('List Petty Cash Additional Payment') && (
                                <CNavItem>
                                    <CNavLink href="#" onClick={() => setCurrentTab(CURRENT_TAB_PETTY_CASH_ADDITIONAL_PAYMENTS)} active={currentTab === CURRENT_TAB_PETTY_CASH_ADDITIONAL_PAYMENTS}>
                                        Additional Payments
                                    </CNavLink>
                                </CNavItem>
                                )}
                                {Base.hasRights('List Petty Cash Return') && (

                                    <CNavItem>
                                        <CNavLink href="#" onClick={() => setCurrentTab(CURRENT_TAB_PETTY_CASH_RETURNS)} active={currentTab === CURRENT_TAB_PETTY_CASH_RETURNS}>
                                            Petty Cash Returns
                                        </CNavLink>
                                    </CNavItem>
                                )}
                            </CNav>
                            <br></br>

                            {currentTab === CURRENT_TAB_ATTACHMENTS && (
                                <PettyCashDetailAttachment
                                    id={PettyId}
                                    attachmentsColumns={attachmentsColumns}
                                    onClose={() => closeModal()}
                                    selectedRows={selectedRows}
                                    isLoading={isLoading}
                                    handleAttachments={() => handleAttachments()}
                                    attachmentsModel={attachmentsModel}
                                />
                            )}

                            {currentTab === CURRENT_TAB_PETTY_CASH_ADDITIONAL_PAYMENTS && (
                                <PettyCashAdditionalPayments
                                    id={PettyId}
                                />
                            )}

                            {currentTab === CURRENT_TAB_PETTY_CASH_RETURNS && (
                                <PettyCashReturns
                                    id={PettyId}
                                />
                            )}

                            {/* {currentTab === CURRENT_TAB_ATTACHMENTS && (
                                <>
                                    <CButton
                                        color="success"
                                        style={{ float: 'right', marginBottom: '20px' }}
                                        onClick={() => handleAttachments()}
                                        className="btn-sm text-white"
                                    >
                                        Add Attachements
                                    </CButton>

                                    <DataTable
                                        data={attachmentData}
                                        columns={attachmentsColumns}
                                        isLoading={isLoading}
                                        pagination={false}
                                    />
                                </>

                            )} */}
                            {currentTab === CURRENT_TAB_DETAILS && data.length > 0 && (
                                <>
                                    <h5>
                                        <input
                                            type="checkbox"
                                            checked={selectAll}
                                            onChange={handleSelectAll}
                                            style={{ marginRight: '10px' }} // Optional: adds space between checkbox and text
                                        />
                                        Select All
                                    </h5>
                                    <div style={{ display: 'flex', justifyContent: 'flex-end', alignItems: 'center', width: '100%' }}>
                                        <h4 style={{ margin: '0 10px 0 0' }}>Grand Total: </h4>
                                        <div className='p-2 text-info' style={{ textAlign: 'right', fontSize: '1.5rem' }}>
                                            {wtFormatMoney(data.reduce((grandSum, row) => {
                                                return grandSum + row.petty_cash_details.reduce((sum, col) => sum + col.total, 0);
                                            }, 0), 'Rs')}
                                        </div>
                                    </div>

                                    {data.map((row) => (
                                        <div key={row.id}>
                                            <h4 className="text-center fw-bold text-dark pt-4 pb-3 mb-0">{row.name}</h4>
                                            <DataTable
                                                data={row.petty_cash_details}
                                                columns={columns}
                                                isLoading={isLoading}
                                                pagination={false}
                                            />
                                        </div>
                                    ))}
                                </>
                            )}

                        </CCardBody>
                    </CCard>
                </CCol>
            </CRow >
        </>
    );
}