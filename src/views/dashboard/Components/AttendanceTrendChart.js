import React from 'react'
import { CCard, CCardBody } from '@coreui/react'
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'
export default function AttendanceTrendChart({ data }) {
  const generateXAxis = () => {
    let xAxis = []
    const { presentEmployeeTrend } = data
    presentEmployeeTrend.map((item) => xAxis.push(item.date))

    return xAxis
  }

  const chartOptions = {
    chart: {
      type: 'line',
    },
    title: {
      text: 'Attendance Trend (Last 30 days)',
    },
    xAxis: {
      categories: generateXAxis(),
    },
    yAxis: {
      title: {
        text: 'Count',
      },
    },
    series: [
      {
        name: 'Present',
        data: data.presentEmployeeTrend,
      },
      {
        name: 'Absent',
        data: data.absentEmployeeTrend,
      },
      {
        name: 'Leave',
        data: data.LeaveEmployeeTrend,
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
