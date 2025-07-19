import { CNavItem } from '@coreui/react'
import BaseListing from 'src/BaseListings'

const base = new BaseListing()
const hr_children = [] // build Setup Children


if (
  base.hasRights([
    'List Hr Dashboard',
    'List Employees',
    'List Employee Attendances',
    'Employee Enrollments',
    'List Probation Evaluations',
    'List Performance Evaluations',
    'List Employee Leave Summary',
    'List Employee Shift',
    'List Employee Attendance Overtime',
    'List Employee Attendance Changes',
    'List Manual Attendances',
    'Process Attendances'
  ])
) {

  if (base.hasRights('List Hr Dashboard')) {
    hr_children.push({
      component: CNavItem,
      name: 'HR Dashboard',
      target: '_blank',
      to: '/reports#code:hr-dashboard',
    })
  }

  if (base.hasRights('List Employees')) {
    hr_children.push({
      component: CNavItem,
      name: 'Employees',
      to: '/employees',
    })
  }

  if (base.hasRights('List Employee Hierarchy')) {
    hr_children.push({
      component: CNavItem,
      name: 'Employee Hierarchy',
      to: '/reports#code:employees-hierarchy',
      target: '_blank',
    })
  }

  if (base.hasRights('List Employee Attendance Approvals')) {
    hr_children.push({
      component: CNavItem,
      name: 'Employee Attendance',
      to: '/employee-attendances',
    })
  }

  if (base.hasRights('List Employee Enrollments')) {
    hr_children.push({
      component: CNavItem,
      name: 'Employee Enrollment',
      to: '/employee-enrollments',
    })
  }

  if (base.hasRights('List Probation Evaluations')) {
    hr_children.push({
      component: CNavItem,
      name: 'Probation Evaluation',
      to: '/employee-probation-evaluations',
    })
  }

  if (base.hasRights('List Performance Evaluations')) {
    hr_children.push({
      component: CNavItem,
      name: 'Performance Evaluation',
      to: '/performance_evaluations',
    })
  }

  if (base.hasRights('List Employee Leave Summary')) {
    hr_children.push({
      component: CNavItem,
      name: 'Employee Leaves',
      to: '/employee_leave_summaries',
    })
  }

  if (base.hasRights('List Employee Shift')) {
    hr_children.push({
      component: CNavItem,
      name: 'Employee Shift',
      to: '/employee-shifts',
    })
  }
  if (base.hasRights(['List Employee Attendance Changes', 'List Employee Attendance Overtime'])) {
    hr_children.push({
      component: CNavItem,
      name: 'Attendance Changes',
      to: '/attendance-changes',
    })
  }
  if (base.hasRights('List Manual Attendances')) {
    hr_children.push({
      component: CNavItem,
      name: 'Manual Attendances',
      to: '/manual-attendances',
    })
  }
  if (base.hasRights('List Job Description')) {
    hr_children.push({
      component: CNavItem,
      name: 'Job Description',
      to: '/job_description ',
    })
  }
  if (base.hasRights('List Recruiments')) {
    hr_children.push({
      component: CNavItem,
      name: 'Recruiments',
      to: '/recruiments ',
    })
  }
}


export default hr_children;