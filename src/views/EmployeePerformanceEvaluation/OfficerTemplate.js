
import React from 'react'
import BaseListing from 'src/BaseListings'
import RatingStars from 'src/widgets/RatingStars/RatingStars'

export default function OfficerTemplate({ viewOnly = false, ratingData, onChange, achievements }) {
  const Base = new BaseListing()
  const maxRating = 110;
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

  const getPercentage = () => {
    let total = getTotalRating()
    let percentage = (total / maxRating) * 100;
    percentage = percentage.toFixed(2)
    return percentage;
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
              <th style={{ width: '70px' }}>Misc. Aspects</th>
              <th style={{ width: '24px' }}>RATING FACTORS</th>
              <th style={{ width: '6px' }}>RATING</th>
            </tr>
            <tr>
              <td>
                <strong>Work Output</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('work_output', value)}
                  viewOnly={viewOnly}
                  value={ratingData.work_output}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.work_output}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Work Quality</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('work_quality', value)}
                  viewOnly={viewOnly}
                  value={ratingData.work_quality}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.work_quality}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Emotional Stability in Pressure</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('emotional_stability', value)}
                  viewOnly={viewOnly}
                  value={ratingData.emotional_stability}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.emotional_stability}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Tolerance in Ambiguity</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('tolerance', value)}
                  viewOnly={viewOnly}
                  value={ratingData.tolerance}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.tolerance}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Reliability under pressure</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('reliability', value)}
                  viewOnly={viewOnly}
                  value={ratingData.reliability}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.reliability}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Workload VS Task Management</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('judgement', value)}
                  viewOnly={viewOnly}
                  value={ratingData.judgement}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.judgement}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Written Expression</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('written_expression', value)}
                  viewOnly={viewOnly}
                  value={ratingData.written_expression}
                  count={10}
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
                <strong>Clarity of thoughts</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('clarity_of_thoughts', value)}
                  viewOnly={viewOnly}
                  value={ratingData.clarity_of_thoughts}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.clarity_of_thoughts}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Ability to Give & Take task</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('ability', value)}
                  viewOnly={viewOnly}
                  value={ratingData.ability}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.ability}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Supervision & Guidance</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('supervision_and_Guidance', value)}
                  viewOnly={viewOnly}
                  value={ratingData.supervision_and_Guidance}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.supervision_and_Guidance}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Relation with Superiors, Colleagues & Subordinates</strong>
              </td>
              <td>
                <RatingStars
                  onChange={(value) => onChange('relation_with_Superiors', value)}
                  viewOnly={viewOnly}
                  value={ratingData.relation_with_Superiors}
                  count={10}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.relation_with_Superiors}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td></td>
              <td>
                <b readOnly={viewOnly}>Overall Performance:</b>
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}> {getTotalRating()} / 110</td>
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
