import React from 'react'

export default function StaffOutletView({
  viewOnly = false,
  ratingData,
  recommendedRatingData,
  approvedRatingData,
  recommendationRight,
  approvalRight
}) {
  const getTotalRating = () => {
    const {
      punctuality,
      devotion_to_duty,
      team_spirit,
      client_handling,
      successful_leads,
      complaint_handling,
      customer_services,
      maintaining_of_record,
      maintenance_of_outlets,
      display_of_products,
    } = ratingData

    let total =
      parseInt(punctuality) +
      parseInt(devotion_to_duty) +
      parseInt(team_spirit) +
      parseInt(client_handling) +
      parseInt(successful_leads) +
      parseInt(complaint_handling) +
      parseInt(customer_services) +
      parseInt(maintaining_of_record) +
      parseInt(maintenance_of_outlets) +
      parseInt(display_of_products)
    return total
  }

  const getTotalRecommendedRating = () => {
    const {
      punctuality,
      devotion_to_duty,
      team_spirit,
      client_handling,
      successful_leads,
      complaint_handling,
      customer_services,
      maintaining_of_record,
      maintenance_of_outlets,
      display_of_products,
    } = recommendedRatingData

    let total =
      parseInt(punctuality) +
      parseInt(devotion_to_duty) +
      parseInt(team_spirit) +
      parseInt(client_handling) +
      parseInt(successful_leads) +
      parseInt(complaint_handling) +
      parseInt(customer_services) +
      parseInt(maintaining_of_record) +
      parseInt(maintenance_of_outlets) +
      parseInt(display_of_products)
    return total
  }
  const getTotalApprovedRating = () => {
    const {
      punctuality,
      devotion_to_duty,
      team_spirit,
      client_handling,
      successful_leads,
      complaint_handling,
      customer_services,
      maintaining_of_record,
      maintenance_of_outlets,
      display_of_products,
    } = approvedRatingData

    let total =
      parseInt(punctuality) +
      parseInt(devotion_to_duty) +
      parseInt(team_spirit) +
      parseInt(client_handling) +
      parseInt(successful_leads) +
      parseInt(complaint_handling) +
      parseInt(customer_services) +
      parseInt(maintaining_of_record) +
      parseInt(maintenance_of_outlets) +
      parseInt(display_of_products)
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
                <strong>Punctuality</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.punctuality}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.punctuality}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.punctuality}/10` : 'Pending') : 'Access Denied'}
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
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.devotion_to_duty}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.devotion_to_duty}/10`
                    : 'Pending') : 'Access Denied'}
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
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.devotion_to_duty}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.devotion_to_duty}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Client handling</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.client_handling}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.client_handling}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.client_handling}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Successful leads / orders</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.successful_leads}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.successful_leads}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.successful_leads}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Complaint handling</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.complaint_handling}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.complaint_handling}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.complaint_handling}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Customer Services</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.customer_services}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.customer_services}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.customer_services}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Closing/maintaining of record</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.maintaining_of_record}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.maintaining_of_record}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.maintaining_of_record}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Maintenance of outlets</strong>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.maintenance_of_outlets}/10` : ''}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.maintenance_of_outlets}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.maintenance_of_outlets}/10`
                    : 'Pending') : 'Access Denied'}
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
                  {recommendationRight || approvalRight ? (recommendedRatingData !== null
                    ? `${recommendedRatingData.display_of_products}/10`
                    : 'Pending') : 'Access Denied'}
                </b>
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {approvalRight ? (approvedRatingData !== null
                    ? `${approvedRatingData.display_of_products}/10`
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
