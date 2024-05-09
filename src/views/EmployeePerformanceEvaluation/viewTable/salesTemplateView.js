import React from 'react'

export default function SalesTemplateView({
  viewOnly = false,
  ratingData,
  recommendedRatingData,
  approvedRatingData,
  recommendationRight,
  approvalRight
}) {
  const getTotalRating = () => {
    const {
      written_expression,
      output_of_work,
      responsibility,
      sales_target,
      targets_achieved,
      sales_growth,
      order_confirmed,
      monthly_calls,
      cases_processed,
      quotations_served,
      lost_sales,
      monthly_attendance,
    } = ratingData

    let total =
      parseInt(written_expression) +
      parseInt(output_of_work) +
      parseInt(responsibility) +
      parseInt(sales_target) +
      parseInt(targets_achieved) +
      parseInt(sales_growth) +
      parseInt(order_confirmed) +
      parseInt(monthly_calls) +
      parseInt(cases_processed) +
      parseInt(quotations_served) +
      parseInt(lost_sales) +
      parseInt(monthly_attendance)
    return total
  }

  const getTotalRecommendedRating = () => {
    const {
      written_expression,
      output_of_work,
      responsibility,
      sales_target,
      targets_achieved,
      sales_growth,
      order_confirmed,
      monthly_calls,
      cases_processed,
      quotations_served,
      lost_sales,
      monthly_attendance,
    } = recommendedRatingData

    let total =
      parseInt(written_expression) +
      parseInt(output_of_work) +
      parseInt(responsibility) +
      parseInt(sales_target) +
      parseInt(targets_achieved) +
      parseInt(sales_growth) +
      parseInt(order_confirmed) +
      parseInt(monthly_calls) +
      parseInt(cases_processed) +
      parseInt(quotations_served) +
      parseInt(lost_sales) +
      parseInt(monthly_attendance)
    return total
  }
  const getTotalApprovedRating = () => {
    const {
      written_expression,
      output_of_work,
      responsibility,
      sales_target,
      targets_achieved,
      sales_growth,
      order_confirmed,
      monthly_calls,
      cases_processed,
      quotations_served,
      lost_sales,
      monthly_attendance,
    } = approvedRatingData

    let total =
      parseInt(written_expression) +
      parseInt(output_of_work) +
      parseInt(responsibility) +
      parseInt(sales_target) +
      parseInt(targets_achieved) +
      parseInt(sales_growth) +
      parseInt(order_confirmed) +
      parseInt(monthly_calls) +
      parseInt(cases_processed) +
      parseInt(quotations_served) +
      parseInt(lost_sales) +
      parseInt(monthly_attendance)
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
              <th style={{ width: '40%' }}>Description</th>
              <th style={{ width: '20%' }}>Submitted Rating</th>
              <th style={{ width: '20%' }}>Reviewed Rating</th>
              <th style={{ width: '20%' }}>Approved Rating</th>
            </tr>
            <tr>
              <td colSpan={3}>
                <strong>Qualitative Aspects</strong>
              </td>
            </tr>
            <tr>
              <td>
                <strong>a. Written Expression</strong>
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
                <strong>b. Output of work </strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.output_of_work}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.output_of_work}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.output_of_work}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>c. Responsibility</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.responsibility}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.output_of_work}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.output_of_work}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td colSpan={3}>
                <strong>Quantitative Aspects</strong>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Monthly/yearly Sales Targets</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.sales_target}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.sales_target}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.sales_target}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Targets achieved Monthly/ yearly</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.targets_achieved}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.targets_achieved}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.targets_achieved}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Monthly sales Growth/Decline</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.sales_growth}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.sales_growth}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.sales_growth}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Monthly order confirmed</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.order_confirmed}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.order_confirmed}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.order_confirmed}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Monthly Calls (or emails)</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.monthly_calls}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.monthly_calls}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.monthly_calls}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Cases Processed</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.cases_processed}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.cases_processed}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.cases_processed}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>No of the quotations served</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.quotations_served}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.quotations_served}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.quotations_served}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Lost sales due to unavailability of stores</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.lost_sales}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.lost_sales}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.lost_sales}/10` : 'Pending'):'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Monthly Attendance</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.monthly_attendance}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.monthly_attendance}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.monthly_attendance}/10`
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
