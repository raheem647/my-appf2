import { CButton, CCard, CCardBody, CCol, CRow, CCardHeader, CCardTitle } from '@coreui/react'
import React, { useEffect, useState } from 'react'
import { wtApiCall } from '../../helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from '../../helpers/commons/notifications'
import DataTable from '../../widgets/DataTables/DataTable'
import RowCount from '../../widgets/DataTables/RowCount'
import CIcon from '@coreui/icons-react'
import { cilCheck, cilFile, cilList, cilPencil } from '@coreui/icons'
import BaseListing from 'src/BaseListings'
import getColumnSearchProps from 'src/widgets/Filters/ColumnSearch'
import { wtGetDateMonthYearFormat, wtGetMonthNameYearFormat } from 'src/helpers/commons/moment'
import { Link, useNavigate, useSearchParams } from 'react-router-dom'
import RecommendationForm from './RecommendationForm'
import ApprovalForm from './ApprovalForm'
import ViewEvaluation from '../EmployeePerformanceEvaluation/view'
import StaffTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/StaffTemplatePDF'
import SalesTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/SalesTemplatePDF'
import CafeteriaStaffTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/CafeteriaStaffTemplatePDF'
import StaffOutletTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/StaffOutletTemplatePDF'
import OfficerTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/OfficerTemplatePDF'
import PerformanceEvaluationGuidelinePDF from 'src/PDF/PerformanceEvaluationGuidelinePDF'
import OutletLabTemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/OutletLabTemplatePDF'
import Form from '../EmployeePerformanceEvaluation/Form'
import StaffV2TemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/StaffV2TemplatePDF'
import CafeteriaStaffV2TemplatePDF from 'src/PDF/PerformanceEvaluationsPDF/CafeteriaStaffV2TemplatePDF'

export default function PerformanceEvaluations() {
  const Base = new BaseListing()
  const [searchParams] = useSearchParams()
  const evaluationStatus = searchParams.get('status')
  const [isLoading, setIsLoading] = useState(true)
  const [data, setData] = useState([])
  const [filterEvaluationDate, setFilterEvaluationDate] = useState('')
  const [filterTotalRatings, setFilterTotalRatings] = useState('')
  const [filterFileNo, setFilterFileNo] = useState('')
  const [filterRecommendationStatus, setFilterRecommendationStatus] = useState('')
  const [filterApprovalStatus, setFilterApprovalStatus] = useState('')
  const [filterEmployeeName, setFilterEmployeeName] = useState('')
  const [editId, setEditId] = useState(0)
  const [displayFromCount, setDisplayFromCount] = useState(0)
  const [displayToCount, setDisplayToCount] = useState(0)
  const [totalRecords, setTotalRecords] = useState(0)
  const [employeeId, setEmployeeId] = useState(0)
  const [pageSize, setPageSize] = useState(10)
  const [currentPage, setCurrentPage] = useState(1)
  const [viewOnly, setViewOnly] = useState(false)
  const [recommendationForm, setRecommendationForm] = useState(false)
  const [evaluationFrom, setEvaluationFrom] = useState(false)
  const [approvalForm, setApprovalForm] = useState(false)
  const [template, setTemplate] = useState('')
  const [selectedRowKeys, setSelectedRowKeys] = useState([])
  const navigate = useNavigate()

  const onClose = () => {
    setRecommendationForm(false)
    setApprovalForm(false)
    setViewOnly(false)
    setEvaluationFrom(false)
    setEmployeeId(0)
    setEditId(0)
    getData()
  }

  const onView = (editId, template) => {
    setEditId(editId)
    setViewOnly(true)
    setTemplate(template)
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
        personal_file_no: filterFileNo,
        created_at: filterEvaluationDate,
        total_ratings: filterTotalRatings,
        recommended_at: filterRecommendationStatus,
        approved_at: filterApprovalStatus,
        employee_name: filterEmployeeName,
        status: evaluationStatus ? evaluationStatus : '',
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
      key: 'personal_file_no',
      title: () => {
        return (
          <div>
            File No.
            {filterFileNo && (
              <>
                <br></br>
                <span style={{ color: 'blue' }}>
                  Filtering:<span style={{ color: 'green' }}>"{filterFileNo}"</span>
                </span>
              </>
            )}
          </div>
        )
      },
      dataIndex: 'personal_file_no',
      render: (text, record) => (
        <Link to={`/employee-profile?id=${record.employee.id}&tab=emp_evaluation`}>
          {record.employee.personal_file_no}
        </Link>
      ),
      ...getColumnSearchProps('personal_file_no', filterFileNo, setFilterFileNo, getData),
    },

    {
      key: 'full_name',
      title: () => {
        return (
          <div>
            Employee Name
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
      dataIndex: 'full_name',
      render: (text, record) => (
        <Link to={`/employee-profile?id=${record.employee_id}&tab=emp_evaluation`}>
          {record.employee.full_name}
        </Link>
      ),
      ...getColumnSearchProps('full_name', filterEmployeeName, setFilterEmployeeName, getData),
    },

    {
      key: 'designation',
      title: () => {
        return (
          <div>
            Designation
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
      dataIndex: 'designation',
      render: (text, record) => record.employee.designation.name,
      ...getColumnSearchProps('designation', filterEmployeeName, setFilterEmployeeName, getData),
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
            Total Ratings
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
      render: (text, record) => {
        if (record.ratings !== null) {
          return (
            <span style={{ color: record.ratings !== null ? 'blue' : 'red' }}>
              {record.ratings !== null
                ? `${text}/${record.max_rating} by ${record.created_by.name}`
                : 'Pending'}
            </span>
          )
        } else if (record.ratings === null && record.submission_right === 0) {
          return '-'
        } else if (record.ratings === null && record.submission_right !== 0) {
          return (
            <CButton
              className="text-white btn-sm"
              color="primary"
              shape="rounded-pill"
              onClick={() => handleEvaluation(record.id, record.template_name, record.employee_id)}
            >
              <CIcon icon={cilPencil} />
            </CButton>
          )
        }
      },
      ...getColumnSearchProps('total_ratings', filterTotalRatings, setFilterTotalRatings, getData),
    },

    {
      key: 'recommended_rating',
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
      dataIndex: 'recommended_rating',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'recommended_rating',
        filterRecommendationStatus,
        setFilterRecommendationStatus,
        getData,
      ),
      render: (text, record) => {
        if (
          record.recommended_at === null &&
          record.recommendation_right &&
          record.ratings !== null
        ) {
          return (
            <>
              {Base.hasRights('Recommend Performance Evaluations') && (
                <CButton
                  className="text-white btn-sm"
                  color="primary"
                  shape="rounded-pill"
                  onClick={() => handleRecommendation(record.id, record.template_name)}
                >
                  <CIcon icon={cilPencil} />
                </CButton>
              )}
            </>
          )
        } else if (
          record.recommended_at === null &&
          record.recommendation_right &&
          record.ratings === null
        ) {
          return <span style={{ color: 'Blue' }}>Pending</span>
        } else if (!record.recommendation_right && record.approval_right) {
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
        } else {
          if (record.recommendation_right) {
            return (
              <span style={{ color: 'blue' }}>
                {record.recommended_total_ratings}/{record.max_rating} <br />
                by {record.recommended_by.name}
              </span>
            )
          } else {
            return <span style={{ color: 'red' }}>Access Denied</span>
          }
        }
      },
    },
    {
      key: 'approved_at',
      title: () => {
        return (
          <div>
            Approved Rating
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
      dataIndex: 'approved_at',
      sorter: true,
      sortDirections: ['ascend', 'descend'],
      ...getColumnSearchProps(
        'approved_at',
        filterApprovalStatus,
        setFilterApprovalStatus,
        getData,
      ),
      render: (text, record) => {
        if (
          record.approved_at === null &&
          record.recommended_at === null &&
          record.approval_right
        ) {
          return 'Pending'
        } else if (
          record.approved_at === null &&
          record.recommended_at !== null &&
          record.approval_right
        ) {
          return (
            <>
              {Base.hasRights('Approve Performance Evaluations') && (
                <CButton
                  className="text-white btn-sm"
                  color="primary"
                  shape="rounded-pill"
                  onClick={() => handleApproval(record.id, record.template_name)}
                >
                  <CIcon icon={cilPencil} />
                </CButton>
              )}
            </>
          )
        } else {
          if (record.approval_right) {
            return (
              <span style={{ color: 'green' }}>
                {record.approved_total_ratings}/{record.max_rating}
                <br />
                by {record.approved_by.name}
              </span>
            )
          } else {
            return <span style={{ color: 'red' }}>Access Denied</span>
          }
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
                onClick={() => onView(record.id, record.template_name)}
              >
                <CIcon icon={cilList} />
              </CButton>
            )}

            {Base.hasRights('Recommend Performance Evaluations') &&
              record.approved_at === null &&
              record.recommended_at === null &&
              record.ratings !== null &&
              record.recommendation_right !== 0 && (
                <CButton
                  className="text-white btn-sm"
                  color="success"
                  shape="rounded-pill"
                  onClick={() => handlePerformanceAction(record.id, 'copyRecommend')}
                  title="Recommend Evaluation"
                >
                  <CIcon icon={cilCheck} />
                </CButton>
              )}

            {Base.hasRights('Approve Performance Evaluations') &&
              record.approved_at === null &&
              record.recommended_at !== null &&
              record.approval_right !== 0 && (
                <CButton
                  className="text-white btn-sm"
                  color="success"
                  shape="rounded-pill"
                  onClick={() => handlePerformanceAction(record.id, 'copyApproval')}
                  title="Approve Evaluation"
                >
                  <CIcon icon={cilCheck} />
                </CButton>
              )}

            {/* {Base.hasRights('Edit Performance Evaluations') && record.approved_at===null && record.recommended_at===null && (
              <CButton
                className="text-white btn-sm"
                color="primary"
                shape="rounded-pill"
                onClick={() => onEdit(record.id)}
              >
                <CIcon icon={cilPencil} />
              </CButton>
            )}
            {Base.hasRights('Delete Performance Evaluations') && record.approved_at===null && record.recommended_at===null && (
              <CButton
                className="text-white btn-sm"
                shape="rounded-pill"
                color="danger"
                onClick={() => Base.deleteData('performance_evaluations', record.id, getData)}
              >
                <CIcon icon={cilTrash} />
              </CButton>
            )} */}
          </>
        )
      },
    },
  ]

  const handleEvaluation = (id, templateName, employee_id) => {
    setEditId(id)
    setTemplate(templateName)
    setEmployeeId(employee_id)
    setEvaluationFrom(true)
  }

  const handleRecommendation = (id, templateName) => {
    setEditId(id)
    setTemplate(templateName)
    setRecommendationForm(true)
  }

  const handleApproval = (id, templateName) => {
    setEditId(id)
    setTemplate(templateName)
    setApprovalForm(true)
  }

  const handlePerformanceAction = (id, action, data = null) => {
    wtApiCall(
      'performance_evaluations/' + id,
      {
        action: action,
        data: data,
      },
      'PUT',
      (response) => {
        lzNotifySuccessMessage(response.data)
        getData()
      },
      (error) => {
        lzNotifyErrorMessageFromResult(error)
      },
    )
  }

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
        if (data.template_name === 'staffV2Template') {
          StaffV2TemplatePDF(data)
        }
        if (data.template_name === 'cafeteriaStaffTemplate') {
          CafeteriaStaffTemplatePDF(data)
        }
        if (data.template_name === 'cafeteriaStaffV2Template') {
          CafeteriaStaffV2TemplatePDF(data)
        }
        if (data.template_name === 'salesTemplate') {
          SalesTemplatePDF(data)
        }
        if (data.template_name === 'outletLabTemplate') {
          OutletLabTemplatePDF(data)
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

  const onSelectChange = (newSelectedRowKeys) => {
    console.log('selectedRowKeys changed: ', newSelectedRowKeys)
    setSelectedRowKeys(newSelectedRowKeys)
  }

  const rowSelection = {
    selectedRowKeys,
    onChange: onSelectChange,
    getCheckboxProps: (record) => {
      if (
        !record.approval_right ||
        record.ratings === null ||
        record.recommended_ratings === null ||
        record.approved_ratings !== null
      ) {
        return { disabled: true }
      }
    },
  }

  return (
    <>
      {recommendationForm && (
        <RecommendationForm
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          template={template}
        />
      )}

      {approvalForm && (
        <ApprovalForm
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          template={template}
        />
      )}

      {evaluationFrom && (
        <Form
          onClose={() => onClose()}
          editId={editId}
          viewOnly={viewOnly}
          employee_id={employeeId}
          template={template}
        />
      )}

      {viewOnly && <ViewEvaluation onClose={() => onClose()} editId={editId} template={template} />}

      {!recommendationForm && !approvalForm && !evaluationFrom && !viewOnly && (
        <CRow>
          <CCol md="12">
            <CCard className="card-dark">
              <CCardHeader style={{ backgroundColor: '#3c4b64' }}>
                <CCardTitle className="text-white">
                  Employee Performance Evaluation Details
                </CCardTitle>
              </CCardHeader>
              <CCardBody>
                <CRow>
                  <CCol md={12}>
                    {Base.hasRights('Approve Performance Evaluations') && (
                      <CButton
                        color="success"
                        className="text-white"
                        style={{ float: 'right' }}
                        onClick={() =>
                          handlePerformanceAction(1, 'approveSelected', selectedRowKeys)
                        }
                      >
                        Approve Selected
                      </CButton>
                    )}
                    <CButton
                      color="info"
                      className="text-white"
                      style={{ float: 'right', marginRight: '1%' }}
                      onClick={PerformanceEvaluationGuidelinePDF}
                    >
                      Guidelines
                    </CButton>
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
                  rowSelection={rowSelection}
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
