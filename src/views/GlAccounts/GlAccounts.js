import {
  CButton,
  CCard,
  CCardBody,
  CCardHeader,
  CCardTitle,
  CCol,
  CRow,
  CSpinner,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
// import { TreeDataState, CustomTreeData } from '@devexpress/dx-react-grid'
import BaseListing from 'src/BaseListings'
// import {
//   Grid,
//   VirtualTable,
//   TableHeaderRow,
//   TableTreeColumn,
//   TableColumnResizing,
// } from '@devexpress/dx-react-grid-bootstrap4'
// import '@devexpress/dx-react-grid-bootstrap4/dist/dx-react-grid-bootstrap4.css'
// import '../../../node_modules/open-iconic/font/css/open-iconic-bootstrap.min.css'
// import { DataTypeProvider } from '@devexpress/dx-react-grid'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'

import '../../../node_modules/font-awesome/css/font-awesome.min.css'
import './GlAccounts.css'
import CIcon from '@coreui/icons-react'
import { cilList, cilPencil, cilRecycle, cilTrash, cilUser } from '@coreui/icons'
import { Table, Spin } from 'antd'
import { CaretRightFilled, CaretDownFilled } from '@ant-design/icons' // Import icons
import StatusModal from './StatusModal'

export default function GlAccounts() {
  const Base = new BaseListing()
  const [GlClasses, setGlClasses] = useState([])
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [isEdit, setIsEdit] = useState(false)
  const [isView, setIsView] = useState(false)
  const [addChild, setAddChild] = useState(0)
  const [viewOnly, setViewOnly] = useState(false)
  const [isVisible, setIsVisible] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [isParent, setIsParent] = useState(true)
  const [parentId, setParentId] = useState(0)
  const [parentKey, setParentKey] = useState(0)
  const [expandedRowKeys, setExpandedRowKeys] = useState([])
  const [filterName, setFilterName] = useState('')
  const [data, setData] = useState([])
  const [filteredData, setFilteredData] = useState([]);
  const [showStatusModal, setShowStatusModal] = useState(false)
  const loadData = (parentId = 0, key = 0, sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'accounts',
      {
        parent_account_id: parentId ? parentId : 0,
        _sort_order: sorter ? sorter : [],
        name: filterName,
      },
      'GET',
      (response) => {
        const newData = response.data
        setData(newData)
        setFilteredData(newData)

        if (filterName !== '') {
          setFilteredData(filterData(filterName, newData))
        }
        setIsLoading(false)
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
        setIsLoading(false)
      },
    )
  }

  const filterData = (query, nodes, parentAdded = false) => {
    if (!query) return nodes;

    let filtered = [];

    nodes.forEach(item => {
        const matchesQuery = item.name.toLowerCase().includes(query.toLowerCase());

        if (matchesQuery && !parentAdded) {
            // Add the parent node if it matches the query and has not been added before
            filtered.push(item);
        }

        if (item.children) {
            const nestedFiltered = filterData(query, item.children, matchesQuery);
            // Add child nodes only if their parent has not already matched the query
            filtered = filtered.concat(parentAdded ? [] : nestedFiltered);
        }
    });

    return filtered;
  };
  



  const handleSearch = () => {
    setIsLoading(true);
    setTimeout(() => {
      const filtered = filterData(filterName, data);
      setFilteredData(filtered);
      setIsLoading(false);
    }, 300);
  };

  const columns = [
    {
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
      key: 'name',
      // sorter: true,
      // sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps('name', filterName, setFilterName, handleSearch),
    },
    {
      title: 'Nature',
      dataIndex: 'nature_name',
      key: 'nature_name',
    },
    {
      title: 'Status',
      dataIndex: 'status_name',
      key: 'status_name',
      render: (text, record) => (
        <span style={{ color: record.status === 2 ? 'red' : 'green' }}>{text}</span>
      ),
    },
    {
      title: 'Action',
      dataIndex: '',
      key: 'x',
      render: (record) => {
        const value = record.id
        const key = record.key
        const parent = record.parentId
        return (
          <>
            {Base.hasRights('Add Gl Accounts') && (
              <CButton
                size="sm"
                className="text-white"
                shape="rounded-pill"
                color="secondary"
                style={{ marginLeft: 5 }}
                onClick={() => loadAction('add-child', value, key)}
              >
                <i
                  className="fa fa-plus"
                  title="Add"
                  style={{ fontSize: '1rem', width: '1rem', height: '1rem' }}
                />
              </CButton>
            )}
            {Base.hasRights('View Gl Accounts') && (
              <CButton
                size="sm"
                className="text-white"
                shape="rounded-pill"
                color="success"
                style={{ marginLeft: 5 }}
                onClick={() => loadAction('view', value, key)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Gl Accounts') && (
              <CButton
                size="sm"
                className="text-white"
                shape="rounded-pill"
                color="primary"
                style={{ marginLeft: 5 }}
                onClick={() => loadAction('edit', value, key, parent)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Gl Accounts') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                style={{ marginLeft: 5 }}
                onClick={() =>
                  Base.deleteData('accounts', value, () => {
                    setIsLoading(true)
                    closeModal()
                  })
                }
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )}
            {Base.hasRights('Edit Gl Accounts') && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="info"
                title='Change Status'
                style={{ marginLeft: 5 }}
                onClick={() => loadAction("edit-status", value)}
              >
                <CIcon icon={cilRecycle} />
              </CButton>
            )}
          </>
        )
      },
    },
  ]

  const handleChildren = (child = [], parentId, newData) => {
    child.map((item) => {
      if (item.hasOwnProperty('children')) {
        return handleChildren(item.children, parentId, newData)
      } else {
        if (item.id === parentId) {
          item['children'] = newData
        }
      }
    })

    return child
  }

  const expandAllNodes = () => {
    const keys = [];
    const traverseAndExpand = (node) => {
      keys.push(node.key);
      if (node.children) {
        node.children.forEach(child => traverseAndExpand(child));
      }
    };
    data.forEach(node => traverseAndExpand(node));
    setExpandedRowKeys(keys);
  };

  const collapseAllNodes = () => {
    setExpandedRowKeys([]);
  };

  const loadAction = (action, value = 0, key = 0, parent = 0) => {
    if (action === 'add-parent') {
      setIsParent(true)
      setIsVisible(true)
      setIsAdding(true)
    }
    if (action === 'add-child') {
      setIsVisible(true)
      setIsParent(false)
      setAddChild(1)
      setParentId(value)
      setParentKey(key)
    }
    if (action === 'edit') {
      setIsVisible(true)
      setIsParent(false)
      setParentId(parent)
      setEditId(value)
      setParentKey(key)
      setViewOnly(false)
      setIsEdit(true)
    }
    if (action === 'view') {
      setIsVisible(true)
      setIsParent(false)
      setParentId(value)
      setParentKey(key)
      setViewOnly(true)
      setIsView(true)
    }

    if (action === 'edit-status') {
      setShowStatusModal(true)
      setEditId(value)
    }
  }

  const closeModal = (simpleClose = false) => {
    setIsVisible(false)
    setIsAdding(false)
    setAddChild(0)
    setIsView(false)
    setViewOnly(false)
    setIsEdit(false)
    setShowStatusModal(false)
    setEditId(0)
    loadData()
  }



  useEffect(() => {
    Base.dropdownData('account_nature', {}, [setGlClasses], 1)
    loadData()
  }, [])

  const handleExpand = (expanded, record) => {
    if (expanded) {
      // If the row is expanded, fetch data for its children
      if (record.hasOwnProperty('children') && record.children.length > 0) {
        setExpandedRowKeys((prevKeys) => [...prevKeys, record.key])
      } else {
        loadData(record.id, record.key)
      }
    } else {
      // If the row is collapsed, remove its children from data
      setExpandedRowKeys((prevKeys) => prevKeys.filter((key) => key !== record.key))
    }
  }

  const expandable = {
    onExpand: handleExpand,
    expandedRowKeys,
    expandIcon: ({ expanded, onExpand, record }) => {
      if (record.hasItems) {
        return (
          <span style={{ marginRight: '2%' }}>
            {expanded ? (
              <CaretDownFilled onClick={(e) => onExpand(record, e)} />
            ) : (
              <CaretRightFilled onClick={(e) => onExpand(record, e)} />
            )}
          </span>
        )
      } else {
        return <span style={{ marginRight: '3%' }}></span>
      }
    },
    rowExpandable: (record) => record.hasItems !== false,
  }

  return (
    <>
      {showStatusModal && (
        <StatusModal visible={showStatusModal} onClose={(value) => closeModal(value)} editId={editId} />
      )}
      {isAdding && (
        <Form
          onClose={(value) => closeModal(value)}
          viewOnly={viewOnly}
          gl_classes={GlClasses}
          visible={isVisible}
          isParent={isParent}
          isEdit={isEdit}
          parentId={0}
          editId={editId}
          reloadGlClasses={() => Base.dropdownData('gl_classes', {}, [setGlClasses])}
        />
      )}

      {addChild !== 0 && (
        <Form
          onClose={(value) => closeModal(value)}
          viewOnly={viewOnly}
          gl_classes={GlClasses}
          visible={isVisible}
          isParent={isParent}
          parentId={parentId}
          addChild={addChild}
          isEdit={isEdit}
          editId={editId}
          reloadGlClasses={() => Base.dropdownData('gl_classes', {}, [setGlClasses])}
        />
      )}
      {isView && (
        <Form
          onClose={(value) => closeModal(value)}
          viewOnly={viewOnly}
          gl_classes={GlClasses}
          visible={isVisible}
          isParent={isParent}
          parentId={parentId}
          isEdit={isEdit}
          editId={editId}
          reloadGlClasses={() => Base.dropdownData('gl_classes', {}, [setGlClasses])}
        />
      )}
      {isEdit !== false && (
        <Form
          onClose={(value) => closeModal(value)}
          viewOnly={viewOnly}
          gl_classes={GlClasses}
          visible={isVisible}
          isParent={isParent}
          parentId={parentId}
          isEdit={isEdit}
          editId={editId}
          reloadGlClasses={() => Base.dropdownData('gl_classes', {}, [setGlClasses])}
        />
      )}

      <CRow>
        <CCol md="12">
          <CCard className="card-dark">
            <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
              <CCardTitle className="text-white">Accounts</CCardTitle>
            </CCardHeader>
            <CCardBody>
              <CRow>
                <CCol md={12}>
                  {Base.hasRights('Add Gl Accounts') && (
                    <CButton
                      color="success"
                      className="text-white"
                      style={{ float: 'right', marginLeft: '1%' }}
                      onClick={() => loadAction('add-parent')}
                    >
                      Add New
                    </CButton>
                  )}
                  <CButton
                    color="primary"
                    className="text-white"
                    style={{ float: 'right', marginLeft: '1%' }}
                    onClick={() => expandAllNodes()}
                  >
                    Expand All
                  </CButton>
                  <CButton
                    color="secondary"
                    className="text-white"
                    style={{ float: 'right' }}
                    onClick={() => collapseAllNodes()}
                  >
                    Collapse All
                  </CButton>
                </CCol>
              </CRow>
              <br />
              <Table
                columns={columns}
                dataSource={filteredData}
                expandable={expandable}
                loading={{
                  indicator: (
                    <div>
                      <Spin />
                    </div>
                  ),
                  spinning: isLoading,
                }}
                pagination={false}
              />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
