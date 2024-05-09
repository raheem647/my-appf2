import { Timeline } from 'antd'
import moment from 'moment'

const WorkExperienceTimeline = ({ items }) => {
  const dateStyle = {
    color: 'grey', // Define the grey color here
  }
  return (
    <>
      <h4>Work Experience</h4>
      <br />
  <Timeline>
      {items.length === 0 ? (
        <p style={{color:'red', fontWeight:'bold'}}>No Experience Data Found</p>
        ) : (
          items.map((item) => (
            <Timeline.Item key={item.id}>
              <h6>{item.employer_name}</h6>
              <p>
                <span style={{ color: 'black' }}>{item.last_job_title}</span>
                <br />
                <span style={dateStyle}>
                  {moment(item.employment_from).format('LL')} -{' '}
                  {moment(item.employment_to).format('LL')}
                </span>
              </p>
            </Timeline.Item>
          ))
        )}

      </Timeline>
    </>
  )
}

export default WorkExperienceTimeline
