import React from 'react'
import CIcon from '@coreui/icons-react'
import { cilBuilding, cilChart, cilCheck, cilClock, cilFile, cilFork, cilHouse, cilSpeedometer, cilUser, cilUserPlus, cilWallet } from '@coreui/icons'
import { CNavItem, CNavTitle } from '@coreui/react'
import { wtGetFromLocalStorage } from './helpers/commons/LocalStorage'

const authUser = wtGetFromLocalStorage('authUser')

let _nav = []
if (authUser.is_admin) {
  _nav = [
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
  ]
} else {
  _nav = [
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
      name: 'Parameters',
    },
    {
      component: CNavItem,
      name: 'Departments',
      to: '/departments',
      icon: <CIcon icon={cilChart} customClassName="nav-icon" />,
    },
    {
      component: CNavItem,
      name: 'Designations',
      to: '/designations',
      icon: <CIcon icon={cilBuilding} customClassName="nav-icon" />,
    },
    {
      component: CNavItem,
      name: 'Document Types',
      to: '/document_types',
      icon: <CIcon icon={cilFile} customClassName="nav-icon" />,
    },
    {
      component: CNavItem,
      name: 'Shifts',
      to: '/shifts',
      icon: <CIcon icon={cilClock} customClassName="nav-icon" />,
    },
    {
      component: CNavItem,
      name: 'Holidays',
      to: '/holidays',
      icon: <CIcon icon={cilHouse} customClassName="nav-icon" />,
    },
    {
      component: CNavItem,
      name: 'Allowance Type',
      to: '/allowance_types',
      icon: <CIcon icon={cilWallet} customClassName="nav-icon" />,
    },
    {
      component: CNavItem,
      name: 'Salary Deduction Type',
      to: '/salary_deduction_type',
      icon: <CIcon icon={cilWallet} customClassName="nav-icon" />,
    },
    {
      component: CNavItem,
      name: 'Employees',
      to: '/employees',
      icon: <CIcon icon={cilUser} customClassName="nav-icon" />,
    },
  ]
}

export default _nav
