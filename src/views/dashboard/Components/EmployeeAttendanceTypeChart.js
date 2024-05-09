import React from 'react'
import { CCard, CCardBody } from '@coreui/react'
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'
export default function EmployeeAttendanceTypeChart({ data }) {
  const chartOptions = {
    chart: {
      type: 'pie',
    },
    title: {
      text: 'Employee Attendance Distribution (Today)',
    },
    series: [
      {
        data: data.attendanceTypesToday,
      },
    ],
    credits: {
      enabled: false,
    },
  }

  return (
    <>
      <CCard>
        <CCardBody>
          <HighchartsReact highcharts={Highcharts} options={chartOptions} />
        </CCardBody>
      </CCard>
    </>
  )
}
