import React from 'react'

export default function OfficerTemplateView({
  viewOnly = false,
  ratingData,
  recommendedRatingData,
  approvedRatingData,
  recommendationRight,
  approvalRight
}) {
  const getTotalRating = () => {
    const {
      work_output,
      work_quality,
      emotional_stability,
      tolerance,
      reliability,
      judgement,
      written_expression,
      clarity_of_thoughts,
      ability,
      supervision_and_Guidance,
      relation_with_Superiors,
    } = ratingData

    let total =
      parseInt(work_output) +
      parseInt(work_quality) +
      parseInt(emotional_stability) +
      parseInt(tolerance) +
      parseInt(reliability) +
      parseInt(judgement) +
      parseInt(written_expression) +
      parseInt(clarity_of_thoughts) +
      parseInt(ability) +
      parseInt(supervision_and_Guidance) +
      parseInt(relation_with_Superiors)
    return total
  }

  const getTotalRecommendedRating = () => {
    const {
      work_output,
      work_quality,
      emotional_stability,
      tolerance,
      reliability,
      judgement,
      written_expression,
      clarity_of_thoughts,
      ability,
      supervision_and_Guidance,
      relation_with_Superiors,
    } = recommendedRatingData

    let total =
      parseInt(work_output) +
      parseInt(work_quality) +
      parseInt(emotional_stability) +
      parseInt(tolerance) +
      parseInt(reliability) +
      parseInt(judgement) +
      parseInt(written_expression) +
      parseInt(clarity_of_thoughts) +
      parseInt(ability) +
      parseInt(supervision_and_Guidance) +
      parseInt(relation_with_Superiors)
    return total
  }
  const getTotalApprovedRating = () => {
    const {
      work_output,
      work_quality,
      emotional_stability,
      tolerance,
      reliability,
      judgement,
      written_expression,
      clarity_of_thoughts,
      ability,
      supervision_and_Guidance,
      relation_with_Superiors,
    } = approvedRatingData

    let total =
      parseInt(work_output) +
      parseInt(work_quality) +
      parseInt(emotional_stability) +
      parseInt(tolerance) +
      parseInt(reliability) +
      parseInt(judgement) +
      parseInt(written_expression) +
      parseInt(clarity_of_thoughts) +
      parseInt(ability) +
      parseInt(supervision_and_Guidance) +
      parseInt(relation_with_Superiors)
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
                <strong>Work Output</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.work_output}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.work_output}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.work_output}/10` : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Work Quality</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.work_quality}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.work_quality}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.work_quality}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Emotional Stability in Pressure</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.emotional_stability}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.work_quality}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.work_quality}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Tolerance in Ambiguity</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.tolerance}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.tolerance}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.tolerance}/10` : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Reliability under pressure</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.reliability}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.reliability}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.reliability}/10` : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Workload VS Task Management</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.judgement}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.judgement}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.judgement}/10` : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Written Expression</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.written_expression}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.written_expression}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.written_expression}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Clarity of thoughts</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.clarity_of_thoughts}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.clarity_of_thoughts}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.clarity_of_thoughts}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Ability to Give & Take task</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.ability}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.ability}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.ability}/10` : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Supervision & Guidance</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.supervision_and_Guidance}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.supervision_and_Guidance}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.supervision_and_Guidance}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Relation with Superiors, Colleagues & Subordinates</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.relation_with_Superiors}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.relation_with_Superiors}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.relation_with_Superiors}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <b readOnly={viewOnly}>Overall Performance:</b>
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}> {getTotalRating()} / 110</td>
              <td style={{ color: 'green', fontWeight: 'bold' }}>
                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? getTotalRecommendedRating() + '/110' : 'Pending') : 'Access Denied'}
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}>
                {approvalRight ? (approvedRatingData !== null ? getTotalApprovedRating() + '/110' : 'Pending') : 'Access Denied'}
              </td>
              <td></td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}
