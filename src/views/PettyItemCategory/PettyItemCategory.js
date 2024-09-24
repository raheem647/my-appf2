import React, { useEffect, useState } from 'react';
import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react';
import DataTable from '../../widgets/DataTables/DataTable';
import RowCount from '../../widgets/DataTables/RowCount';
import { wtApiCall } from '../../helpers/commons/ApiWrapper';
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import Form from './Form'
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


    const [filterCategoryID, setFilterCategoryID] = useState('')
    const [filterCategoryName, setFilterCategoryName] = useState('')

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
            'petty_item_categories',
            {
                _page_index: page ? page : currentPage,
                _page_size: size ? size : pageSize,
                _sort_order: sorter ? sorter : [],
                category_id: filterCategoryID,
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
        Base.loadActionFromHash((value) => setParams(value));
        getData();
    }, []);
    const columns = [
        {
            key: 'id',
            title: () => {
                return (
                    <div>
                        Category Name
                        {filterCategoryID && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterCategoryID}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            dataIndex: 'id',
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('id', filterCategoryID, setFilterCategoryID, getData),
        },
        {
            key: 'name',
            title: () => {
                return (
                    <div>
                        Category Name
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
            dataIndex: 'name',
            sorter: true,
            sortDirection: ['ascend', 'descend'],
            ...getColumnSearchProps('name', filterCategoryName, setFilterCategoryName, getData),
        },
        {
            key: 'action',
            title: 'Action',
            render: (record) => {
                return (
                    <>
                        {Base.hasRights('View Petty Cash Category') && (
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
                        {Base.hasRights('Edit Petty Cash Category') && (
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
                        {Base.hasRights('Delete Petty Cash Category') && (
                            <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => Base.deleteData('petty_item_categories', record.id, getData)}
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
            {isAdding && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}

            {editId > 0 && <Form onClose={() => onClose()} editId={editId} viewOnly={viewId} />}
            {viewId > 0 && <Form onClose={() => onClose()} editId={viewId} viewOnly={viewId} />}

            {!isAdding && editId === 0 && viewId === 0 && (
                <CRow>
                    <CCol md="12">
                        <CCard className="card-dark">
                            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                                <CCardTitle className="text-white">Petty Item Categories</CCardTitle>
                            </CCardHeader>
                            <CCardBody>
                                <CRow>
                                    <CCol md={12}>
                                        {Base.hasRights('Add Petty Cash Category') && (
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
                            </CCardBody>
                        </CCard>
                    </CCol>
                </CRow>
            )}
        </>
    );

}