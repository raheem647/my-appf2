import React from 'react'

export default function StaffTemplateView({
    viewOnly = false, ratingData, recommendedRatingData, approvedRatingData, recommendationRight,
    approvalRight }) {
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

    const getTotalRecommendedRating = () => {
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
        } = recommendedRatingData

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
    const getTotalApprovedRating = () => {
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
        } = approvedRatingData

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
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.punctuality}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.punctuality}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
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
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.devotion_to_duty}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.devotion_to_duty}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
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
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.devotion_to_duty}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.devotion_to_duty}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Appearance & Bearing</strong>
                            </td>
                            <td>
                                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                                    {ratingData !== null ? `${ratingData.appearance_and_bearing}/10` : ''}
                                </b>
                            </td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.appearance_and_bearing}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.appearance_and_bearing}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Acceptance of Responsibility and initiative</strong>
                            </td>
                            <td>
                                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                                    {ratingData !== null ? `${ratingData.responsibility_and_initiative}/10` : ''}
                                </b>
                            </td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.responsibility_and_initiative}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.responsibility_and_initiative}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Organizing Ability</strong>
                            </td>
                            <td>
                                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                                    {ratingData !== null ? `${ratingData.organizing_ability}/10` : ''}
                                </b>
                            </td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.organizing_ability}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.organizing_ability}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Reliability</strong>
                            </td>
                            <td>
                                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                                    {ratingData !== null ? `${ratingData.reliability}/10` : ''}
                                </b>
                            </td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.reliability}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.reliability}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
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
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.alertness_and_intelligence}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.alertness_and_intelligence}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Behaviour with colleagues / customers</strong>
                            </td>
                            <td>
                                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                                    {ratingData !== null ? `${ratingData.behaviour_with_colleagues}/10` : ''}
                                </b>
                            </td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.behaviour_with_colleagues}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.behaviour_with_colleagues}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                        </tr>
                        <tr>
                            <td>
                                <strong>Attendance & Time Keeping</strong>
                            </td>
                            <td>
                                <b style={{ color: 'blue' }} readOnly={viewOnly}>
                                    {ratingData !== null ? `${ratingData.attendance_and_time_keeping}/10` : ''}
                                </b>
                            </td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.attendance_and_time_keeping}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.attendance_and_time_keeping}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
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
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {recommendationRight || approvalRight ? (recommendedRatingData !== null ? `${recommendedRatingData.knowledge_of_work}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                            <td><b style={{ color: 'blue' }} readOnly={viewOnly}>
                                {approvalRight ? (approvedRatingData !== null ? `${approvedRatingData.knowledge_of_work}/10` : 'Pending') : 'Access Denied'}
                            </b></td>
                        </tr>
                        <tr>
                            <td>
                                <b readOnly={viewOnly}>Overall Performance:</b>
                            </td>
                            <td style={{ color: 'green', fontWeight: 'bold' }}> {getTotalRating()} / 110</td>
                            <td style={{ color: 'green', fontWeight: 'bold' }}>{recommendationRight || approvalRight ? (recommendedRatingData !== null ? getTotalRecommendedRating() + '/110' : 'Pending') : 'Access Denied'}</td>
                            <td style={{ color: 'green', fontWeight: 'bold' }}>{approvalRight ? (approvedRatingData !== null ? getTotalApprovedRating() + '/110' : 'Pending') : 'Access Denied'}</td>
                            <td></td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </>
    )
}
