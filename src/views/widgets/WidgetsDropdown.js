import React from 'react'
import { CRow, CCol, CWidgetStatsA, CCard, CCardBody } from '@coreui/react'
import CIcon from '@coreui/icons-react'
import { cilArrowBottom } from '@coreui/icons'
import { useNavigate } from 'react-router'
import Highcharts from 'highcharts'
import HighchartsReact from 'highcharts-react-official'

const WidgetsDropdown = ({ data }) => {
  const navigate = useNavigate()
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
  };
  
  return (
    <>
      <CRow>
        <CCol sm={6} lg={3}>
          <CWidgetStatsA
            className="mb-4"
            color="primary"
            value={<>{data.totalPendingEvaluation}</>}
            title="Pending Performance Evaluation"
            onClick={() => navigate('/performance_evaluations?status=pending')}
            style={{ cursor: 'pointer' }}
          />
        </CCol>
        <CCol sm={6} lg={3}>
          <CWidgetStatsA
            className="mb-4"
            color="success"
            value={<>{data.totalRecommendingEvaluation}</>}
            title="Pending Recommend Evaluation"
            onClick={() => navigate('/performance_evaluations?status=pending_recommendation')}
            style={{ cursor: 'pointer' }}
          />
        </CCol>
        <CCol sm={6} lg={3}>
          <CWidgetStatsA
            className="mb-4"
            color="info"
            value={<>{data.totalApprovalEvaluation}</>}
            title="Pending Approval Evaluation"
            onClick={() => navigate('/performance_evaluations?status=pending_approval')}
            style={{ cursor: 'pointer' }}
          />
        </CCol>
        <CCol sm={6} lg={3}>
          <CWidgetStatsA
            className="mb-4"
            color="warning"
            value={
              <>
                {data.totalCompletedEvaluation}
              </>
            }
            title="Completed Evaluation"
          />
        </CCol>
      </CRow>
      <CRow>
        {/* Highcharts Bar Chart */}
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

export default WidgetsDropdown
