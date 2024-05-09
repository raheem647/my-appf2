import {
  CButton,
  CCard,
  CCardBody,
  CCol,
  CDropdown,
  CDropdownItem,
  CDropdownMenu,
  CDropdownToggle,
  CRow,
} from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import { useLocation } from 'react-router-dom'
import CIcon from '@coreui/icons-react'
import { cilFile, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import { getDropdownSearchProps } from 'src/widgets/Filters/ColumnSearch'

export default function EmployeeDocuments({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [document_types, setDocumentTypes] = useState([])
  const [filterDocumentTypeId, setFilterDocumentTypeId] = useState(0)
  const [filterDocumentTypeName, setFilterDocumentTypeName] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewOnly, setViewOnly] = useState(false)
  const [menuDropDownOpen, setMenuDropDownOpen] = useState(false)
  const { state } = useLocation()

  const onClose = () => {
    setIsAdding(false)
    setViewOnly(false)
    setEditId(0)
    getData()
  }

  const onView = (editId) => {
    setEditId(editId)
    setIsAdding(true)
    setViewOnly(true)
  }

  const changeValues = (key, val) => {
    if (key === 'document_type_id') {
      setFilterDocumentTypeId(val.value)
      setFilterDocumentTypeName(val.label)
    }
  }

  //handling pagination and sorting
  const onTableChange = (pagination, filter, sorter) => {
    const current_page = pagination.current
    const Size = pagination.pageSize
    setPageSize(Size)
    setCurrentPage(current_page)
    getData(current_page, Size, sorter)
  }

  const getData = (page = '', size = '', sorter = {}) => {
    setIsLoading(true)
    wtApiCall(
      'employee_documents',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        document_type_id: filterDocumentTypeId,
        employee_id: employee_id,
      },
      'get',
      (response) => {
        console.log(response)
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
      key: 'id',
      title: () => {
        return (
          <div>
            Documnet Type
            {filterDocumentTypeName && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterDocumentTypeName}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      render: (record) => record.name,
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getDropdownSearchProps(
        'document_type_id',
        document_types,
        changeValues,
        'Select  Document Type',
        getData,
      ),
    },

    {
      key: 'attachments',
      title: 'Attachment',
      dataIndex: 'attachments',
      render: (text, record) => {
        return (
          <>
            <CRow>
              <CCol md={2}>
                {record.documents.length > 0 && Base.hasRights('View Employee Documents') && (
                  <CDropdown className="mt-2">
                    <CDropdownToggle caret color="primary">
                      <CIcon icon={cilFile} />
                    </CDropdownToggle>
                    <CDropdownMenu>
                      {record.documents.map((item, index) => (
                        <CDropdownItem
                          onClick={() => (window.location.href = item.media.file_preview_path)}
                        >
                          File #{++index}
                        </CDropdownItem>
                      ))}
                    </CDropdownMenu>
                  </CDropdown>
                )}
              </CCol>
              <CCol md={1}>
                {record.documents.length > 0 && Base.hasRights('Delete Employee Documents') && (
                  <CDropdown className="mt-2">
                    <CDropdownToggle caret color="danger" className="text-white">
                      <CIcon icon={cilTrash} />
                    </CDropdownToggle>
                    <CDropdownMenu>
                      {record.documents.map((item, index) => (
                        <CDropdownItem
                          onClick={() => Base.deleteData('employee_documents', item.id, getData)}
                        >
                          File #{++index}
                        </CDropdownItem>
                      ))}
                    </CDropdownMenu>
                  </CDropdown>
                )}
              </CCol>
            </CRow>
          </>
        )
      },
    },
  ]

  useEffect(() => {
    Base.dropdownData('document_types', {}, [setDocumentTypes], 1)
    getData()
  }, [])

  return (
    <>
      {isAdding ? (
        <Form
          document_types={document_types}
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          employee_id={employee_id}
        />
      ) : (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardBody>
                <h4>Employee Document</h4>
                <CRow>
                  {/* <CCol md={4}>
                    <WidgetDocumentTypeSelector
                      document_types={document_types}
                      displayValue={filterDocumentTypeName}
                      value={filterDocumentTypeId}
                      placeholder="Select Document Type"
                      onChange={(values) => changeValues('document_type_id', values)}
                      reloadDropdownData={()=>Base.dropdownData('document_types', {}, [setDocumentTypes], 1)}
                    />
                  </CCol> */}
                  <CCol md={12}>
                    {/* <CButton color="primary" onClick={() => getData()}>
                      Search
                    </CButton> */}
                    {Base.hasRights('Add Employee Documents') && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() => setIsAdding(true)}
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
