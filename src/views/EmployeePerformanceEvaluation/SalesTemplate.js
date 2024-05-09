import React from 'react'
import BaseListing from 'src/BaseListings'
import RatingStars from 'src/widgets/RatingStars/RatingStars'

export default function SalesTemplate({ viewOnly = false, ratingData, onChange }) {
  const Base = new BaseListing()
  const maxRating = 120;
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
  const getPercentage = () => {
    let total = getTotalRating()
    let percentage = (total / maxRating) * 100;
    percentage = percentage.toFixed(2)
    return percentage;
  }

  // if (isLoading) {
  //   return Loading
  // }
  return (
    <>
      <div style={{ padding: '10px' }}>
        <table
          width="100%"
          // border="0"
          className="table table-striped"
          style={{
            marginTop: '16px',
            borderCollapse: 'collapse',
            fontFamily: 'Arial, sans-serif',
          }}
        >
          <tbody>
            <tr>
              <th style={{ width: '70px' }}>Description</th>
              <th style={{ width: '24px' }}>RATING FACTORS</th>
              <th style={{ width: '6px' }}>RATING</th>
            </tr>
            <tr>
              <td colSpan={3}><strong>Qualitative Aspects</strong></td>
            </tr>
            <tr>
              <td>
                <strong>a. Written Expression</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.written_expression}
                  count={10}
                  onChange={(value) => onChange('written_expression', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.written_expression}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>b. Output of work </strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.output_of_work}
                  count={10}
                  onChange={(value) => onChange('output_of_work', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.output_of_work}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>c. Responsibility</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.responsibility}
                  count={10}
                  onChange={(value) => onChange('responsibility', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.responsibility}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <th colSpan={3}>Quantitative Aspects</th>
            </tr>
            <tr>
              <td>
                <strong>Monthly/yearly Sales Targets</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.sales_target}
                  count={10}
                  onChange={(value) => onChange('sales_target', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.sales_target}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Targets achieved Monthly/ yearly</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.targets_achieved}
                  count={10}
                  onChange={(value) => onChange('targets_achieved', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.targets_achieved}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Monthly sales Growth/Decline</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.sales_growth}
                  count={10}
                  onChange={(value) => onChange('sales_growth', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.sales_growth}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Monthly order confirmed</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.order_confirmed}
                  count={10}
                  onChange={(value) => onChange('order_confirmed', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.order_confirmed}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Monthly Calls (or emails)</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.monthly_calls}
                  count={10}
                  onChange={(value) => onChange('monthly_calls', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.monthly_calls}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Cases Processed</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.cases_processed}
                  count={10}
                  onChange={(value) => onChange('cases_processed', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.cases_processed}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>No of the quotations served</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.quotations_served}
                  count={10}
                  onChange={(value) => onChange('quotations_served', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.quotations_served}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Lost sales due to unavailability of stores</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.lost_sales}
                  count={10}
                  onChange={(value) => onChange('lost_sales', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.lost_sales}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Monthly Attendance</strong>
              </td>
              <td>
                <RatingStars
                  value={ratingData.monthly_attendance}
                  count={10}
                  onChange={(value) => onChange('monthly_attendance', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.monthly_attendance}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td></td>
              <td>
                <b readOnly={viewOnly}>Overall Performance:</b>
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}> {getTotalRating()} / 120</td>
            </tr>
            <tr>
              <td></td>
              <td>
                <b readOnly={viewOnly}>Percentage:</b>
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}> {getPercentage()} %</td>
            </tr>
          </tbody>
        </table>
      </div>
      {getPercentage() >= 85 && (

        <div className="form-group">
          <span><b>Achievements</b></span>
          <textarea onChange={(ev) => onChange('achievements', ev.target.value)} className='form-control'>{achievements}</textarea>
          <br />
        </div>
      )}
    </>
  )
}
