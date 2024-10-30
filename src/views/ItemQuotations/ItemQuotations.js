import { CButton, CCard, CCardBody, CCardHeader, CCardTitle, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps, { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'
import ItemTabs from 'src/widgets/tabs/ItemTabs'
import { useLocation } from 'react-router-dom'
import { QUOTATION_THROUGH_DROPDOWN_OPTIONS, QUOTATION_THROUGH_NAMES } from 'src/models/item-quotations'

export default function ItemCategories() {
    const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
    const Base = new BaseListing('item_categories', params)
    const [isLoading, setIsLoading] = useState(true)
    const { state } = useLocation()
    const [data, setData] = useState([])
    const [ItemClasses, setItemClasses] = useState([])
    const [parties, setParties] = useState([])
    const [ItemBrands, setItemBrands] = useState([])



    const [filterItemClassId, setFilterItemClassId] = useState(0)
    const [filterItemClassName, setFilterItemClassName] = useState('')
    const [filterName, setFilterName] = useState('')
    const [PartyFilter, setPartyFilter] = useState('')
    const [PartyId, setPartyId] = useState('')
    const [BrandFilter, setBrandFilter] = useState('')
    const [BrnadId, setBrnadId] = useState('')
    const [ItemPriceFilter, setItemPriceFilter] = useState('')
    const [QuotationFilter, setQuotationFilter] = useState('')
    const [QuotationId, setQuotationId] = useState('')
    const [displayFromCount, setDisplayFromCount] = useState(0)
    const [displayToCount, setDisplayToCount] = useState(0)
    const [totalRecords, setTotalRecords] = useState(0)
    const [pageSize, setPageSize] = useState(10)
    const [currentPage, setCurrentPage] = useState(1)
    const [Accounts, setAccounts] = useState([])
    const [IsAdding, setIsAdding] = useState(false)
    const [IsViewItem, setIsViewItem] = useState(0)
    const [IsEditItem, setIsEditItem] = useState(0)



    const onClose = () => {
        setIsAdding(false)
        setIsViewItem(0)
        setIsEditItem(0)
        getData()
    }

    const addNew = () => {
        setIsAdding(true)
    }

    const ViewItem = (id) => {
        setIsViewItem(id)
    }
    const EditItem = (id) => {
        setIsEditItem(id)
    }
    const changeValues = (key, val) => {
        if (key === 'party_id') {
            setPartyId(val.value)
            setPartyFilter(val.label)
        }
        if (key === 'item_brand_id') {
            setBrnadId(val.value)
            setBrandFilter(val.label)
        }
        if (key === 'quotation_through') {
            setQuotationId(val.value)
            setQuotationFilter(val.label)
        }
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
            'item_quotations',
            {
                _page_index: page ? page : currentPage,
                _page_size: size ? size : pageSize,
                _sort_order: sorter ? sorter : [],
                item_id:state.item_id,
                item_price:ItemPriceFilter,
                item_brand_id:BrnadId,
                party_id:PartyId,
                quotation_through:QuotationId,
            },
            'get',
            (response) => {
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
            key: 'party_id',
            title: () => {
                return (
                    <div>
                        Party
                        {PartyFilter && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{PartyFilter}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            // dataIndex: 'party_id',
            render: (record) => record.party.name,
            sorter: true,
            sortDirections: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'party_id',
                parties,
                changeValues,
                'Select party ',
                getData,
            ),
        },
        {
            key: 'item_brand_id',
            title: () => {
                return (
                    <div>
                        Item Brand
                        {BrandFilter && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{BrandFilter}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },            
            render: (record) => record.item_brand.name,
            sorter: true,
            sortDirections: ['ascend', 'descend'],
            ...getDropdownSearchProps(
                'item_brand_id',
                ItemBrands,
                changeValues,
                'Select Item brand',
                getData,
            ),
        },
        {
            key: 'item_price',
            title: () => {
                return (
                    <div>
                        Item Price
                        {ItemPriceFilter && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{ItemPriceFilter}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },            
            dataIndex:'item_price',
            sorter: true,
            sortDirections: ['ascend', 'descend'],
              ...getColumnSearchProps('item_price', ItemPriceFilter, setItemPriceFilter, getData),

        },
        {
            key: 'quotation_through',
            title: () => {
                return (
                    <div>
                        Qutation Through
                        {QuotationFilter && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{QuotationFilter}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            // dataIndex: 'quotation_through',
            render: (record) => QUOTATION_THROUGH_NAMES[record.quotation_through],
            sorter: true,
            sortDirections: ['ascend', 'descend'],
             ...getDropdownSearchProps(
                'quotation_through',
                QUOTATION_THROUGH_DROPDOWN_OPTIONS,
                changeValues,
                'Quotation through',
                getData,
            ),
        },
        {
            key: 'payment_terms',
            title: () => {
                return (
                    <div>
                        Payment Terms
                        {filterItemClassName && (
                            <>
                                <br></br>
                                <span style={{ color: 'blue' }}>
                                    Filtering:<span style={{ color: 'green' }}>"{filterItemClassName}"</span>
                                </span>
                            </>
                        )}
                    </div>
                )
            },
            dataIndex: 'payment_terms',
            sorter: false,
            sortDirections: ['ascend', 'descend'],
            // ...getDropdownSearchProps(
            //     'quotation_through',
            //     ItemClasses,
            //     changeValues,
            //     'Quotation through',
            //     getData,
            // ),
        },

        {
            key: 'action',
            title: 'Action',
            render: (record) => {
                return (
                    <>
                        {Base.hasRights('View Item Quotation') && (
                            <CButton
                                className="text-white btn-sm"
                                color="success"
                                shape="rounded-pill"
                                onClick={() =>ViewItem(record.id)}

                            >
                                <CIcon icon={cilList} />
                            </CButton>
                        )}
                        {Base.hasRights('Edit Item Quotation') && (
                            <CButton
                                color="primary"
                                shape="rounded-pill"
                                className="text-white btn-sm"
                                onClick={() =>EditItem(record.id)}

                            >
                                <CIcon icon={cilPencil} />
                            </CButton>
                        )}
                        {Base.hasRights('Delete Item Quotation') && (
                            <CButton
                                className="text-white btn-sm"
                                shape="rounded-pill"
                                color="danger"
                                onClick={() => Base.deleteData('item_quotations', record.id, getData)}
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
        Base.dropdownData('parties,item_brands', {}, [setParties,setItemBrands], 1)
        Base.loadActionFromHash((value) => setParams(value))
        getData()
    }, [])

    const { isAdding, editId, viewId } = params
    return (
        <>
            <ItemTabs tab_id={4} viewId={state.item_id} item={state.item} />

            {IsAdding && (
                <Form
                    onClose={() => onClose()}
                    editId={editId}
                    item_id={state.item_id}
                    viewOnly={viewId}
                    parties={parties}
                    reloadParties={() => Base.dropdownData('parties', {}, [setParties], 1)}
                    brands={ItemBrands}
                    reloadBrands={() => Base.dropdownData('item_brands', {}, [setItemBrands], 1)}
                />
            )}

            {IsEditItem > 0 && (
                <Form
                    onClose={() => onClose()}
                    editId={IsEditItem}
                    item_id={state.item_id}
                    viewOnly={IsViewItem}
                    parties={parties}
                    reloadItemClasses={() => Base.dropdownData('parties', {}, [setParties], 1)}
                    brands={ItemBrands}
                    reloadBrands={() => Base.dropdownData('item_brands', {}, [setItemBrands], 1)}
                />
            )}
            {IsViewItem > 0 && 
            <Form onClose={() => onClose()}  
            editId={IsViewItem} 
            item_id={state.item_id}
            viewOnly={IsViewItem} 
            />}

            {!IsAdding && IsEditItem === 0 && IsViewItem === 0 && (
                <CRow>
                    <CCol md="12">
                        <CCardTitle style={{ color: 'blue', padding: '5px' }}>{state.item.code}-{state.item.name}</CCardTitle>
                    </CCol>
                    <CCol md="12">
                        <CCard className="card-dark">
                            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                                <CCardTitle className="text-white">Quotations</CCardTitle>
                            </CCardHeader>
                            <CCardBody>
                                <CRow>
                                    <CCol md={12}>
                                        {Base.hasRights('Add Item Quotation') && (
                                            <CButton
                                                color="success"
                                                className="text-white"
                                                style={{ float: 'right' }}
                                                onClick={() =>addNew()}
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
