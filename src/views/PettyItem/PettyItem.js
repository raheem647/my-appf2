import React, { useEffect, useState } from 'react';
import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react';
import DataTable from '../../widgets/DataTables/DataTable';
import RowCount from '../../widgets/DataTables/RowCount';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import Form from './Form'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

import BaseListing from 'src/BaseListings';



export default function PettyItemCategory() {
    const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 });
    const Base = new BaseListing('petty_item_category', params);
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

    const [filterID, setFilterID] = useState('')
    const [filterName, setFilterName] = useState('')
    const [filterBranchID, setFilterBranchID] = useState(0)
    const [filterBranchName, setFilterBranchName] = useState('')
    const [filterCategoryID, setFilterCategoryID] = useState(0)
    const [filterCategoryName, setFilterCategoryName] = useState('')
    const [filterAccountID, setFilterAccountID] = useState(0)
    const [filterAccountName, setFilterAccountName] = useState('')
    const [filterUnitID, setFilterUnitID] = useState(0)
    const [filterUnitName, setFilterUnitName] = useState('')
    const [branches, setBranches] = useState('')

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
        if (key === 'category_id') {
            setFilterCategoryID(val.value)
            setFilterCategoryName(val.label)
        }
        if (key === 'account_id') {
            setFilterAccountID(val.value)
            setFilterAccountName(val.label)
        }
        if (key === 'item_unit_id') {
            setFilterUnitID(val.value)
            setFilterUnitName(val.label)
        }

    }

    const getData = (page = '', size = '', sorter = {}) => {
        setIsLoading(true);
        wtApiCall(
            'petty_item',
            {
                _page_index: page ? page : currentPage,
                _page_size: size ? size : pageSize,
                _sort_order: sorter ? sorter : [],
                id: filterID,
                name: filterName,
                branch_id: filterBranchID,
                category_id: filterCategoryID,
                account_id: filterAccountID,
                item_unit_id: filterUnitID,
            },
            'get',
            (response) => {
                setData(response.data.data);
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

    useEffect(() => {
        Base.dropdownData('accounts,item_units,petty_item_categories,branches', {}, [setAccounts, setItemUnits, setPettyItemCategories, setBranches], 1,)
        Base.loadActionFromHash((value) => setParams(value));
        getData();
    }, []);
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
            key: 'name',
            title: () => {
                return (
                    <div>
                        Name
                        {filterName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            dataIndex: 'name',
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('name', filterName, setFilterName, getData),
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
            key: 'item_category_name',
            title: () => {
                return (
                    <div>
                        Category
                        {filterCategoryName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterCategoryName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.petty_item_category.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'category_id',
                pettyItemCategories,
                changeValues,
                'Select Category',
                getData,
            ),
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
            ...getDropdownSearchProps(
                'account_id',
                accounts,
                changeValues,
                'Select Account',
                getData,
            ),
        },
        {
            key: 'unit',
            title: () => {
                return (
                    <div>
                        Unit
                        {filterUnitName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterUnitName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            render: (record) => {
                return record.item_unit.name;
            },
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'item_unit_id',
                itemUnits,
                changeValues,
                'Select Unit',
                getData,
            ),
        },
        {
            key: 'action',
            title: 'Action',
            render: (record) => {
                return (
                    <>
                        {Base.hasRights('View Petty Cash Item') && (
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
                        {Base.hasRights('Edit Petty Cash Item') && (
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
                        {Base.hasRights('Delete Petty Cash Item') && (
                            <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => Base.deleteData('petty_item', record.id, getData)}
                            >
                                <CIcon icon={cilTrash} />
                            </CButton>
                        )}

                    </>
                )
            },
        },
    ]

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
                                <CCardTitle className="text-white">Petty Items</CCardTitle>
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