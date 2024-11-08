import React, { useEffect, useState } from 'react';
import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react';
import DataTable from '../../widgets/DataTables/DataTable';
import RowCount from '../../widgets/DataTables/RowCount';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash, cilArrowThickRight, cilX, cilCheck, cilFile } from '@coreui/icons'
import Form from './Form'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from '../../helpers/commons/notifications'
import { PETTY_CASH_STATUS_NAME_DROPDOWN_OPTIONS, PETTY_CASH_STATUS_NAME, PETTY_CASH_APPROVED, PETTY_CASH_REJECTED, PETTY_CASH_JUST_PLACED } from 'src/models/petty-cash'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import { wtFormatMoney, wtFormatMoneyRoundData } from 'src/helpers/commons/utils'

import BaseListing from 'src/BaseListings';
import { useNavigate } from 'react-router-dom'
import { generateVoucher } from 'src/models/vouchers';
import { useLocation } from 'react-router-dom'



export default function PettyItemCategory() {
    const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 });
    const Base = new BaseListing('petty_cash', params);
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState([]);
    const { state } = useLocation()

    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [displayFromCount, setDisplayFromCount] = useState(0);
    const [displayToCount, setDisplayToCount] = useState(0);

    const [accounts, setAccounts] = useState([])
    const [projects, setProjects] = useState([])
    const [employees, setEmployees] = useState([])
    const [branches, setBranches] = useState([])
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
    const [filterStatusID, setFilterStatusID] = useState(state ? state.status : '')
    const [filterStatusName, setFilterStatusName] = useState(state ? PETTY_CASH_STATUS_NAME[state.status] : '')


    const navigate = useNavigate()


    const handleNavigate = (id) => {
        navigate(`/petty_request#view:${id}`);  // This will navigate to the petty request details page
    };

    const onClose = () => {
        Base.setHashAction({}, (value) => setParams(value));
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

    const getData = (page = '', size = '', sorter = {}) => {
        setIsLoading(true);
        wtApiCall(
            'petty_cash',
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
                'petty_cash/status/' + id,
                {
                    _action: 'status',
                    status: status,
                },
                'put',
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
                        PR ID#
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
            dataIndex: 'petty_request_id',
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('id', filterID, setFilterID, getData),
            render: (text, record) => (
                <span
                    style={{ color: 'blue', cursor: 'pointer', }}
                    onClick={() => handleNavigate(record.petty_request_id)}
                >
                    {text}
                </span>
            ),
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
        // {
        //     key: 'bank_account',
        //     title: () => {
        //         return (
        //             <div>
        //                 Bank Account
        //                 {filterBankAccountName && (
        //                     <>
        //                         <br></br>
        //                         <span style={{ color: 'blue' }}>
        //                             Filtering:<span style={{ color: 'green' }}>"{filterBankAccountName}"</span>
        //                         </span>
        //                     </>
        //                 )}
        //             </div>
        //         )
        //     },
        //     render: (record) => {
        //         return record.bank_account ? record.bank_account.name : '';
        //     },
        //     sorter: true,
        //     sortDirection: ['ascend', 'descend'],
        //     ...getDropdownSearchProps(
        //         'bank_account_id',
        //         bank_accounts,
        //         changeValues,
        //         'Select Bank Account',
        //         getData,
        //     ),

        // },
        // {
        //     key: 'cash_account',
        //     title: () => {
        //         return (
        //             <div>
        //                 Cash Account
        //                 {filterCashAccountName && (
        //                     <>
        //                         <br></br>
        //                         <span style={{ color: 'blue' }}>
        //                             Filtering:<span style={{ color: 'green' }}>"{filterCashAccountName}"</span>
        //                         </span>
        //                     </>
        //                 )}
        //             </div>
        //         )
        //     },
        //     render: (record) => {
        //         return record.cash_account ? record.cash_account.name : '';
        //     },
        //     sorter: true,
        //     sortDirection: ['ascend', 'descend'],
        //     ...getDropdownSearchProps(
        //         'cash_account_id',
        //         cash_accounts,
        //         changeValues,
        //         'Select Cash Account',
        //         getData,
        //     ),

        // },
        // {
        //     key: 'cheque_date',
        //     title: () => {
        //         return (
        //             <div>
        //                 Cheque Date
        //                 {filterChequeDate && (
        //                     <>
        //                         <br></br>
        //                         <span style={{ color: 'blue' }}>
        //                             Filtering:<span style={{ color: 'green' }}>"{filterChequeDate}"</span>
        //                         </span>
        //                     </>
        //                 )}
        //             </div>
        //         )
        //     },
        //     render: (record) => {
        //         return record.cheque_date && record.cheque_date ? record.cheque_date : null;
        //     },
        //     sorter: true,
        //     sortDirection: ['ascend', 'descend'],
        //     ...getColumnSearchProps('cheque_date', filterChequeDate, setFilterChequeDate, getData),
        // },
        // {
        //     key: 'cheque_number',
        //     title: () => {
        //         return (
        //             <div>
        //                 Cheque Number
        //                 {filterChequeNumber && (
        //                     <>
        //                         <br></br>
        //                         <span style={{ color: 'blue' }}>
        //                             Filtering:<span style={{ color: 'green' }}>"{filterChequeNumber}"</span>
        //                         </span>
        //                     </>
        //                 )}
        //             </div>
        //         )
        //     },
        //     render: (record) => {
        //         return record.cheque_number && record.cheque_number ? record.cheque_number : null;
        //     },
        //     sorter: true,
        //     sortDirection: ['ascend', 'descend'],
        //     ...getColumnSearchProps('cheque_date', filterChequeNumber, setFilterChequeNumber, getData),

        // },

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
            render: (record) => wtFormatMoneyRoundData(record.amount, ''),
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('amount', filterAmount, setFilterAmount, getData),

        },
        {
            key: 'additional_payments',
            title: 'Additional Payments',
            render: (text) => (wtFormatMoneyRoundData(text ?? 0, "")),
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            dataIndex: 'additional_payments'
        },
        {
            key: 'petty_cash_returned',
            title: 'Petty Cash Return',
            render: (text) => (wtFormatMoneyRoundData(text ?? 0, "")),
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            dataIndex: 'petty_cash_returned'
        },
        {
            key: 'total',
            title: 'Total Amount',
            render: (text, record) => (wtFormatMoneyRoundData(record.total ?? 0, "")),
        },
        {
            key: 'total_expense_recorded',
            title: 'Expense Recorded',
            render: (text) => (wtFormatMoneyRoundData(text ?? 0, "")),
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            dataIndex: 'total_expense_recorded'
        },
        {
            key: 'balance',
            title: 'Balance',
            render: (text, record) => (wtFormatMoneyRoundData(record.balance ?? 0, "")),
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
            render: (record) => PETTY_CASH_STATUS_NAME[record.status],
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'status',
                PETTY_CASH_STATUS_NAME_DROPDOWN_OPTIONS,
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
                        {Base.hasRights('View Petty Cashes') && (
                            <CButton
                                className="text-white btn-sm"
                                color="success"
                                shape="rounded-pill"
                                onClick={() =>
                                    Base.setHashAction({ view: record.id }, (value) =>
                                        setParams((prev) => ({ ...prev, ...value })),
                                    )
                                }
                            >
                                <CIcon icon={cilList} />
                            </CButton>
                        )}
                        {Base.hasRights('Edit Petty Cashes') && (
                            <CButton
                                className="text-white btn-sm"
                                color="primary"
                                shape="rounded-pill"
                                onClick={() =>
                                    Base.setHashAction({ edit: record.id }, (value) =>
                                        setParams((prev) => ({ ...prev, ...value })),
                                    )
                                }
                            >
                                <CIcon icon={cilPencil} />
                            </CButton>
                        )}
                        {Base.hasRights('Delete Petty Cashes') && (
                            <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => Base.deleteData('petty_cash', record.id, getData)}
                            >
                                <CIcon icon={cilTrash} />
                            </CButton>
                        )}

                        {Base.hasRights('Approve Petty Cashes') && record.status == PETTY_CASH_JUST_PLACED && (
                            <CButton
                                color="success"
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                title='Approve Petty Cash'
                                onClick={() => handleStatus(PETTY_CASH_APPROVED, record.id)}
                            >
                                <CIcon icon={cilCheck} />
                            </CButton>
                        )}

                        {Base.hasRights('Cancel Petty Cashes') && record.status == PETTY_CASH_APPROVED && (

                            <CButton
                                color="danger"
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                onClick={() => handleStatus(PETTY_CASH_REJECTED, record.id)}
                                title='Cancel Petty Cash'
                            >
                                <CIcon icon={cilX} />
                            </CButton>
                        )}

                        {/* {Base.hasRights('Edit Petty Cashes Detail') && ( */}
                        {(record.status !== PETTY_CASH_JUST_PLACED) && (
                            <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="info"
                                onClick={() => navigate('/petty_cash_detail', {
                                    state: { id: record.id }
                                })}
                            >
                                <CIcon icon={cilArrowThickRight} />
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
                                {record.expense_voucher_id !== null && (
                                    <CButton
                                        className="text-white btn-sm"
                                        shape="rounded-pill"
                                        color="success"
                                        onClick={() => generateVoucher(record.expense_voucher_id)}
                                    >
                                        <CIcon icon={cilFile} />
                                    </CButton>
                                )}
                            </>
                        )}
                        {/* )} */}
                    </>
                )
            },
        },
    ]

    useEffect(() => {
        Base.dropdownData('accounts,item_units,petty_item_categories,projects,employees,branches,bank_accounts,cash_accounts', {}, [setAccounts, setItemUnits, setPettyItemCategories, setProjects, setEmployees, setBranches, setBankAccounts, setCashAccounts], 1,)
        Base.loadActionFromHash((value) => setParams(value));
        getData();
    }, []);


    const { isAdding, editId, viewId } = params;


    return (
        <>
            {isAdding && (
                <Form
                    onClose={() => onClose()}
                    editId={editId}
                    viewOnly={viewId}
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
                        <CCard className="card-dark">
                            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                                <CCardTitle className="text-white">Petty Cashes</CCardTitle>
                            </CCardHeader>
                            <CCardBody>
                                <CRow>
                                    <CCol md={12}>
                                        {/* {Base.hasRights('Add Petty') && ( */}
                                        <CButton
                                            color="success"
                                            className="text-white"
                                            style={{ float: 'right' }}
                                            onClick={() =>
                                                Base.setHashAction({ add: 1 }, (value) =>
                                                    setParams((prev) => ({ ...prev, ...value })),
                                                )
                                            }
                                        >
                                            Add New
                                        </CButton>
                                        {/* )} */}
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
                            </CCardBody>
                        </CCard>
                    </CCol>
                </CRow>
            )}
        </>
    );

}