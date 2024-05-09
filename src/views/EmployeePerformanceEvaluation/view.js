import React, { useEffect, useState } from 'react'
import SalesTemplateView from './viewTable/salesTemplateView'
import { CButton, CCard, CCardBody, CCol, CForm, CRow } from '@coreui/react'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import { lzNotifyErrorMessageFromResult } from 'src/helpers/commons/notifications'
import StaffTemplateView from './viewTable/StaffTemplateView'
import Loading from 'src/helpers/commons/loader'
import StaffOutletTemplateView from './viewTable/OfficerTemplateView'
import OfficerTemplateView from './viewTable/OfficerTemplateView'
import CafeteriaStaffTemplateView from './viewTable/CafeteriaStaffTemplateView'
import { wtGetMonthNameDateYearFormat } from 'src/helpers/commons/moment'
import OutletLabTemplateView from './viewTable/OutletLabTemplateView'
import CafeteriaStaffV2TemplateView from './viewTable/CafeteriaStaffV2TemplateView'
import StaffV2TemplateView from './viewTable/StaffV2TemplateView'

export default function ViewEvaluation({ template, onClose, editId }) {
  const [record, setRecord] = useState(null)
  const [isLoading, setIsLoading] = useState(true)
  const [ratingData, setRatingData] = useState(null)
  const [approvedRatingData, setApprovedRatingData] = useState(null)
  const [recommendedRatingData, setRecommendedRatingData] = useState(null)
  const [salesTemplate, setSalesTemplate] = useState({
    written_expression: 0,
    output_of_work: 0,
    responsibility: 0,
    sales_target: 0,
    targets_achieved: 0,
    sales_growth: 0,
    order_confirmed: 0,
    monthly_calls: 0,
    cases_processed: 0,
    quotations_served: 0,
    lost_sales: 0,
    monthly_attendance: 0,
  })

  const [staffTemplate, setStaffTemplate] = useState({
    punctuality: 0,
    devotion_to_duty: 0,
    team_spirit: 0,
    appearance_and_bearing: 0,
    responsibility_and_initiative: 0,
    organizing_ability: 0,
    reliability: 0,
    alertness_and_intelligence: 0,
    behaviour_with_colleagues: 0,
    attendance_and_time_keeping: 0,
    knowledge_of_work: 0,
  })

  const [staffV2Template, setStaffV2Template] = useState({
    punctuality_attendance_and_time_keeping: 0,
    devotion_to_duty: 0,
    team_spirit: 0,
    appearance_and_bearing: 0,
    responsibility_and_initiative: 0,
    organizing_ability: 0,
    reliability: 0,
    alertness_and_intelligence: 0,
    behaviour_with_colleagues: 0,
    knowledge_of_work: 0,
  })

  const [staffOutletTemplate, setStaffOutletTemplate] = useState({
    punctuality: 0,
    devotion_to_duty: 0,
    team_spirit: 0,
    client_handling: 0,
    successful_leads: 0,
    complaint_handling: 0,
    customer_services: 0,
    maintaining_of_record: 0,
    maintenance_of_outlets: 0,
    display_of_products: 0,
  })

  const [cafeteriaStaffTemplate, setCafeteriaStaffTemplate] = useState({
    punctuality: 0,
    devotion_to_duty: 0,
    team_spirit: 0,
    appearance: 0,
    effective_at_time: 0,
    follows_food_guidelines: 0,
    communication: 0,
    alertness_and_intelligence: 0,
    behaviour_with_colleagues: 0,
    attendance_and_time_keeping: 0,
    knowledge_of_work: 0,
  })

  const [cafeteriaStaffV2Template, setCafeteriaStaffV2Template] = useState({
    punctuality_attendance_and_time_keeping: 0,
    devotion_to_duty: 0,
    team_spirit: 0,
    appearance: 0,
    effective_at_time: 0,
    follows_food_guidelines: 0,
    communication: 0,
    alertness_and_intelligence: 0,
    behaviour_with_colleagues: 0,
    knowledge_of_work: 0,
  })

  const [officerTemplate, setOfficerTemplate] = useState({
    work_output: 0,
    work_quality: 0,
    emotional_stability: 0,
    tolerance: 0,
    reliability: 0,
    judgement: 0,
    written_expression: 0,
    clarity_of_thoughts: 0,
    ability: 0,
    supervision_and_Guidance: 0,
    relation_with_Superiors: 0,
  })

  const [outletLabTemplate, setOutletLabTemplate] = useState({
    job_understanding: 0,
    devotion_to_duty: 0,
    job_skills: 0,
    successful_leads: 0,
    attendance: 0,
    dependability: 0,
    attitude: 0,
    maintenance_of_outlets: 0,
    display_of_products: 0,
    services: 0,
    cooperation_with_colleagues: 0,
    marketing_skills: 0,
  })

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'performance_evaluations/' + editId,
        {},
        'get',
        (response) => {
          const { data } = response
          const ratings = JSON.parse(data.ratings)
          const recommended_ratings = JSON.parse(data.recommended_ratings)
          const approved_ratings = JSON.parse(data.approved_ratings)
          setRecord(data)
          setRatingData(ratings)
          setRecommendedRatingData(recommended_ratings)
          setApprovedRatingData(approved_ratings)

          setIsLoading(false)
        },
        (error) => {
          lzNotifyErrorMessageFromResult(error)
        },
      )
    } else {
      setIsLoading(false)
    }
  }

  useEffect(() => {
    getData()
  }, [])

  if (isLoading) {
    return Loading
  }
  return (
    <>
      <CRow>
        <CCol md={12}>
          <CCard className="card-dark">
            <CCardBody>
              <h4> Monthly Performence Evaluation</h4>
              <CButton className="btn-sm" color="warning" onClick={() => onClose()}>
                <i className="fa fa-arrow-left"></i> Back
              </CButton>
              <br />
              <br />
              <CRow>
                <CCol md={3}>
                  <label htmlFor="">
                    <strong>Employee Name:</strong>{' '}
                    <span style={{ color: 'blue' }}>{record.employee.full_name}</span>{' '}
                  </label>
                </CCol>
                <CCol md={3}>
                  <label htmlFor="">
                    <strong>File No:</strong>{' '}
                    <span style={{ color: 'blue' }}>{record.employee.personal_file_no}</span>{' '}
                  </label>
                </CCol>
                <CCol md={3}>
                  <label htmlFor="">
                    <strong>Department:</strong>{' '}
                    <span style={{ color: 'blue' }}>{record.employee.department.name}</span>{' '}
                  </label>
                </CCol>
                <CCol md={3}>
                  <label htmlFor="">
                    <strong>Designation:</strong>{' '}
                    <span style={{ color: 'blue' }}>{record.employee.designation.name}</span>{' '}
                  </label>
                </CCol>
              </CRow>
              <CForm>
                {template === 'salesTemplate' && (
                  <SalesTemplateView
                    ratingData={ratingData}
                    recommendedRatingData={recommendedRatingData}
                    approvedRatingData={approvedRatingData}
                    recommendationRight={record.recommendation_right}
                    approvalRight={record.approval_right}
                  />
                )}
                {template === 'staffTemplate' && (
                  <StaffTemplateView
                    ratingData={ratingData}
                    recommendedRatingData={recommendedRatingData}
                    approvedRatingData={approvedRatingData}
                    recommendationRight={record.recommendation_right}
                    approvalRight={record.approval_right}
                  />
                )}
                {template === 'staffV2Template' && (
                  <StaffV2TemplateView
                    ratingData={ratingData}
                    recommendedRatingData={recommendedRatingData}
                    approvedRatingData={approvedRatingData}
                    recommendationRight={record.recommendation_right}
                    approvalRight={record.approval_right}
                  />
                )}
                {template === 'staffOutletTemplate' && (
                  <StaffOutletTemplateView
                    ratingData={ratingData}
                    recommendedRatingData={recommendedRatingData}
                    approvedRatingData={approvedRatingData}
                    recommendationRight={record.recommendation_right}
                    approvalRight={record.approval_right}
                  />
                )}
                {template === 'officerTemplate' && (
                  <OfficerTemplateView
                    ratingData={ratingData}
                    recommendedRatingData={recommendedRatingData}
                    approvedRatingData={approvedRatingData}
                    recommendationRight={record.recommendation_right}
                    approvalRight={record.approval_right}
                  />
                )}
                {template === 'cafeteriaStaffTemplate' && (
                  <CafeteriaStaffTemplateView
                    ratingData={ratingData}
                    recommendedRatingData={recommendedRatingData}
                    approvedRatingData={approvedRatingData}
                    recommendationRight={record.recommendation_right}
                    approvalRight={record.approval_right}
                  />
                )}
                {template === 'cafeteriaStaffV2Template' && (
                  <CafeteriaStaffV2TemplateView
                    ratingData={ratingData}
                    recommendedRatingData={recommendedRatingData}
                    approvedRatingData={approvedRatingData}
                    recommendationRight={record.recommendation_right}
                    approvalRight={record.approval_right}
                  />
                )}
                {template === 'outletLabTemplate' && (
                  <OutletLabTemplateView
                    ratingData={ratingData}
                    recommendedRatingData={recommendedRatingData}
                    approvedRatingData={approvedRatingData}
                    recommendationRight={record.recommendation_right}
                    approvalRight={record.approval_right}
                  />
                )}
              </CForm>

              <CRow>
                <CCol md={4}>
                  <label htmlFor="">
                    <strong>Submitted By:</strong> <span>{record.created_by.name}</span>{' '}
                  </label>
                </CCol>
                <CCol md={4}>
                  <label htmlFor="">
                    <strong>Submitted At:</strong>{' '}
                    <span>{wtGetMonthNameDateYearFormat(record.created_at)}</span>{' '}
                  </label>
                </CCol>
                <CCol md={4}>
                  <label htmlFor="">
                    <strong>Remarks:</strong> <span>{record.remarks}</span>{' '}
                  </label>
                </CCol>
                <CCol md={4}>
                  <label htmlFor="">
                    <strong>Achievements:</strong> <span>{record.achievements ? record.achievements : '-'}</span>{' '}
                  </label>
                </CCol>
              </CRow>
              <br></br>
              {record.recommended_at !== null && (
                <CRow>
                  <CCol md={4}>
                    <label htmlFor="">
                      <strong>Recommended By:</strong> <span>{record.recommended_by.name}</span>{' '}
                    </label>
                  </CCol>
                  <CCol md={4}>
                    <label htmlFor="">
                      <strong>Recommended At:</strong>{' '}
                      <span>{wtGetMonthNameDateYearFormat(record.recommended_at)}</span>{' '}
                    </label>
                  </CCol>
                  <CCol md={4}>
                    <label htmlFor="">
                      <strong>Remarks:</strong> <span>{record.recommended_remarks}</span>{' '}
                    </label>
                  </CCol>
                </CRow>
              )}
              <br />
              {record.approved_at !== null && (
                <CRow>
                  <CCol md={4}>
                    <label htmlFor="">
                      <strong>Approved By:</strong> <span>{record.approved_by.name}</span>{' '}
                    </label>
                  </CCol>
                  <CCol md={4}>
                    <label htmlFor="">
                      <strong>Approved At:</strong>{' '}
                      <span>{wtGetMonthNameDateYearFormat(record.approved_at)}</span>{' '}
                    </label>
                  </CCol>
                  <CCol md={4}>
                    <label htmlFor="">
                      <strong>Remarks:</strong> <span>{record.approved_remarks}</span>{' '}
                    </label>
                  </CCol>
                </CRow>
              )}
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
