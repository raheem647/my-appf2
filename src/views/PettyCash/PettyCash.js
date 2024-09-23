import React, { useEffect, useState } from 'react';
import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react';
import DataTable from '../../widgets/DataTables/DataTable';
import RowCount from '../../widgets/DataTables/RowCount';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash, cilArrowThickRight, cilX, cilCheck } from '@coreui/icons'
import Form from './Form'
import { lzNotifyErrorMessageFromResult, lzNotifySuccessMessage } from '../../helpers/commons/notifications'
import { PETTY_CASH_STATUS_NAME, PETTY_CASH_APPROVED, PETTY_CASH_REJECTED, PETTY_CASH_JUST_PLACED } from 'src/models/petty-cash'

import BaseListing from 'src/BaseListings';
import { useNavigate } from 'react-router-dom'



export default function PettyItemCategory() {
    const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 });
    const Base = new BaseListing('petty_cash', params);
    const [isLoading, setIsLoading] = useState(true);
    const [data, setData] = useState([]);
    const [pageSize, setPageSize] = useState(10);
    const [totalRecords, setTotalRecords] = useState(0);
    const [currentPage, setCurrentPage] = useState(1);
    const [displayFromCount, setDisplayFromCount] = useState(0);
    const [displayToCount, setDisplayToCount] = useState(0);

    const [accounts, setAccounts] = useState([])
    const [itemUnits, setItemUnits] = useState([])
    const [pettyItemCategories, setPettyItemCategories] = useState([])
    const navigate = useNavigate()


    const onClose = () => {
        Base.setHashAction({}, (value) => setParams(value));
        getData();
    };
    const onTableChange = (pagination, sorter) => {
        const current_page = pagination.current;
        const Size = pagination.pageSize;
        getData(current_page, Size, sorter);
    };



    const getData = (page = '', size = '', sorter = {}) => {
        setIsLoading(true);
        wtApiCall(
            'petty_cash',
            {
                _page_index: page ? page : currentPage,
                _page_size: size ? size : pageSize,
                _sort_order: sorter ? sorter : [],
                // Adjust filters according to your currency data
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
            title: 'ID',
            dataIndex: 'id',
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },

        // {
        //     key: 'name',
        //     title: 'Name',
        //     dataIndex: 'name',
        //     sorter: true,
        //     sortDirection: ['ascend', 'descend']
        // },
        {
            key: 'item_branch',
            title: 'Branch',
            // dataIndex: 'name',
            render: (record) => {
                return record.branch.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'project_name',
            title: 'Project Name',
            // dataIndex: 'name',
            render: (record) => {
                return record.project.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'account',
            title: 'Account',
            // dataIndex: 'name',
            render: (record) => {
                return record.account.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'account',
            title: 'Employee',
            // dataIndex: 'name',
            render: (record) => {
                return record.employee.cheque_name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'account',
            title: 'Bank',
            // dataIndex: 'name',
            render: (record) => {
                return record.bank.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },

        {
            key: 'account',
            title: 'Cheque Date',
            // dataIndex: 'name',
            render: (record) => {
                return record.cheque_date && record.cheque_date ? record.cheque_date : null;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        {
            key: 'account',
            title: 'Cheque Number',
            // dataIndex: 'name',
            render: (record) => {
                return record.cheque_number && record.cheque_number ? record.cheque_number : null;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        // {
        //     key: 'account',
        //     title: 'Cheque Number',
        //     // dataIndex: 'name',
        //     render: (record) => {
        //         return record.bank && record.cheque_number ? record.cheque_number : null;
        //     },
        //     sorter: true,
        //     sortDirection: ['ascend', 'descend']
        // },

        {
            key: 'account',
            title: 'Amount',
            // dataIndex: 'name',
            render: (record) => {
                return record.bank && record.amount ? record.amount : null;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend']
        },

        {
            key: 'account',
            title: 'Status',
            // dataIndex: 'name',
            // render: (record) => {
            //     return record.status;
            // },
            render: (record) => PETTY_CASH_STATUS_NAME[record.status],

            sorter: true,
            sortDirection: ['ascend', 'descend']
        },
        // {
        //     key: 'name',
        //     title: 'Unit',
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

                        {Base.hasRights('Cancel Petty Cashes') && record.status == PETTY_CASH_JUST_PLACED && (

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
                        {record.status == PETTY_CASH_APPROVED && (
                            <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="info"
                                onClick={() => navigate(`/petty_cash_detail/${record.id}`)}
                            >
                                <CIcon icon={cilArrowThickRight} />
                            </CButton>
                        )}
                        {/* )} */}
                    </>
                )
            },
        },
    ]

    useEffect(() => {
        Base.dropdownData('accounts,item_units,petty_item_categories', {}, [setAccounts, setItemUnits, setPettyItemCategories], 1,)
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