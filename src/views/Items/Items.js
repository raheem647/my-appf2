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
import getColumnSearchProps, { getDropdownSearchProps, getCheckboxFilterProps } from 'src/widgets/Filters/ColumnSearch'
import { ITEM_NATURE_TYPE_DROPDOWN_OPTIONS, ITEM_NATURE_TYPE_NAMES, ITEM_STATUS_ACTIVE, ITEM_STATUS_DROPDOWN_OPTIONS, ITEM_STATUS_NAMES } from 'src/models/item'

export default function Items() {
  const [params, setParams] = useState({ isAdding: false, viewId: 0, editId: 0 })
  const Base = new BaseListing('items', params)
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [itemClasses, setItemClasses] = useState([])
  const [itemCategories, setItemCategories] = useState([])
  const [itemUnits, setItemUnits] = useState([])
  const [itemBrands, setItemBrands] = useState([])


  const [filterStatus, setFilterStatus] = useState([])
  const [filterCode, setFilterCode] = useState('')
  const [filterName, setFilterName] = useState('')
  const [filterNature, setFilterNature] = useState(0)
  const [filterModel, setFilterModel] = useState('')
  const [filterItemClassId, setFilterClassId] = useState(0)
  const [filterItemClassName, setFilterItemClassName] = useState("")
  const [filterItemCategoryId, setFilterCategoryId] = useState(0)
  const [filterItemCategoryName, setFilterItemCategoryName] = useState("")
  const [filterItemUnitId, setFilterItemUnitId] = useState(0)
  const [filterItemUnitName, setFilterItemUnitName] = useState("")
  const [filterItemBrandId, setFilterItemBrandId] = useState('')
  const [filterItemBrandName, setFilterItemBrandName] = useState('')



  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)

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
      'items',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        name: filterName,
        code: filterCode,
        item_brand_id: filterItemBrandId,
        item_category_id: filterItemCategoryId,
        item_class_id: filterItemClassId,
        nature: filterNature,
        item_unit_id: filterItemUnitId,
        // model: filterModel
        status:filterStatus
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

  const changeValues = (key, val) => {
    if (key === 'item_class_id') {
      setFilterClassId(val.value)
      setFilterItemClassName(val.label)
    }
    if (key === 'item_category_id') {
      setFilterCategoryId(val.value)
      setFilterItemCategoryName(val.label)
    }
    if (key === 'item_unit_id') {
      setFilterItemUnitId(val.value)
      setFilterItemUnitName(val.label)
    }
    if (key === 'item_brand_id') {
      setFilterItemBrandId(val.value)
      setFilterItemBrandName(val.label)
    }
    if (key === 'nature') {
      setFilterNature(val.value)
    }
    if (key === 'status') {
      setFilterStatus(val)
    }
  }


  // data Table columns
  const columns = [
    {
      key: 'code',
      title: () => {
        return (
          <div>
            Code
            {filterCode && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterCode}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'code',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('code', filterCode, setFilterCode, getData),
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
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', filterName, setFilterName, getData),
    },
    {
      key: 'class',
      title: () => {
        return (
          <div>
            Class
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
      dataIndex: 'class',
      render: (text, record) => (record.item_class.name),
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps("item_class_id", itemClasses, changeValues, "Select Item Class", getData)
    },
    {
      key: 'category',
      title: () => {
        return (
          <div>
            Category
            {filterItemCategoryName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterItemCategoryName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'category',
      sorter: true,
      render: (text, record) => (record.item_category.name),
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps("item_category_id", itemCategories, changeValues, "Select Item Category", getData)
    },
    {
      key: 'nature',
      title: () => {
        return (
          <div>
            Nature
            {filterNature > 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{ITEM_NATURE_TYPE_NAMES[filterNature]}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'nature',
      sorter: true,
      render: (text, record) => (ITEM_NATURE_TYPE_NAMES[record.nature]),
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps("nature", ITEM_NATURE_TYPE_DROPDOWN_OPTIONS, changeValues, "Select Nature", getData)
    },
    {
      key: 'unit',
      title: () => {
        return (
          <div>
            Unit
            {filterItemUnitName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterItemUnitName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'unit',
      sorter: true,
      render: (text, record) => (record.item_unit.name),
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps("item_unit_id", itemUnits, changeValues, "Select Item Units", getData)
    },
    {
      key: 'item_brands',
      title: () => {
        return (
          <div>
            Brands
            {filterItemBrandName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterItemBrandName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'unit',
      sorter: true,
      render: (text, record) => {
        let brands = []
        record.item_has_brands.map((brand) => brands.push(brand.item_brand.name))
        return brands.toString()
      },
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps("item_brand_id", itemBrands, changeValues, "Select Item Brands", getData)
    },
    {
      key: 'status',
      title: () => {
        return (
          <div>
            Status
            {filterStatus.length > 0 && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterStatus.map((item) => ITEM_STATUS_NAMES[item] + ',')}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'status',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (status) => (
        <span style={{ color: status === ITEM_STATUS_ACTIVE ? 'green' : 'red' }}>
          {ITEM_STATUS_NAMES[status]}
        </span>
      ),
      ...getCheckboxFilterProps("status", ITEM_STATUS_DROPDOWN_OPTIONS,
        filterStatus,
        changeValues,
        getData
      )
    },
    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('View Items') && (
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
            {Base.hasRights('Edit Items') && (
              <CButton
                color="primary"
                shape="rounded-pill"
                className="text-white btn-sm"
                onClick={() =>
                  Base.setHashAction({ edit: record.id }, (value) =>
                    setParams((prev) => ({ ...prev, ...value })),
                  )
                }
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Items') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('items', record.id, getData)}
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
    Base.loadActionFromHash((value) => setParams(value))
    Base.dropdownData("item_classes,item_categories,item_units,item_brands", {}, [setItemClasses, setItemCategories, setItemUnits, setItemBrands], 1)
    getData()
  }, [])

  const { isAdding, editId, viewId } = params
  return (
    <>
      {isAdding && <Form onClose={() => onClose()}
        editId={editId}
        viewOnly={viewId}
        itemClasses={itemClasses}
        reloadItemClasses={() => Base.dropdownData('item_classes', {}, [setItemClasses], 1)}
        itemUnits={itemUnits}
        reloadItemUnits={() => Base.dropdownData('item_units', {}, [setItemUnits], 1)}
      />
      }

      {editId > 0 && <Form onClose={() => onClose()}
        editId={editId}
        viewOnly={viewId}
        itemClasses={itemClasses}
        reloadItemClasses={() => Base.dropdownData('item_classes', {}, [setItemClasses], 1)}
        itemUnits={itemUnits}
        reloadItemUnits={() => Base.dropdownData('item_units', {}, [setItemUnits], 1)}
      />
      }
      {viewId > 0 && <Form onClose={() => onClose()}
        editId={viewId}
        viewOnly={viewId}
        itemClasses={itemClasses}
        reloadItemClasses={() => Base.dropdownData('item_classes', {}, [setItemClasses], 1)}
        itemUnits={itemUnits}
        reloadItemUnits={() => Base.dropdownData('item_units', {}, [setItemUnits], 1)}
      />

      }

      {!isAdding && editId === 0 && viewId === 0 && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">Items</CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Add Items') && (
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
