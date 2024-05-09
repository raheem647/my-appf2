import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
    lzNotifyErrorMessageFromResult
} from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'

export default function PnlConfigs() {
    const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
    const Base = new BaseListing('pnl_configs', params)
    const [isLoading, setIsLoading] = useState(true)
    const [data, setData] = useState([])
    const [accounts, setAccounts] = useState([])

    const [displayFromCount, setDisplayFromCount] = useState(0)
    const [displayToCount, setDisplayToCount] = useState(0)
    const [totalRecords, setTotalRecords] = useState(0)
    const [pageSize, setPageSize] = useState(10)
    const [currentPage, setCurrentPage] = useState(1)

    const [filterName, setFilterName] = useState('')


    const onClose = () => {
        Base.setHashAction({}, (value) => setParams(value))
        getData()
    }

    //handling pagination and sorting
    const onTableChange = (pagination, sorter) => {
        const current_page = pagination.current
        const Size = pagination.pageSize
        setPageSize(Size)
        setCurrentPage(current_page)
        getData(current_page, Size, sorter)
    }

    const getData = (page = '', size = '', sorter = {}) => {
        setIsLoading(true)
        wtApiCall(
            'pnl_configs',
            {
                _page_index: page ? page : currentPage,
                _page_size: size ? size : pageSize,
                _sort_order: sorter ? sorter : [],
                name: filterName,
            },
            'get',
            (response) => {
                // console.log(response)
                setData(response.data.data)
                setTotalRecords(response.data.total)
                setDisplayFromCount(response.data.from)
                setDisplayToCount(response.data.to)
                setIsLoading(false)
            },
            (error) => {
                lzNotifyErrorMessageFromResult(error)
            },
        )
    }

    // data Table columns
    const columns = [
        {
            key: 'name',
            title: () => {
                return (
                    <div>
                        Pnl Config Name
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
            render: (text, record) => (record.name),
            sorter: true,
            sortDirections: ['ascend', 'descend'],
            ...getColumnSearchProps('name', filterName, setFilterName, getData),
        },
        {
            key: 'action',
            title: 'Action',
            render: (record) => {
                return (
                    <>
                        {Base.hasRights('View Pnl Configs') && (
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
                        {Base.hasRights('Edit Pnl Configs') && (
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
                        {Base.hasRights('Delete Pnl Configs') && (
                            <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => Base.deleteData('pnl_configs', record.id, getData)}
                            >
                                <CIcon icon={cilTrash} />
                            </CButton>
                        )}
                    </>
                )
            },
        },
    ]

    useEffect(() => {
        Base.dropdownData(
            'accounts',
            { ignore_last_level: true, level: 2 },
            [setAccounts],
            1,
        )
        Base.loadActionFromHash((value) => setParams(value))
        getData()
    }, [])

    const { isAdding, editId, viewId } = params

    return (
        <>
            {isAdding && (
                <Form
                    onClose={() => onClose()}
                    accounts={accounts}
                    reloadAccounts={() => Base.dropdownData('accounts', { ignore_last_level: true, level: 2 }, [setAccounts], 1)}
                    editId={editId}
                    viewOnly={viewId}
                />
            )}

            {editId > 0 && (
                <Form
                    onClose={() => onClose()}
                    accounts={accounts}
                    reloadAccounts={() => Base.dropdownData('accounts', { ignore_last_level: true, level: 2 }, [setAccounts], 1)}
                    editId={editId}
                    viewOnly={viewId}
                />
            )}
            {viewId > 0 && (
                <Form
                    onClose={() => onClose()}
                    accounts={accounts}
                    reloadAccounts={() => Base.dropdownData('accounts', { ignore_last_level: true, level: 2 }, [setAccounts], 1)}
                    editId={viewId}
                    viewOnly={viewId}
                />
            )}

            {!isAdding && editId === 0 && viewId === 0 && (
                <CRow>
                    <CCol md="12">
                        <CCard className="card-dark">
                            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                                <CCardTitle className="text-white">Pnl Configs</CCardTitle>
                            </CCardHeader>
                            <CCardBody>
                                <CRow>
                                    <CCol md={12}>
                                        {Base.hasRights('Add Pnl Configs') && (
                                            <>
                                                {data.length <= 0 &&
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
                                                }
                                            </>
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
                                <RowCount
                                    displayFromCount={displayFromCount}
                                    displayToCount={displayToCount}
                                    totalRecords={totalRecords}
                                />
                            </CCardBody>
                        </CCard>
                    </CCol>
                </CRow>
            )}
        </>
    )
}
