import React from 'react'

export default function OutletLabTemplateView({
  viewOnly = false,
  ratingData,
  recommendedRatingData,
  approvedRatingData,
  recommendationRight,
  approvalRight,
}) {
  const getTotalRating = () => {
    const {
      job_understanding,
      devotion_to_duty,
      job_skills,
      successful_leads,
      attendance,
      dependability,
      attitude,
      maintenance_of_outlets,
      display_of_products,
      services,
      cooperation_with_colleagues,
      marketing_skills,
    } = ratingData

    let total =
      parseInt(job_understanding) +
      parseInt(devotion_to_duty) +
      parseInt(job_skills) +
      parseInt(successful_leads) +
      parseInt(attendance) +
      parseInt(dependability) +
      parseInt(attitude) +
      parseInt(maintenance_of_outlets) +
      parseInt(display_of_products) +
      parseInt(services) +
      parseInt(cooperation_with_colleagues) +
      parseInt(marketing_skills)
    return total
  }

  const getTotalRecommendedRating = () => {
    const {
      job_understanding,
      devotion_to_duty,
      job_skills,
      successful_leads,
      attendance,
      dependability,
      attitude,
      maintenance_of_outlets,
      display_of_products,
      services,
      cooperation_with_colleagues,
      marketing_skills,
    } = recommendedRatingData

    let total =
      parseInt(job_understanding) +
      parseInt(devotion_to_duty) +
      parseInt(job_skills) +
      parseInt(successful_leads) +
      parseInt(attendance) +
      parseInt(dependability) +
      parseInt(attitude) +
      parseInt(maintenance_of_outlets) +
      parseInt(display_of_products) +
      parseInt(services) +
      parseInt(cooperation_with_colleagues) +
      parseInt(marketing_skills)
    return total
  }
  const getTotalApprovedRating = () => {
    const {
      job_understanding,
      devotion_to_duty,
      job_skills,
      successful_leads,
      attendance,
      dependability,
      attitude,
      maintenance_of_outlets,
      display_of_products,
      services,
      cooperation_with_colleagues,
      marketing_skills,
    } = approvedRatingData

    let total =
      parseInt(job_understanding) +
      parseInt(devotion_to_duty) +
      parseInt(job_skills) +
      parseInt(successful_leads) +
      parseInt(attendance) +
      parseInt(dependability) +
      parseInt(attitude) +
      parseInt(maintenance_of_outlets) +
      parseInt(display_of_products) +
      parseInt(services) +
      parseInt(cooperation_with_colleagues) +
      parseInt(marketing_skills)
    return total
  }
  return (
    <>
      <div style={{ padding: '10px' }}>
        <table
          width="100%"
          className="table table-striped"
          style={{
            marginTop: '16px',
            borderCollapse: 'collapse',
            fontFamily: 'Arial, sans-serif',
          }}
        >
          <tbody>
            <tr>
              <th style={{ width: '40%' }}>Misc. Aspects</th>
              <th style={{ width: '20%' }}>Submitted Rating</th>
              <th style={{ width: '20%' }}>Reviewed Rating</th>
              <th style={{ width: '20%' }}>Approved Rating</th>
            </tr>
            <tr>
              <td>
                <strong>Job Understanding</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.job_understanding}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.job_understanding}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.job_understanding}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Devotion to Duty</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.devotion_to_duty}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.devotion_to_duty}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.devotion_to_duty}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Job Skills</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.job_skills}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.devotion_to_duty}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.devotion_to_duty}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Successful Leads / Orders</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.successful_leads}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.successful_leads}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.successful_leads}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Attendance</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.attendance}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.attendance}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.attendance}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Customer Services / Dependability</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.dependability}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.dependability}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.dependability}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Attitude</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.attitude}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.attitude}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.attitude}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Maintenance of Outlets</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.maintenance_of_outlets}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.maintenance_of_outlets}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.maintenance_of_outlets}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Display of Products</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.display_of_products}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.display_of_products}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.display_of_products}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Services</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.services}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.services}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.services}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Cooperation with colleagues & customers</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.cooperation_with_colleagues}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.cooperation_with_colleagues}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.cooperation_with_colleagues}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Sales & Marketing Skills</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.marketing_skills}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.marketing_skills}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.marketing_skills}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <b readOnly={viewOnly}>Overall Performance:</b>
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}> {getTotalRating()} / 120</td>
              <td style={{ color: 'green', fontWeight: 'bold' }}>
                {recommendationRight || approvalRight
                  ? recommendedRatingData !== null
                    ? getTotalRecommendedRating() + '/120'
                    : 'Pending'
                  : 'Access Denied'}
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}>
                {approvalRight
                  ? approvedRatingData !== null
                    ? getTotalApprovedRating() + '/120'
                    : 'Pending'
                  : 'Access Denied'}
              </td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}
