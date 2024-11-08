import React, { useEffect, useState } from 'react';
import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react';
import DataTable from '../../widgets/DataTables/DataTable';
import RowCount from '../../widgets/DataTables/RowCount';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash, cilArrowThickRight, cilX, cilCheck, cilFile } from '@coreui/icons'
import Form from './Form'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from '../../helpers/commons/notifications'
import { PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_DROPDOWN_OPTIONS, PETTY_CASH_ADDITIONAL_PAYMENTS_STATUS_NAME, PETTY_CASH_ADDITIONAL_PAYMENTS_APPROVED, PETTY_CASH_ADDITIONAL_PAYMENTS_REJECTED, PETTY_CASH_ADDITIONAL_PAYMENTS_JUST_PLACED } from 'src/models/petty-cash-additional-payments'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtFormatMoney } from 'src/helpers/commons/utils'

import BaseListing from 'src/BaseListings';
import { useLocation, useNavigate } from 'react-router-dom'
import { generateVoucher } from 'src/models/vouchers';



export default function PettyCashAdditionalPayments(props) {
    // const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 });
    const Base = new BaseListing();
   
    const [isAdding, setIsAdding] = useState(false)
    const [editId, setEditId] = useState(0)
    const [viewId, setViewId] = useState(0)

    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState([]);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [displayFromCount, setDisplayFromCount] = useState(0);
    const [displayToCount, setDisplayToCount] = useState(0);

    const [accounts, setAccounts] = useState([])
    const [projects, setProjects] = useState([])
    const [employees, setEmployees] = useState([])
    const [branches, setBranches] = useState([])
    const [departments, setDepartments] = useState([])


    const [bank_accounts, setBankAccounts] = useState([])
    const [cash_accounts, setCashAccounts] = useState([])
    const [itemUnits, setItemUnits] = useState([])
    const [pettyItemCategories, setPettyItemCategories] = useState([])

    const [filterID, setFilterID] = useState('')
    const [filterBranchID, setFilterBranchID] = useState('')
    const [filterBranchName, setFilterBranchName] = useState('')
    const [filterProjectID, setFilterProjectID] = useState('')
    const [filterProjectName, setFilterProjectName] = useState('')
    const [filterAccountID, setFilterAccountID] = useState('')
    const [filterAccountName, setFilterAccountName] = useState('')
    const [filterEmployeeID, setFilterEmployeeID] = useState('')
    const [filterEmployeeName, setFilterEmployeeName] = useState('')
    const [filterBankAccountID, setFilterBankAccountID] = useState('')
    const [filterBankAccountName, setFilterBankAccountName] = useState('')
    const [filterCashAccountID, setFilterCashAccountID] = useState('')
    const [filterCashAccountName, setFilterCashAccountName] = useState('')
    const [filterAmount, setFilterAmount] = useState('')
    const [filterChequeDate, setFilterChequeDate] = useState('')
    const [filterChequeNumber, setFilterChequeNumber] = useState('')
    const [filterStatusID, setFilterStatusID] = useState('')
    const [filterStatusName, setFilterStatusName] = useState('')


    const navigate = useNavigate()


    const onClose = () => {
        setIsAdding(false)
        setEditId(0)
        setViewId(0)
        getData();
    };
    const onTableChange = (pagination, sorter) => {
        const current_page = pagination.current;
        const Size = pagination.pageSize;
        getData(current_page, Size, sorter);
    };

    const changeValues = (key, val) => {
        if (key === 'branch_id') {
            setFilterBranchID(val.value)
            setFilterBranchName(val.label)
        }

        if (key === 'project_id') {
            setFilterProjectID(val.value)
            setFilterProjectName(val.label)
        }
        if (key === 'account_id') {
            setFilterAccountID(val.value)
            setFilterAccountName(val.label)
        }
        if (key === 'bank_account_id') {
            setFilterBankAccountID(val.value)
            setFilterBankAccountName(val.label)
        }
        if (key === 'cash_account_id') {
            setFilterCashAccountID(val.value)
            setFilterCashAccountName(val.label)
        }
        if (key === 'employee_id') {
            setFilterEmployeeID(val.value)
            setFilterEmployeeName(val.label)
        }


        if (key === 'status') {
            setFilterStatusID(val.value)
            setFilterStatusName(val.label)
        }
    }


    const AddNew = () => {
        setIsAdding(true)
    }
    const EditRecord = (row_id) => {
        setIsAdding(false);
        setEditId(row_id)
    }

    const ViewRecord = (row_id) => {
        setIsAdding(false);
        setEditId(0)
        setViewId(row_id)

    }
    const getData = (page = '', size = '', sorter = {}) => {
        setIsLoading(true);
        wtApiCall(
            'petty_cash_additional_payments',
            {
                _page_index: page ? page : currentPage,
                _page_size: size ? size : pageSize,
                _sort_order: sorter ? sorter : [],
                id: filterID,
                branch_id: filterBranchID,
                // project_id: filterProjectID,
                project_name: filterProjectName,
                account_name: filterAccountName,
                employee_id: filterEmployeeID,
                bank_account_id: filterBankAccountID,
                cash_account_id: filterCashAccountID,
                amount: filterAmount,
                cheque_date: filterChequeDate,
                cheque_number: filterChequeNumber,
                status: filterStatusID,
                petty_cash_id: props.id
            },
            'get',
            (response) => {
                setData(response.data.data);
                // setData(response.data.data);
                setTotalRecords(response.data.total)
                setDisplayFromCount(response.data.from)
                setDisplayToCount(response.data.to)
                setIsLoading(false);
            },
            (error) => {
                lzNotifyErrorMessageFromResult(error);
            }
        );
    };



    const handleStatus = (status, id) => {
        if (confirm('Are you sure? This action is irreversible.')) {
            wtApiCall(
                'petty_cash_additional_payments/status/' + id,
                {
                    _action: 'status',
                    status: status,
                },
                'post',
                (response) => {
                    lzNotifySuccessMessage(response.data)
                    onClose()
                },
                (error) => {
                    lzNotifyErrorMessageFromResult(error)
                },
            )
        }
    }
    const columns = [
        {
            key: 'id',
            title: () => {
                return (
                    <div>
                        ID
                        {filterID && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterID}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            dataIndex: 'id',
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('id', filterID, setFilterID, getData),

        },

        {
            key: 'item_branch',
            title: () => {
                return (
                    <div>
                        Branch
                        {filterBranchName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterBranchName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.branch.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'branch_id',
                branches,
                changeValues,
                'Select Company Branch',
                getData,
            ),

        },
        {
            key: 'project_name',
            title: () => {
                return (
                    <div>
                        Project
                        {filterProjectName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterProjectName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.project.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('project', filterProjectName, setFilterProjectName, getData),

        },
        {
            key: 'account',
            title: () => {
                return (
                    <div>
                        Account
                        {filterAccountName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterAccountName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.account.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('account', filterAccountName, setFilterAccountName, getData),

        },
        {
            key: 'employee_name',
            title: () => {
                return (
                    <div>
                        Employee
                        {filterEmployeeName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterEmployeeName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.employee.cheque_name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'employee_id',
                employees,
                changeValues,
                'Select Employee',
                getData,
            ),

        },
        {
            key: 'bank_account',
            title: () => {
                return (
                    <div>
                        Bank Account
                        {filterBankAccountName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterBankAccountName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.bank_account ? record.bank_account.name : '';
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'bank_account_id',
                bank_accounts,
                changeValues,
                'Select Bank Account',
                getData,
            ),

        },
        {
            key: 'cash_account',
            title: () => {
                return (
                    <div>
                        Cash Account
                        {filterCashAccountName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterCashAccountName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.cash_account ? record.cash_account.name : '';
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'cash_account_id',
                cash_accounts,
                changeValues,
                'Select Cash Account',
                getData,
            ),

        },
        {
            key: 'cheque_date',
            title: () => {
                return (
                    <div>
                        Cheque Date
                        {filterChequeDate && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterChequeDate}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.cheque_date && record.cheque_date ? record.cheque_date : null;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('cheque_date', filterChequeDate, setFilterChequeDate, getData),
        },
        {
            key: 'cheque_number',
            title: () => {
                return (
                    <div>
                        Cheque Number
                        {filterChequeNumber && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterChequeNumber}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.cheque_number && record.cheque_number ? record.cheque_number : null;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('cheque_date', filterChequeNumber, setFilterChequeNumber, getData),

        },


        {
            key: 'amount',
            title: () => {
                return (
                    <div>
                        Amount
                        {filterAmount && (
                            <>
                                <br />
                                <span style={{ color: 'blue' }}>
                                    Filtering: <span style={{ color: 'green' }}>"{filterAmount}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            // render: (record) => {
            //     wtFormatMoney(record.amount);
            // },
            render: (record) => wtFormatMoney(record.amount, 'Rs'),
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('amount', filterAmount, setFilterAmount, getData),

        },

        {
            key: 'status',
            title: () => {
                return (
                    <div>
                        Status
                        {filterStatusName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterStatusName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => PETTY_CASH_ADDITIONAL_PAYMENTS_STATUS_NAME[record.status],
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'status',
                PETTY_CASH_ADDITIONAL_PAYMENTS_METHOD_DROPDOWN_OPTIONS,
                changeValues,
                'Select Status',
                getData,
            ),
        },
        // {
        //     key: 'name',
        //     title: 'Employee',
        //     // dataIndex: 'name',
        //     render: (record) => {
        //         return record.item_unit.name;
        //     },
        //     sorter: true,
        //     sortDirection: ['ascend', 'descend']
        // },
        {
            key: 'action',
            title: 'Action',
            render: (record) => {
                return (
                    <>
                        {Base.hasRights('View Petty Cash Additional Payment') && (
                            <CButton
                                className="text-white btn-sm"
                                color="success"
                                shape="rounded-pill"
                                onClick={() => ViewRecord(record.id)}

                            >
                                <CIcon icon={cilList} />
                            </CButton>
                        )}
                        {Base.hasRights('Edit Petty Cash Additional Payment') && (
                            <CButton
                                className="text-white btn-sm"
                                color="primary"
                                shape="rounded-pill"
                                onClick={() => EditRecord(record.id)}
                            >
                                <CIcon icon={cilPencil} />
                            </CButton>
                        )}
                        {Base.hasRights('Delete Petty Cash Additional Payment') && (
                            <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => Base.deleteData('petty_cash_additional_payments', record.id, getData)}
                            >
                                <CIcon icon={cilTrash} />
                            </CButton>
                        )}

                        {Base.hasRights('Approve Petty Cash Additional Payment') && record.status == PETTY_CASH_ADDITIONAL_PAYMENTS_JUST_PLACED && (
                            <CButton
                                color="success"
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                title='Approve Petty Cash'
                                onClick={() => handleStatus(PETTY_CASH_ADDITIONAL_PAYMENTS_APPROVED, record.id)}
                            >
                                <CIcon icon={cilCheck} />
                            </CButton>
                        )}

                        {Base.hasRights('Cancel Petty Cash Additional Payment') && record.status == PETTY_CASH_ADDITIONAL_PAYMENTS_APPROVED && (

                            <CButton
                                color="danger"
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                onClick={() => handleStatus(PETTY_CASH_ADDITIONAL_PAYMENTS_REJECTED, record.id)}
                                title='Cancel Petty Cash'
                            >
                                <CIcon icon={cilX} />
                            </CButton>
                        )}

                        {Base.hasRights('Print Vouchers') && (
                            <>
                                {record.voucher_id !== null && (
                                    <CButton
                                        className="text-white btn-sm"
                                        shape="rounded-pill"
                                        color="primary"
                                        onClick={() => generateVoucher(record.voucher_id)}
                                    >
                                        <CIcon icon={cilFile} />
                                    </CButton>
                                )}
                                {record.cancelled_voucher_id !== null && (
                                    <CButton
                                        className="text-white btn-sm"
                                        shape="rounded-pill"
                                        color="danger"
                                        onClick={() => generateVoucher(record.cancelled_voucher_id)}
                                    >
                                        <CIcon icon={cilFile} />
                                    </CButton>
                                )}
                            </>
                        )}


                    </>
                )
            },
        },
    ]

    useEffect(() => {
        Base.dropdownData('accounts,item_units,petty_item_categories,projects,employees,bank_accounts,cash_accounts,branches,departments', {}, [setAccounts, setItemUnits, setPettyItemCategories, setProjects, setEmployees, setBankAccounts, setCashAccounts, setBranches, setDepartments], 1,)
        // Base.loadActionFromHash((value) => setParams(value));
        getData();
    }, []);


    // const { isAdding, editId, viewId } = params;


    return (
        <>
            {isAdding && (
                <Form
                    onClose={() => onClose()}
                    editId={editId}
                    viewOnly={viewId}
                    pettycashId={props.id}
                    branches={branches}
                    projects={projects}
                    reloadProjects={() => Base.dropdownData('projects', {}, [setProjects], 1)}
                    departments={departments}
                    accounts={accounts}
                    reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
                    item_units={itemUnits}
                    reloadItemUnits={() => Base.dropdownData('item_units', {}, [setItemUnits], 1)}
                    pettyItemCategories={pettyItemCategories}
                    reloadPettyItemCategories={() => Base.dropdownData('petty_item_categories', {}, [setItemUnits], 1)}

                />
            )}

            {editId > 0 && (
                <Form
                    onClose={() => onClose()}
                    editId={editId}
                    viewOnly={viewId}
                    branches={branches}
                    projects={projects}
                    pettycashId={props.id}


                    departments={departments}
                    accounts={accounts}
                    reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
                    item_units={itemUnits}
                    reloadItemUnits={() => Base.dropdownData('item_units', {}, [setItemUnits], 1)}
                    pettyItemCategories={pettyItemCategories}
                    reloadPettyItemCategories={() => Base.dropdownData('petty_item_categories', {}, [setItemUnits], 1)}
                />
            )}

            {viewId > 0 && (
                <Form
                    onClose={() => onClose()}
                    editId={viewId}
                    viewOnly={viewId}
                    branches={branches}
                    projects={projects}
                    pettycashId={props.id}

                    departments={departments}
                    accounts={accounts}
                    reloadAccounts={() => Base.dropdownData('accounts', {}, [setAccounts], 1)}
                    item_units={itemUnits}
                    reloadItemUnits={() => Base.dropdownData('item_units', {}, [setItemUnits], 1)}
                    pettyItemCategories={pettyItemCategories}
                    reloadPettyItemCategories={() => Base.dropdownData('petty_item_categories', {}, [setItemUnits], 1)}
                />
            )}

            {!isAdding && editId === 0 && viewId === 0 && (
                <CRow>
                    <CCol md="12">

                        <CRow>
                            <CCol md={12}>
                                {Base.hasRights('Add Petty Cash Additional Payment') && (
                                    <CButton
                                        color="success"
                                        className="text-white btn-sm"
                                        style={{ float: 'right' }}
                                        onClick={() => AddNew()}
                                    >
                                        Add New
                                    </CButton>
                                )}
                            </CCol>
                        </CRow>
                        <br />
                        <DataTable
                            data={data}
                            columns={columns}
                            pageSize={pageSize}
                            totalRecords={totalRecords}
                            onTableChange={onTableChange}
                            isLoading={isLoading}
                            currentPage={currentPage}
                        />
                        <RowCount displayFromCount={displayFromCount} displayToCount={displayToCount} totalRecords={totalRecords} />

                    </CCol>
                </CRow>
            )}
        </>
    );

}