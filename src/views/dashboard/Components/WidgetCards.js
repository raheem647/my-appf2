import React from 'react'
import { CRow, CCol, CWidgetStatsA } from '@coreui/react'
import { useNavigate } from 'react-router'
import BaseListing from 'src/BaseListings'
import { STATUS_APPROVED, STATUS_JUST_PLACED } from 'src/models/vouchers'
import { HOD_STATUS_PENDING,HOD_STATUS_APPROVED, FINANCE_STATUS_PENDING } from 'src/models/petty-cash-request'
import { PETTY_CASH_JUST_PLACED } from 'src/models/petty-cash'


import { ATTENDANCE_CHANGE_APPROVAL_STATUS_PENDING } from 'src/models/attendanceChanges'

const WidgetCards = ({ data }) => {
  const navigate = useNavigate()
  const Base = new BaseListing('dashboard');
  return (
    <>
      <CRow>
        {/* <CCol lg={1}></CCol> */}
        {/* <CCol sm={6} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="primary"
            value={<>{data.totalPendingEvaluation}</>}
            title="Pending Performance Evaluation"
            onClick={() => navigate('/performance_evaluations?status=pending')}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol>
        <CCol sm={6} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="success"
            value={<>{data.totalRecommendingEvaluation}</>}
            title="Pending Recommend Evaluation"
            onClick={() => navigate('/performance_evaluations?status=pending_recommendation')}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol>
        <CCol sm={6} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="info"
            value={<>{data.totalApprovalEvaluation}</>}
            title="Pending Approval Evaluation"
            onClick={() => navigate('/performance_evaluations?status=pending_approval')}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol> */}
        {/* <CCol sm={4} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="warning"
            value={<>{data.totalCompletedEvaluation}</>}
            title="Completed Evaluation"
            onClick={() => navigate('/performance_evaluations?status=completed')}
            style={{ cursor: 'pointer',height:95 }}
          />
        </CCol> */}
        <CCol sm={4} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="secondary"
            value={<>{data.totalPendingLeaves}</>}
            title="Pending Leave Approval"
            onClick={() => navigate('/employee_leave_approval')}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol>
        <CCol sm={4} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="danger"
            value={<>{data.totalCounterLeaves}</>}
            title="Pending Counter Approval"
            onClick={() => navigate('/employee_leave_counter_approval')}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol>
        <CCol sm={4} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="warning"
            value={<>{data.attendanceChangePending}</>}
            title="Pending Attendance Changes"
            onClick={() => navigate('/attendance-changes', { state: { approvalStatus: ATTENDANCE_CHANGE_APPROVAL_STATUS_PENDING } })}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol>
        <CCol sm={4} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="dark"
            value={<>{data.overtimeApprovalPending}</>}
            title="Pending Overtime Approvals"
            onClick={() => navigate('/employee-attendance-overtime')}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol>
        {data.myPerformance !== 'N/A' && (
          <CCol sm={4} lg={2}>
            <CWidgetStatsA
              className="mb-4"
              color="success"
              value={<>{data.myPerformance} %</>}
              title="Evaluation Score"
              // onClick={() => navigate('/employee_leave_counter_approval')}
              style={{ cursor: 'pointer', height: 95 }}
            />
          </CCol>
        )}
        {Base.hasRights("Approve Vouchers") && (
          <>
            <CCol sm={4} lg={2}>
              <CWidgetStatsA
                className="mb-4"
                color="secondary"
                value={<>{data.vouchersApprovalPending}</>}
                title="Vouchers Approval Pending"
                onClick={() => navigate('/vouchers', { state: { status: STATUS_JUST_PLACED } })}
                style={{ cursor: 'pointer', height: 95 }}
              />
            </CCol>
          </>
        )}
        {Base.hasRights("Post Vouchers") && (
          <>
            <CCol sm={4} lg={2}>
              <CWidgetStatsA
                className="mb-4"
                color="primary"
                value={<>{data.vouchersPostingPending}</>}
                title="Vouchers Posting Pending"
                onClick={() => navigate('/vouchers', { state: { status: STATUS_APPROVED } })}
                style={{ cursor: 'pointer', height: 95 }}
              />
            </CCol>
          </>
        )}
        {Base.hasRights("Approve Bank Transactions") && (
          <>
            <CCol sm={4} lg={2}>
              <CWidgetStatsA
                className="mb-4"
                color="danger"
                value={<>{data.bankTransactionsApprovalPending}</>}
                title="Bank Transaction Approval Pending"
                onClick={() => navigate('/bank_transactions', { state: { status: STATUS_JUST_PLACED } })}
                style={{ cursor: 'pointer', height: 95 }}
              />
            </CCol>
          </>
        )}
        {Base.hasRights("Post Bank Transactions") && (
          <>
            <CCol sm={4} lg={2}>
              <CWidgetStatsA
                className="mb-4"
                color="success"
                value={<>{data.bankTransactionsPostingPending}</>}
                title="Bank Transaction Posting Pending"
                onClick={() => navigate('/bank_transactions', { state: { status: STATUS_APPROVED } })}
                style={{ cursor: 'pointer', height: 95 }}
              />
            </CCol>
          </>
        )}
        <CCol sm={4} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="danger"
            value={<>{data.TotalApsent}</>}
            title="Total Absents (This Month)"
            onClick={() => navigate('/employee_absent_count')}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol>
        <CCol sm={4} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="primary"
            value={<>{data.TotalLateComing}</>}
            title="Total Late Coming (This Month)"
            onClick={() => navigate('/employee_late_coming_count')}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol>
        <CCol sm={4} lg={2}>
          <CWidgetStatsA
            className="mb-4"
            color="info"
            value={<>{data.TotalEarlyGoing}</>}
            title="Total Early Going (This Month)"
            onClick={() => navigate('/employee_early_going_count')}
            style={{ cursor: 'pointer', height: 95 }}
          />
        </CCol>

        {Base.hasRights("Hod Approve Petty Request") && (
          <>
            <CCol sm={4} lg={2}>
              <CWidgetStatsA
                className="mb-4"
                color="success"
                value={<>{data.PettyRequestHODApprovalPending}</>}
                title="Petty Request HOD Approval Pending"
                onClick={() => navigate('/petty_request', { state: { hod_status_pending: HOD_STATUS_PENDING } })}
                style={{ cursor: 'pointer', height: 95 }}
              />
            </CCol>
          </>
        )}
        {Base.hasRights("Finance Approve Petty Request") && (
          <>
            <CCol sm={4} lg={2}>
              <CWidgetStatsA
                className="mb-4"
                color="info"
                value={<>{data.PettyRequestFinanceApprovalPending}</>}
                title="Petty Request Finance Approval Pending"
                onClick={() => navigate('/petty_request', { state: { finance_status_pending: FINANCE_STATUS_PENDING, hod_status_pending: HOD_STATUS_APPROVED } })}
                style={{ cursor: 'pointer', height: 95 }}
              />
            </CCol>
          </>
        )}
        {Base.hasRights("Approve Petty Cashes") && (
          <>
            <CCol sm={4} lg={2}>
              <CWidgetStatsA
                className="mb-4"
                color="primary"
                value={<>{data.PettyCashApprovalPending}</>}
                title="Petty Cash Approval Pending"
                onClick={() => navigate('/petty_cash', { state: { status: PETTY_CASH_JUST_PLACED } })}
                style={{ cursor: 'pointer', height: 95 }}
              />
            </CCol>
          </>
        )}
      </CRow>
    </>
  )
}

export default WidgetCards
