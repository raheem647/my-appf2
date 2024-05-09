import React from 'react'

export default function CafeteriaStaffV2TemplateView({
  viewOnly = false,
  ratingData,
  recommendedRatingData,
  approvedRatingData,
  recommendationRight,
  approvalRight,
}) {
  const getTotalRating = () => {
    const {
      punctuality_attendance_and_time_keeping,
      devotion_to_duty,
      team_spirit,
      appearance,
      effective_at_time,
      follows_food_guidelines,
      communication,
      alertness_and_intelligence,
      behaviour_with_colleagues,
      knowledge_of_work,
    } = ratingData

    let total =
      parseInt(punctuality_attendance_and_time_keeping) +
      parseInt(devotion_to_duty) +
      parseInt(team_spirit) +
      parseInt(appearance) +
      parseInt(effective_at_time) +
      parseInt(follows_food_guidelines) +
      parseInt(communication) +
      parseInt(alertness_and_intelligence) +
      parseInt(behaviour_with_colleagues) +
      parseInt(knowledge_of_work)
    return total
  }

  const getTotalRecommendedRating = () => {
    const {
      punctuality_attendance_and_time_keeping,
      devotion_to_duty,
      team_spirit,
      appearance,
      effective_at_time,
      follows_food_guidelines,
      communication,
      alertness_and_intelligence,
      behaviour_with_colleagues,
      knowledge_of_work,
    } = recommendedRatingData

    let total =
      parseInt(punctuality_attendance_and_time_keeping) +
      parseInt(devotion_to_duty) +
      parseInt(team_spirit) +
      parseInt(appearance) +
      parseInt(effective_at_time) +
      parseInt(follows_food_guidelines) +
      parseInt(communication) +
      parseInt(alertness_and_intelligence) +
      parseInt(behaviour_with_colleagues) +
      parseInt(knowledge_of_work)
    return total
  }
  const getTotalApprovedRating = () => {
    const {
      punctuality_attendance_and_time_keeping,
      devotion_to_duty,
      team_spirit,
      appearance,
      effective_at_time,
      follows_food_guidelines,
      communication,
      alertness_and_intelligence,
      behaviour_with_colleagues,
      knowledge_of_work,
    } = approvedRatingData

    let total =
      parseInt(punctuality_attendance_and_time_keeping) +
      parseInt(devotion_to_duty) +
      parseInt(team_spirit) +
      parseInt(appearance) +
      parseInt(effective_at_time) +
      parseInt(follows_food_guidelines) +
      parseInt(communication) +
      parseInt(alertness_and_intelligence) +
      parseInt(behaviour_with_colleagues) +
      parseInt(knowledge_of_work)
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
                <strong>Punctuality / Attendance & Time Keeping</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null
                    ? `${ratingData.punctuality_attendance_and_time_keeping}/10`
                    : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.punctuality_attendance_and_time_keeping}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.punctuality_attendance_and_time_keeping}/10`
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
                <strong>Team Spirit</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.team_spirit}/10` : ''}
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
                <strong>Personal Appearance</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.appearance}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.appearance}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.appearance}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Effective at Time Management</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.effective_at_time}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.effective_at_time}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.effective_at_time}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>The Employees Follows Food Guidelines</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.follows_food_guidelines}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.follows_food_guidelines}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.follows_food_guidelines}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Good at Communication</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.communication}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.communication}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.communication}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Mental Alertness & Intelligence</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.alertness_and_intelligence}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.alertness_and_intelligence}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.alertness_and_intelligence}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Behaviour with Colleagues / Employees</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.behaviour_with_colleagues}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.behaviour_with_colleagues}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.behaviour_with_colleagues}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Knowledge of work</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.knowledge_of_work}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight
                    ? recommendedRatingData !== null
                      ? `${recommendedRatingData.knowledge_of_work}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight
                    ? approvedRatingData !== null
                      ? `${approvedRatingData.knowledge_of_work}/10`
                      : 'Pending'
                    : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <b readOnly={viewOnly}>Overall Performance:</b>
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}> {getTotalRating()} / 100</td>
              <td style={{ color: 'green', fontWeight: 'bold' }}>
                {recommendedRatingData !== null ? getTotalRecommendedRating() + '/100' : 'Pending'}
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}>
                {approvalRight
                  ? approvedRatingData !== null
                    ? getTotalApprovedRating() + '/100'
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
