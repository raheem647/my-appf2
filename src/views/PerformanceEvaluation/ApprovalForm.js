import React, { useEffect, useState } from 'react'
import { CButton, CCard, CCardBody, CCol, CForm, CRow } from '@coreui/react'
import SalesTemplate from './ApprovalFormTemplates/SalesTemplate'
import { wtApiCall } from 'src/helpers/commons/ApiWrapper'
import {
  lzNotifyErrorMessageFromResult,
  lzNotifySuccessMessage,
} from 'src/helpers/commons/notifications'
import StaffTemplate from './ApprovalFormTemplates/StaffTemplate'
import StaffOutletTemplate from './ApprovalFormTemplates/StaffOutletTemplate'
import CafeteriaStaffTemplate from './ApprovalFormTemplates/CafeteriaStaffTemplate'
import OfficerTemplate from './ApprovalFormTemplates/OfficerTemplate'
import Loading from 'src/helpers/commons/loader'
import OutletLabTemplate from './ApprovalFormTemplates/OutletLabTemplate'
import StaffV2Template from './ApprovalFormTemplates/StaffV2Template'
import CafeteriaStaffV2Template from './ApprovalFormTemplates/CafeteriaStaffV2Template'

export default function ApprovalForm({ template, onClose, editId }) {
  const [remarks, setRemarks] = useState('')
  const [isDisabled, setIsDisabled] = useState(false)
  const [viewOnly, setViewOnly] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [submittedRating, setSubmittedRating] = useState(null)
  const [recommendedRatings, setRecommendedRatings] = useState(null)
  const [record, setRecord] = useState(null)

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

  const onChange = (key, value) => {
    setSalesTemplate({ ...salesTemplate, [key]: value })
    setStaffTemplate({ ...staffTemplate, [key]: value })
    setStaffV2Template({ ...staffV2Template, [key]: value })
    setStaffOutletTemplate({ ...staffOutletTemplate, [key]: value })
    setCafeteriaStaffTemplate({ ...cafeteriaStaffTemplate, [key]: value })
    setCafeteriaStaffV2Template({ ...cafeteriaStaffV2Template, [key]: value })
    setOfficerTemplate({ ...officerTemplate, [key]: value })
    setOutletLabTemplate({ ...outletLabTemplate, [key]: value })
  }

  const getData = () => {
    if (editId !== 0) {
      wtApiCall(
        'performance_evaluations/' + editId,
        {},
        'get',
        (response) => {
          const { data } = response
          setRecord(data)
          const ratings = JSON.parse(data.ratings)
          const recommended_ratings = JSON.parse(data.recommended_ratings)
          setSubmittedRating(ratings)
          setRecommendedRatings(recommended_ratings)
          if (template === 'salesTemplate') {
            setSalesTemplate({ ...salesTemplate, ...ratings })
          }
          if (template === 'staffTemplate') {
            setStaffTemplate({ ...staffTemplate, ...ratings })
          }
          if (template === 'staffV2Template') {
            setStaffV2Template({ ...staffV2Template, ...ratings })
          }
          if (template === 'staffOutletTemplate') {
            setStaffOutletTemplate({ ...staffOutletTemplate, ...ratings })
          }
          if (template === 'cafeteriaStaffTemplate') {
            setCafeteriaStaffTemplate({ ...cafeteriaStaffTemplate, ...ratings })
          }
          if (template === 'cafeteriaStaffV2Template') {
            setCafeteriaStaffV2Template({
              ...cafeteriaStaffV2Template,
              ...ratings,
            })
          }
          if (template === 'officerTemplate') {
            setOfficerTemplate({ ...officerTemplate, ...ratings })
          }
          if (template === 'outletLabTemplate') {
            setOutletLabTemplate({ ...outletLabTemplate, ...ratings })
          }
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

  const save = () => {
    let ratingFactors
    if (template === 'salesTemplate') {
      ratingFactors = salesTemplate
    }
    if (template === 'staffTemplate') {
      ratingFactors = staffTemplate
    }
    if (template === 'staffV2Template') {
      ratingFactors = staffV2Template
    }
    if (template === 'staffOutletTemplate') {
      ratingFactors = staffOutletTemplate
    }
    if (template === 'cafeteriaStaffTemplate') {
      ratingFactors = cafeteriaStaffTemplate
    }
    if (template === 'cafeteriaStaffV2Template') {
      ratingFactors = cafeteriaStaffV2Template
    }
    if (template === 'officerTemplate') {
      ratingFactors = officerTemplate
    }
    if (template === 'outletLabTemplate') {
      ratingFactors = outletLabTemplate
    }

    setIsDisabled(true)
    wtApiCall(
      'performance_evaluations/' + editId,
      {
        ratings: JSON.stringify(ratingFactors),
        remarks: remarks,
        action: 'approval',
      },
      'put',
      (response) => {
        setIsDisabled(false)
        lzNotifySuccessMessage(response.data)
        onClose()
      },
      (error) => {
        setIsDisabled(false)
        lzNotifyErrorMessageFromResult(error)
        if (error.hasOwnProperty('errors')) {
          setErrors(error.errors)
        }
      },
    )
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
              <h4> Approve Perfomence Evaluation</h4>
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
                  <SalesTemplate
                    ratingData={salesTemplate}
                    setRatingData={setSalesTemplate}
                    onChange={onChange}
                    submittedRating={submittedRating}
                    recommendedRatings={recommendedRatings}
                  />
                )}
                {template === 'staffTemplate' && (
                  <StaffTemplate
                    ratingData={staffTemplate}
                    setRatingData={setStaffTemplate}
                    onChange={onChange}
                    submittedRating={submittedRating}
                    recommendedRatings={recommendedRatings}
                  />
                )}
                {template === 'staffV2Template' && (
                  <StaffV2Template
                    ratingData={staffV2Template}
                    setRatingData={setStaffV2Template}
                    onChange={onChange}
                    submittedRating={submittedRating}
                    recommendedRatings={recommendedRatings}
                  />
                )}
                {template === 'staffOutletTemplate' && (
                  <StaffOutletTemplate
                    ratingData={staffOutletTemplate}
                    setRatingData={setStaffOutletTemplate}
                    onChange={onChange}
                    submittedRating={submittedRating}
                    recommendedRatings={recommendedRatings}
                  />
                )}
                {template === 'cafeteriaStaffTemplate' && (
                  <CafeteriaStaffTemplate
                    ratingData={cafeteriaStaffTemplate}
                    setRatingData={setCafeteriaStaffTemplate}
                    onChange={onChange}
                    submittedRating={submittedRating}
                    recommendedRatings={recommendedRatings}
                  />
                )}
                {template === 'cafeteriaStaffV2Template' && (
                  <CafeteriaStaffV2Template
                    ratingData={cafeteriaStaffV2Template}
                    setRatingData={setCafeteriaStaffV2Template}
                    onChange={onChange}
                    submittedRating={submittedRating}
                    recommendedRatings={recommendedRatings}
                  />
                )}
                {template === 'officerTemplate' && (
                  <OfficerTemplate
                    ratingData={officerTemplate}
                    setRatingData={setOfficerTemplate}
                    onChange={onChange}
                    submittedRating={submittedRating}
                    recommendedRatings={recommendedRatings}
                  />
                )}
                {template === 'outletLabTemplate' && (
                  <OutletLabTemplate
                    ratingData={outletLabTemplate}
                    setRatingData={setOutletLabTemplate}
                    onChange={onChange}
                    submittedRating={submittedRating}
                    recommendedRatings={recommendedRatings}
                  />
                )}
                <span>
                  <b>Remarks</b>
                </span>
                <textarea
                  className="form-control"
                  style={{ resize: 'none' }}
                  onChange={(event) => setRemarks(event.target.value)}
                  readOnly={viewOnly}
                  value={remarks}
                />
                <br></br>
                {!viewOnly && (
                  <CButton
                    color="primary"
                    style={{ float: 'right' }}
                    onClick={() => save()}
                    disabled={isDisabled}
                  >
                    Save
                  </CButton>
                )}
              </CForm>
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}
