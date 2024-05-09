import { Timeline } from 'antd'

const EducationTimeline = ({ items }) => {
  const yearStyle = {
    color: 'grey', // Define the grey color here
  }
  return (
    <>
      <h4>Education</h4>
      <br />
      <Timeline>
        {items.length === 0 ? (
          <p style={{ color: 'red', fontWeight: 'bold' }}>No Education data Found </p>
        ) : (
          items.map((item) => (
            <Timeline.Item key={item.id}>
              <h6>{item.employee_degree.name}</h6>
              <p>
                <span style={{ color: 'black' }}>
                  {item.school_university} - {item.major_specialization}
                </span>
                <br />
                <span style={yearStyle}>{item.completion_year}</span>
              </p>
            </Timeline.Item>
          ))
        )}
      </Timeline>
    </>
  )
}

export default EducationTimeline
