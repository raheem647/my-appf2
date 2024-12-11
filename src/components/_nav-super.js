import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBuilding,
  cilCheck,
  cilContact,
  cilEnvelopeClosed,
  cilFork,
  cilSpeedometer,
  cilUserPlus,
  cilVector,
} from '@coreui/icons'
import { CNavItem, CNavTitle } from '@coreui/react'

const _nav = [
  {
    component: CNavItem,
    name: 'Dashboard',
    to: '/dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    badge: {
      color: 'info',
      text: 'NEW',
    },
  },
  {
    component: CNavTitle,
    name: 'Configurations',
  },
  {
    component: CNavItem,
    name: 'Companies',
    to: '/companies',
    icon: <CIcon icon={cilBuilding} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Branches',
    to: '/branches',
    icon: <CIcon icon={cilFork} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Roles',
    to: '/roles',
    icon: <CIcon icon={cilCheck} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Users',
    to: '/users',
    icon: <CIcon icon={cilUserPlus} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Branch Permissions',
    to: '/branch_permissions',
    icon: <CIcon icon={cilFork} customClassName="nav-icon" />,
  },
  // {
  //   component: CNavItem,
  //   name: 'Department Permissions',
  //   to: '/department_permissions',
  //   icon: <CIcon icon={cilVector} customClassName="nav-icon" />,
  // },
  {
    component: CNavItem,
    name: 'Attendance Machines',
    to: '/attendance_machines',
    icon: <CIcon icon={cilContact} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Email Configurations',
    to: '/email_configurations',
    icon: <CIcon icon={cilEnvelopeClosed} customClassName="nav-icon" />,
  },
  {
    component: CNavItem,
    name: 'Activity Logs',
    to: '/activity_logs',
    icon: <CIcon icon={cilBuilding} customClassName="nav-icon" />,
  },
]

export default _nav
