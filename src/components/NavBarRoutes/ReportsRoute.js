import { cilMoney, cilUser } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { CNavGroup, CNavItem } from '@coreui/react'
import BaseListing from 'src/BaseListings'

const base = new BaseListing()
const reports_children = [] // build Setup Children


if (
    base.hasRights([
        'View Employee Data Reports',
        'View Designation Tracking Reports',
        'View Detailed Data Report',
        'View Employee On Move Report',
        'View Employee Attendance Report',
        'View Employee Attendance Difference Report',
        'View Employee Late Coming Report',
        'View Employee Early Going Report',
        'View Employee Overtime Report',
        'View Employee Performance Evaluation Report',
        'View Employee Performance Evaluation Detailed Report',
        'View Employee Attendance Analysis Report',
        'View Employee Leave Report',
        'View Employee Leave Detail Report',
        'View Trial Balance',
        'View Account Statement',
        'View Balance Sheet',
        'View Profit And Loss',
        'View Stock Report',
        'View PF Summary Report',
    ])
) {
    const reports_hr_children = []
    const finance_reports_children = []

    if (base.hasRights('View Employee Data Reports')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Employee Data',
            to: '/reports#code:employee-data-report',
            target: '_blank',
        })
    }
    if (base.hasRights('View Detailed Data Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Employee Detailed Data',
            to: '/reports#code:employee-detailed-data-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Designation Tracking Reports')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Designation Tracking',
            to: '/reports#code:designation-tracking-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Employee On Move Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Employee On Move',
            to: '/reports#code:employee-on-move-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Employee Attendance Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Employee Attendance',
            to: '/reports#code:employee-attendance-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Employee Attendance Difference Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Attendance Difference',
            to: '/reports#code:employee-attendance-difference-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Employee Late Coming Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Late Coming',
            to: '/reports#code:employee-late-coming-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Employee Early Going Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Early Going',
            to: '/reports#code:employee-early-going-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Overtime Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Overtime',
            to: '/reports#code:overtime-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Employee Performance Evaluation Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Performance Evaluation',
            to: '/reports#code:employee-performance-evaluation-report',
            target: '_blank',
        })
    }
    if (base.hasRights('View Employee Performance Evaluation Detailed Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Performance Details',
            to: '/reports#code:employee-performance-details-report',
            target: '_blank',
        })
    }
    if (base.hasRights('View Employee Attendance Analysis Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Attendance Analysis',
            to: '/reports#code:employee-attendance-analysis-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Employee Leave Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Leave Report',
            to: '/reports#code:employee-leave-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Employee Leave Detail Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Leave Detail Report',
            to: '/reports#code:employee-leave-detail-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Vehicle Logs')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Vehicle Log Report',
            to: '/reports#code:vehicle-log-report',
            target: '_blank',
        })
    }

    if (base.hasRights('View Employee Family Detail Reports')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Employee Family',
            to: '/reports#code:employee-family-details-report',
            target: '_blank',
        })
    }


    if (base.hasRights('View Resignation Report')) {
        reports_hr_children.push({
            component: CNavItem,
            name: 'Resignation Report',
            to: '/reports#code:resignation-report',
            target: '_blank',
        })
    }
    if (base.hasRights('View Trial Balance')) {
        finance_reports_children.push({
            component: CNavItem,
            name: 'Trial Balance',
            to: '/reports#code:trial-balance',
            target: '_blank',
        })
    }

    if (base.hasRights('View Account Statement')) {
        finance_reports_children.push({
            component: CNavItem,
            name: 'Account Statment',
            to: '/reports#code:account-statement',
            target: '_blank',
        })
    }

    if (base.hasRights('View Balance Sheet')) {
        finance_reports_children.push({
            component: CNavItem,
            name: 'Balance Sheet',
            to: '/reports#code:balance-sheet',
            target: '_blank',
        })
    }

    if (base.hasRights('View Profit And Loss')) {
        finance_reports_children.push({
            component: CNavItem,
            name: 'Profit And Loss',
            to: '/reports#code:profit-and-loss',
            target: '_blank',
        })
    }

    if (base.hasRights('View Stock Report')) {
        finance_reports_children.push({
            component: CNavItem,
            name: 'Stock Report',
            to: '/reports#code:stock-report',
            target: '_blank',
        })
    }
    if (base.hasRights('View PF Summary Report')) {
        finance_reports_children.push({
            component: CNavItem,
            name: 'PFSummary Report',
            to: '/reports#code:pfsummary-report',
            target: '_blank',
        })
    }

    // Pushing all the HR reports children into the root node
    if (
        base.hasRights([
            'View Employee Data Reports',
            'View Designation Tracking Reports',
            'View Detailed Data Report',
            'View Employee On Move Report',
            'View Employee Attendance Report',
            'View Employee Attendance Difference Report',
            'View Employee Late Coming Report',
            'View Employee Early Going Report',
            'View Employee Overtime Report',
            'View Employee Performance Evaluation Report',
            'View Employee Performance Evaluation Detailed Report',
            'View Employee Attendance Analysis Report',
            'View Employee Leave Report',
            'View Employee Leave Detail Report',
        ])
    ) {
        reports_children.push({
            component: CNavGroup,
            name: 'HR Reports',
            to: '/base',
            icon: <CIcon customClassName="nav-icon" icon={cilUser} />,
            items: reports_hr_children,
        })
    }

    //pushing all the finance reports children into the root node
    if (
        base.hasRights([
            'View Trial Balance',
            'View Account Statement',
            'View Balance Sheet',
            'View Profit And Loss',
            'View Stock Report',
            'View PF Summary Report',
        ])
    ) {
        reports_children.push({
            component: CNavGroup,
            name: 'Finance Reports',
            to: '/base',
            icon: <CIcon customClassName="nav-icon" icon={cilMoney} />,
            items: finance_reports_children,
        })
    }

}


export default reports_children;
