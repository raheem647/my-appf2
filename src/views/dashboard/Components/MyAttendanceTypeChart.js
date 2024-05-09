import React from 'react'
import { CCard, CCardBody } from '@coreui/react'
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'

export default function MyAttendanceTypeChart({ data }) {
  const chartOptions = {
    chart: {
      type: 'pie',
    },
    title: {
      text: 'My Attendance (Last 30 Days)',
    },
    credits: {
      enabled: false,
    },
    series: [
      {
        data: data.myAttendanceTypes,
      },
    ],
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
