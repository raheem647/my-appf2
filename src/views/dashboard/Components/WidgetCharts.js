import React from 'react'
import { CRow, CCol, CCard, CCardBody } from '@coreui/react'
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'

const WidgetCharts = ({ data }) => {
  const chartOptions = {
    chart: {
      type: 'bar',
    },
    title: {
      text: 'Evaluation Counts',
    },
    xAxis: {
      categories: [
        'Pending Performance Evaluation',
        'Pending Recommend Evaluation',
        'Pending Approval Evaluation',
        'Completed Evaluation',
      ],
    },

    yAxis: {
      title: {
        text: 'Count',
      },
    },
    series: [
      {
        name: 'Evaluation Counts',
        data: [
          { x: 0, y: data.totalPendingEvaluation },
          { x: 1, y: data.totalRecommendingEvaluation },
          { x: 2, y: data.totalApprovalEvaluation },
          { x: 3, y: data.totalCompletedEvaluation },
        ],
        color: '#007BFF',
      },
    ],
    credits: {
      enabled: false,
    },
  }

  return (
    <>
      <CRow>
        <CCol>
          <CCard>
            <CCardBody>
              <HighchartsReact highcharts={Highcharts} options={chartOptions} />
            </CCardBody>
          </CCard>
        </CCol>
      </CRow>
    </>
  )
}

export default WidgetCharts
