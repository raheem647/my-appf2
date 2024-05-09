import React from 'react'
import RatingStars from 'src/widgets/RatingStars/RatingStars'

export default function StaffTemplate({ viewOnly = false, ratingData, onChange, submittedRating, recommendedRatings }) {
  
  const getTotalRating = () => {
    const {
      punctuality,
      devotion_to_duty,
      team_spirit,
      appearance_and_bearing,
      responsibility_and_initiative,
      organizing_ability,
      reliability,
      alertness_and_intelligence,
      behaviour_with_colleagues,
      attendance_and_time_keeping,
      knowledge_of_work,
    } = ratingData

    let total =
      parseInt(punctuality) +
      parseInt(devotion_to_duty) +
      parseInt(team_spirit) +
      parseInt(appearance_and_bearing) +
      parseInt(responsibility_and_initiative) +
      parseInt(organizing_ability) +
      parseInt(reliability) +
      parseInt(alertness_and_intelligence) +
      parseInt(behaviour_with_colleagues) +
      parseInt(attendance_and_time_keeping) +
      parseInt(knowledge_of_work)
    return total
  }


  const getSubmittedRating = () => {
    const {
      punctuality,
      devotion_to_duty,
      team_spirit,
      appearance_and_bearing,
      responsibility_and_initiative,
      organizing_ability,
      reliability,
      alertness_and_intelligence,
      behaviour_with_colleagues,
      attendance_and_time_keeping,
      knowledge_of_work,
    } = submittedRating

    let total =
      parseInt(punctuality) +
      parseInt(devotion_to_duty) +
      parseInt(team_spirit) +
      parseInt(appearance_and_bearing) +
      parseInt(responsibility_and_initiative) +
      parseInt(organizing_ability) +
      parseInt(reliability) +
      parseInt(alertness_and_intelligence) +
      parseInt(behaviour_with_colleagues) +
      parseInt(attendance_and_time_keeping) +
      parseInt(knowledge_of_work)
    return total
  }

  const getRecommendedRating = () => {
    const {
      punctuality,
      devotion_to_duty,
      team_spirit,
      appearance_and_bearing,
      responsibility_and_initiative,
      organizing_ability,
      reliability,
      alertness_and_intelligence,
      behaviour_with_colleagues,
      attendance_and_time_keeping,
      knowledge_of_work,
    } = recommendedRatings

    let total =
      parseInt(punctuality) +
      parseInt(devotion_to_duty) +
      parseInt(team_spirit) +
      parseInt(appearance_and_bearing) +
      parseInt(responsibility_and_initiative) +
      parseInt(organizing_ability) +
      parseInt(reliability) +
      parseInt(alertness_and_intelligence) +
      parseInt(behaviour_with_colleagues) +
      parseInt(attendance_and_time_keeping) +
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
              <th style={{ width: '30%' }}>Misc. Aspects</th>
              <th style={{ width: '15%' }}>Submitted Rating</th>
              <th style={{ width: '15%' }}>Recommended Rating</th>
              <th style={{ width: '30%' }}>RATING FACTORS</th>
              <th style={{ width: '10%' }}>RATING</th>
            </tr>
            <tr>
              <td>
                <strong>Punctuality</strong>
              </td>
              <td>{submittedRating.punctuality}/10</td>
              <td>{recommendedRatings.punctuality}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.punctuality}
                  onChange={(value) => onChange('punctuality', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.punctuality}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Devotion to Duty</strong>
              </td>
              <td>{submittedRating.devotion_to_duty}/10</td>
              <td>{recommendedRatings.devotion_to_duty}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.devotion_to_duty}
                  onChange={(value) => onChange('devotion_to_duty', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.devotion_to_duty}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Team Spirit</strong>
              </td>
              <td>{submittedRating.team_spirit}/10</td>
              <td>{recommendedRatings.team_spirit}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.team_spirit}
                  onChange={(value) => onChange('team_spirit', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.team_spirit}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Appearance & Bearing</strong>
              </td>
              <td>{submittedRating.appearance_and_bearing}/10</td>
              <td>{recommendedRatings.appearance_and_bearing}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.appearance_and_bearing}
                  onChange={(value) => onChange('appearance_and_bearing', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.appearance_and_bearing}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Acceptance of Responsibility and initiative</strong>
              </td>
              <td>{submittedRating.responsibility_and_initiative}/10</td>
              <td>{recommendedRatings.responsibility_and_initiative}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.responsibility_and_initiative}
                  onChange={(value) => onChange('responsibility_and_initiative', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.responsibility_and_initiative}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Organizing Ability</strong>
              </td>
              <td>{submittedRating.organizing_ability}/10</td>
              <td>{recommendedRatings.organizing_ability}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.organizing_ability}
                  onChange={(value) => onChange('organizing_ability', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.organizing_ability}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Reliability</strong>
              </td>
              <td>{submittedRating.reliability}/10</td>
              <td>{recommendedRatings.reliability}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.reliability}
                  onChange={(value) => onChange('reliability', value)}
                  viewOnly={viewOnly}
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
                <strong>Mental Alertness & Intelligence</strong>
              </td>
              <td>{submittedRating.alertness_and_intelligence}/10</td>
              <td>{recommendedRatings.alertness_and_intelligence}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.alertness_and_intelligence}
                  onChange={(value) => onChange('alertness_and_intelligence', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.alertness_and_intelligence}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Behaviour with colleagues / customers</strong>
              </td>
              <td>{submittedRating.behaviour_with_colleagues}/10</td>
              <td>{recommendedRatings.behaviour_with_colleagues}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.behaviour_with_colleagues}
                  onChange={(value) => onChange('behaviour_with_colleagues', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.behaviour_with_colleagues}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Attendance & Time Keeping</strong>
              </td>
              <td>{submittedRating.attendance_and_time_keeping}/10</td>
              <td>{recommendedRatings.attendance_and_time_keeping}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.attendance_and_time_keeping}
                  onChange={(value) => onChange('attendance_and_time_keeping', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.attendance_and_time_keeping}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <strong>Knowledge of work</strong>
              </td>
              <td>{submittedRating.knowledge_of_work}/10</td>
              <td>{recommendedRatings.knowledge_of_work}/10</td>
              <td>
                <RatingStars
                  count={10}
                  value={ratingData.knowledge_of_work}
                  onChange={(value) => onChange('knowledge_of_work', value)}
                  viewOnly={viewOnly}
                />
              </td>
              <td>
                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                  {ratingData !== null ? `${ratingData.knowledge_of_work}/10` : ''}
                </b>
              </td>
            </tr>
            <tr>
              <td>
                <b readOnly={viewOnly}>Overall Performance:</b>
              </td>
              <td style={{ color: 'green', fontWeight: 'bold' }}> {getSubmittedRating()} / 110</td>
              <td style={{ color: 'green', fontWeight: 'bold' }}> {getRecommendedRating()} / 110</td>
              <td></td>
              <td style={{ color: 'green', fontWeight: 'bold' }}> {getTotalRating()} / 110</td>
            </tr>
          </tbody>
        </table>
      </div>
    </>
  )
}
