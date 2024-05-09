import { CButton, CCard, CCardBody, CCol, CRow } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from '../../helpers/commons/notifications'
import Form from './Form'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilFile, cilList, cilPencil, cilTrash } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat, wtGetMonthNameYearFormat } from 'src/helpers/commons/moment'
import ViewEvaluation from './view'
import StaffTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/StaffTemplatePDF'
import SalesTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/SalesTemplatePDF'
import CafeteriaStaffTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/CafeteriaStaffTemplatePDF'
import StaffOutletTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/StaffOutletTemplatePDF'
import OfficerTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/OfficerTemplatePDF'
import PerformanceEvaluationGuidelinePDF from 'src/PDF/PerformanceEvaluationGuidelinePDF'
import OutletLabTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/OutletLabTemplatePDF'
import StaffV2TemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/StaffV2TemplatePDF'
import CafeteriaStaffV2Template from './CafeteriaStaffV2Template'

export default function EmployeePerformanceEvaluations({ employee_id }) {
  const Base = new BaseListing()
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterEvaluationDate, setFilterEvaluationDate] = useState('')
  const [filterTotalRatings, setFilterTotalRatings] = useState('')
  const [filterID, setFilterID] = useState('')
  const [filterRecommendationStatus, setFilterRecommendationStatus] = useState('')
  const [filterApprovalStatus, setFilterApprovalStatus] = useState('')
  const [editId, setEditId] = useState(0)
  const [isAdding, setIsAdding] = useState(false)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewOnly, setViewOnly] = useState(false)
  const [template, setTemplate] = useState("")

  const onClose = () => {
    setIsAdding(false)
    setViewOnly(false)
    setEditId(0)
    getData()
  }

  const onEdit = (editId) => {
    setEditId(editId)
    setIsAdding(true)
  }

  const onView = (editId,templateName) => {
    setEditId(editId)
    setIsAdding(true)
    setViewOnly(true)
    setTemplate(templateName)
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
      'performance_evaluations',
      {
        _page_index: page ? page : currentPage,
        _page_size: size ? size : pageSize,
        _sort_order: sorter ? sorter : [],
        id: filterID,
        created_at: filterEvaluationDate,
        total_ratings: filterTotalRatings,
        recommended_at: filterRecommendationStatus,
        approved_at: filterApprovalStatus,
        employee_id: employee_id,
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
      sortDirections: ['ascend', 'descend'],

      ...getColumnSearchProps('id', filterID, setFilterID, getData),
    },

    {
      key: 'created_at',
      title: () => {
        return (
          <div>
            Evaluation Month
            {filterEvaluationDate && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterEvaluationDate}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'created_at',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => wtGetMonthNameYearFormat(text),
      ...getColumnSearchProps('created_at', filterEvaluationDate, setFilterEvaluationDate, getData),
    },

    {
      key: 'total_ratings',
      title: () => {
        return (
          <div>
            Submitted Ratings
            {filterTotalRatings && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterTotalRatings}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'total_ratings',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      render: (text, record) => (
        <span style={{ color: record.ratings !== null ? 'blue' : 'red' }}>
          {record.ratings !== null ? `${text}/${record.max_rating} by ${record.created_by.name}` : 'Pending'}
        </span>
      ),
      ...getColumnSearchProps('total_ratings', filterTotalRatings, setFilterTotalRatings, getData),
    },

    {
      key: 'recommended_total_ratings',
      title: () => {
        return (
          <div>
            Recommended Rating
            {filterRecommendationStatus && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterRecommendationStatus}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'recommended_total_ratings',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'recommended_total_ratings',
        filterRecommendationStatus,
        setFilterRecommendationStatus,
        getData,
      ),
      render: (text, record) => {
        if (record.recommendation_right) {
          return (
            <span style={{ color: 'blue' }}>
              {record.recommended_at === null
                ? 'Pending'
                : `${text}/${record.max_rating} by ${record.recommended_by.name}`}
            </span>
          )
        }
        else if (!record.recommendation_right && record.approval_right) {
          if (record.recommended_at !== null) {
            return (
              <span style={{ color: 'blue' }}>
                {record.recommended_total_ratings}/{record.max_rating} <br />
                by {record.recommended_by.name}
              </span>
            )
          } else {
            return <span style={{ color: 'blue' }}>Pending</span>
          }
        }
        else {
          return <span style={{ color: 'red' }}>Access Denied</span>
        }
      },
    },

    {
      key: 'approved_total_ratings',
      title: () => {
        return (
          <div>
            Approval Status
            {filterApprovalStatus && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterApprovalStatus}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'approved_total_ratings',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'approved_total_ratings',
        filterApprovalStatus,
        setFilterApprovalStatus,
        getData,
      ),
      render: (text, record) => {
        if (record.approval_right) {
          return (
            <span style={{ color: 'green' }}>
              {record.approved_at === null
                ? 'Pending'
                : `${text}/${record.max_rating} by ${record.approved_by.name}`}
            </span>
          )
        } else {
          return <span style={{ color: 'red' }}>Access Denied</span>
        }
      },
    },

    {
      key: 'action',
      title: 'Action',
      render: (record) => {
        return (
          <>
            {Base.hasRights('Print Performance Evaluations') && record.ratings !== null && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => getPdfData(record.id)}
              >
                <CIcon icon={cilFile} />
              </CButton>
            )}
            {Base.hasRights('View Performance Evaluations') && record.ratings !== null && (
              <CButton
                className="text-white btn-sm"
                color="success"
                shape="rounded-pill"
                onClick={() => onView(record.id,record.template_name)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}
            {Base.hasRights('Edit Performance Evaluations') &&
              record.approved_at === null &&
              record.recommended_at === null && record.ratings === null && record.submission_right !== 0 && (
                <CButton
                  className="text-white btn-sm"
                  color="primary"
                  shape="rounded-pill"
                  onClick={() => onEdit(record.id)}
                >
                  <CIcon icon={cilPencil} />
                </CButton>
              )}
            {Base.hasRights('Delete Performance Evaluations') &&
              record.approved_at === null &&
              record.recommended_at === null && (
                <CButton
                  className="text-white btn-sm"
                  shape="rounded-pill"
                  color="danger"
                  onClick={() => Base.deleteData('performance_evaluations', record.id, getData)}
                >
                  <CIcon icon={cilTrash} />
                </CButton>
              )}
          </>
        )
      },
    },
  ]

  const getPdfData = (id) => {
    wtApiCall(
      'performance_evaluations/' + id,
      {},
      'GET',
      (response) => {
        const { data } = response

        if (data.template_name === 'officerTemplate') {
          OfficerTemplatePDF(data)
        }
        if (data.template_name === 'staffOutletTemplate') {
          StaffOutletTemplatePDF(data)
        }
        if (data.template_name === 'staffTemplate') {
          StaffTemplatePDF(data)
        }
        if (data.template_name === 'cafeteriaStaffTemplate') {
          CafeteriaStaffTemplatePDF(data)
        }
        if (data.template_name === 'salesTemplate') {
          SalesTemplatePDF(data)
        }
        if (data.template_name === 'outletLabTemplate') {
          OutletLabTemplatePDF(data)
        }
        if (data.template_name === 'staffV2Template') {
          StaffV2TemplatePDF(data)
        }
        if (data.template_name === 'cafeteriaStaffV2Template') {
          CafeteriaStaffV2Template(data)
        }
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

  useEffect(() => {
    getData()
  }, [])

  return (
    <>
      {isAdding && !viewOnly && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          employee_id={employee_id}
          template={template}
        />
      )}

      {isAdding && viewOnly && (
        <ViewEvaluation
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          employee_id={employee_id}
          template={template}
        />
      )}

      {!isAdding && !viewOnly && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardBody>
                <h4>Employee Performance Evaluations</h4>
                <CRow>
                  <CCol md={12}>
                    <CButton
                      color="info"
                      className="text-white"
                      style={{ marginLeft: '82%' }}
                      onClick={PerformanceEvaluationGuidelinePDF}
                    >
                      Guidelines
                    </CButton>
                    {/* {Base.hasRights('Add Performance Evaluations') && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() => setIsAdding(true)}
                      >
                        Add New
                      </CButton>
                    )} */}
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
