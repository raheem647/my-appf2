import React from 'react'
import CIcon from '@coreui/icons-react'
import {
  cilBank,
  cilBusAlt,
  cilDollar,
  cilFile,
  cilFolder,
  cilMoney,
  cilSettings,
  cilSpeedometer,
  cilUser,
} from '@coreui/icons'
import { CNavGroup, CNavItem, CNavTitle } from '@coreui/react'
import BaseListing from 'src/BaseListings'
import inventories_children from './NavBarRoutes/InventoryRoutes'
import reports_children from './NavBarRoutes/ReportsRoute'
import hr_children from './NavBarRoutes/HrRoutes'
import sales_children from './NavBarRoutes/SalesRoutes'

const base = new BaseListing()
const out = []

out.push({
  component: CNavItem,
  name: 'Dashboard',
  to: '/dashboard',
  icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
  badge: {
    color: 'info',
    text: 'NEW',
  },
})

if (base.hasRights('View Management Dashboard')) {
  out.push({
    component: CNavItem,
    name: 'Management Dashboard',
    icon: <CIcon icon={cilSpeedometer} customClassName="nav-icon" />,
    to: '/reports#code:management-dashboard',
    target: '_blank',
  })
}
//////////////////////// HR ROUTES /////////////////////////

if (hr_children.length > 0) {
  out.push({ component: CNavTitle, name: 'Human Resources' })

  out.push({
    component: CNavGroup,
    name: 'HR',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilUser} />,
    items: hr_children,
  })
}

//////////////////////// Transport Route ////////////////////
if (
  base.hasRights([
    'List Employee On Moves',
    'List Employee International Moves',
    'List Vehicles',
    'List Vehicle Logs',
  ])
) {
  out.push({ component: CNavTitle, name: 'Transports' })
  const transports_children = [] // build Setup Children

  if (base.hasRights('List Employee On Moves')) {
    transports_children.push({
      component: CNavItem,
      name: 'Move Management',
      to: '/employee_on_moves',
    })
  }

  if (base.hasRights('List Employee International Moves')) {
    transports_children.push({
      component: CNavItem,
      name: 'International Move',
      to: '/employee_international_moves',
    })
  }
  if (base.hasRights('List Vehicle Logs')) {
    transports_children.push({
      component: CNavItem,
      name: 'Vehicle Log',
      to: '/vehicle_logs',
    })
  }

  if (base.hasRights('List Vehicles')) {
    transports_children.push({
      component: CNavItem,
      name: 'Vehicles',
      to: '/vehicles',
    })
  }

  out.push({
    component: CNavGroup,
    name: 'Transports',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilBusAlt} />,
    items: transports_children,
  })
}

//////////////////////// FINANCE ROUTES /////////////////////////////////////////////////

if (base.hasRights(['List Vouchers', 'List Bank Transactions', 'List Currencies'])) {
  out.push({ component: CNavTitle, name: 'Financial' })
  const financial_children = [] // build Financial Children


  if (base.hasRights('View Finance Dashboard')) {
    financial_children.push({
      component: CNavItem,
      name: 'View Finance Dashboard',
      to: '/reports#code:finance-dashboard',
      target: '_blank',
    })
  }

  if (base.hasRights('List Vouchers')) {
    financial_children.push({
      component: CNavItem,
      name: 'Vouchers',
      to: '/vouchers',
    })
  }


  if (base.hasRights('List Currencies')) {
    financial_children.push({
      component: CNavItem,
      name: 'Currencies',
      to: '/currencies',
    })
  }


  if (base.hasRights('List Bank Transactions')) {
    financial_children.push({
      component: CNavItem,
      name: 'Bank Transactions',
      to: '/bank_transactions',
    })
  }

  out.push({
    component: CNavGroup,
    name: 'Financial',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilDollar} />,
    items: financial_children,
  })
}

//////////////////////// PURCHASING ////////////////////

if (base.hasRights(['List Internal Requisition'])) {
  out.push({ component: CNavTitle, name: 'Purchasing' })
  const Purchasing_children = [] // build Setup Children
  if (base.hasRights('List Internal Requisition')) {
    Purchasing_children.push({
      component: CNavItem,
      name: 'Internal Requisition',
      to: '/internal_requisition',
    })
  }
  if (base.hasRights('List Internal Requisition')) {
    Purchasing_children.push({
      component: CNavItem,
      name: 'IR Issued',
      to: '/internal_requisition_issued',
    })
  }
  if (base.hasRights('List Internal Requisition')) {
    Purchasing_children.push({
      component: CNavItem,
      name: 'IR Consumed',
      to: '/internal_requisition_consumed',
    })
  }
  if (base.hasRights('List Purchase Order')) {
    Purchasing_children.push({
      component: CNavItem,
      name: 'Purchase Order',
      to: '/purchase_order',
    })
  }
  if (base.hasRights('List Goods Received Note')) {
    Purchasing_children.push({
      component: CNavItem,
      name: 'GRN',
      to: '/goods_recevied_note',
    })
  }
  if (base.hasRights('List Purchase Order Payments')) {
    Purchasing_children.push({
      component: CNavItem,
      name: 'PO Payments',
      to: '/purchase_order_payments',
    })
  }
  out.push({
    component: CNavGroup,
    name: 'Purchasing',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilFolder} />,
    items: Purchasing_children,
  })
}



/////////////////////////////////// BANKING ROUTES //////////////////////////////////
if (base.hasRights(['List Bank Accounts', 'List Cash Accounts', 'List Cheque Books'])) {
  out.push({ component: CNavTitle, name: 'Banking' })
  const banking_children = [] // build banking Children

  if (base.hasRights('List Bank Accounts')) {
    banking_children.push({
      component: CNavItem,
      name: 'Bank Accounts',
      to: '/bank_accounts',
    })
  }

  if (base.hasRights('List Cash Accounts')) {
    banking_children.push({
      component: CNavItem,
      name: 'Cash Accounts',
      to: '/cash_accounts',
    })
  }

  if (base.hasRights('List Cheque Books')) {
    banking_children.push({
      component: CNavItem,
      name: 'Cheque Books',
      to: '/cheque_books',
    })
  }

  out.push({
    component: CNavGroup,
    name: 'Banking',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilBank} />,
    items: banking_children,
  })
}

/////////////////////////////////// RPS ROUTES ///////////////////////////////////////////
if (base.hasRights(['List Rps Companies', 'List Rps Terms', 'List Orders'])) {
  out.push({ component: CNavTitle, name: 'RPS' })
  const rps_children = [] // build rps Children

  if (base.hasRights('List Rps Companies')) {
    rps_children.push({
      component: CNavItem,
      name: 'Rps Companies',
      to: '/rps_companies',
    })
  }

  if (base.hasRights('List Rps Terms')) {
    rps_children.push({
      component: CNavItem,
      name: 'Rps Terms',
      to: '/rps_terms',
    })
  }

  if (base.hasRights('List Orders')) {
    rps_children.push({
      component: CNavItem,
      name: 'Orders',
      to: '/orders',
    })
  }

  out.push({
    component: CNavGroup,
    name: 'RPS',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilMoney} />,
    items: rps_children,
  })
}


if (base.hasRights(['List Petty Cash Category', 'List Petty Cash Item', 'List Petty Cash Request, List Petty Cashes'])) {
  out.push({ component: CNavTitle, name: 'Petty Cash' })
  const petty_children = [] // build Setup Children
  if (base.hasRights('List Petty Cash Category')) {
    petty_children.push({
      component: CNavItem,
      name: 'Petty Category',
      to: '/petty_item_category',
    })
  }
  if (base.hasRights('List Petty Cash Item')) {
    petty_children.push({
      component: CNavItem,
      name: 'Petty Item',
      to: '/petty_item',
    })
  }
  if (base.hasRights('List Petty Cash Request')) {
    petty_children.push({
      component: CNavItem,
      name: 'Petty Request',
      to: '/petty_request',
    })
  }
  if (base.hasRights('List Petty Cashes')) {
    petty_children.push({
      component: CNavItem,
      name: 'Petty Cash',
      to: '/petty_cash',
    })
  }
  out.push({
    component: CNavGroup,
    name: 'Petty Cash',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilFolder} />,
    items: petty_children,
  })
}

if (base.hasRights(['List Employee Salary Expense'])) {
  out.push({ component: CNavTitle, name: 'Salary' })
  const salary_management_children = [] // build Setup Children
  if (base.hasRights('List Employee Salary Expense')) {
    salary_management_children.push({
      component: CNavItem,
      name: 'Salary Expense',
      to: '/employee_salary_expenses',
    })
  }
  out.push({
    component: CNavGroup,
    name: 'Salary Management',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilFolder} />,
    items: salary_management_children,
  })
}
/////////////////////////////////// SETUP ROUTES ////////////////////////////////////
if (
  base.hasRights([
    'List Departments',
    'List Department Permissions',
    'List Designations',
    'List Leave Types',
    'List Employee Permissions',
    'List Employee Degrees',
    'List Document Types',
    'List Shifts',
    'List Holidays',
    'List Allowance Types',
    'List Salary Deduction Type',
    'List Cities',
    'List OT Forms',
    'List Fiscal Years',
    'List Projects',
    'List Gl Accounts',
    'List Banks',
    'List Cheque Printing',
    'List Parties',
    'List Warehouse Permissions',
  ])
) {
  out.push({ component: CNavTitle, name: 'Setup' })
  const setup_children = [] // build Setup Children
  const setup_hr_children = [] // build HR Setup Children
  const setup_finance_children = [] // build Finance Children

  //////////////////////////////////// HR SETUP ROUTE START //////////////////////////////
  if (base.hasRights('List Departments')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Departments',
      to: '/departments',
    })
  }
  if (base.hasRights('List Department Permissions')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Department Permissions',
      to: '/department_permissions',
    })
  }
  if (base.hasRights('List Warehouse Permissions')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Warehouse Permissions',
      to: '/warehouse_permissions',
    })
  }

  if (base.hasRights('List Designations')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Designations',
      to: '/designations',
    })
  }

  if (base.hasRights('List Document Types')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Document Types',
      to: '/document_types',
    })
  }

  if (base.hasRights('List Shifts')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Shifts',
      to: '/shifts',
    })
  }

  if (base.hasRights('List Holidays')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Holidays',
      to: '/holidays',
    })
  }

  if (base.hasRights('List Allowance Types')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Allowance Types',
      to: '/allowance_types',
    })
  }
  if (base.hasRights('List Salary Deduction Type')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Salary Deduction Type',
      to: '/salary_deduction_type',
    })
  }
  if (base.hasRights('List Employee Degrees')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Employee Degree',
      to: '/employee_degrees',
    })
  }

  if (base.hasRights('List Employee Permissions')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Employee Permission',
      to: '/employee_permissions',
    })
  }

  if (base.hasRights('List Leave Types')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Leave Types',
      to: '/leave_types',
    })
  }

  if (base.hasRights('List Cities')) {
    setup_hr_children.push({
      component: CNavItem,
      name: 'Cities',
      to: '/cities',
    })
  }

  if (base.hasRights('List OT Forms')) {
    setup_hr_children.push({
      component: CNavItem,
      name: ' Lock Attendance',
      to: '/ot_forms',
    })
  }

  if (
    base.hasRights([
      'List Departments',
      'List Designations',
      'List Leave Types',
      'List Employee Permissions',
      'List Employee Degrees',
      'List Document Types',
      'List Shifts',
      'List Holidays',
      'List Allowance Types',
      'List Salary Deduction Type',
      'List Cities',
      'List OT Forms',
    ])
  ) {
    setup_children.push({
      component: CNavGroup,
      name: 'HR',
      to: '/base',
      items: setup_hr_children,
    })
  }
  ///////////////////////////////////// HR SETUP END ///////////////////////

  //////////////////////////////////// FINANCE SETUP START /////////////////

  if (base.hasRights('List Banks')) {
    setup_finance_children.push({
      component: CNavItem,
      name: 'Banks',
      to: '/banks',
    })
  }

  if (base.hasRights('List Cheque Printing')) {
    setup_finance_children.push({
      component: CNavItem,
      name: 'Cheque Printing',
      to: '/cheque_printing',
    })
  }

  if (base.hasRights('List Gl Accounts')) {
    setup_finance_children.push({
      component: CNavItem,
      name: 'Accounts',
      to: '/gl_accounts',
    })
  }
  if (base.hasRights('List Configuration')) {
    setup_finance_children.push({
      component: CNavItem,
      name: 'Account Configuration',
      to: '/account_configuration',
    })
  }
  if (base.hasRights('List Projects')) {
    setup_finance_children.push({
      component: CNavItem,
      name: 'Projects',
      to: '/projects',
    })
  }

  if (base.hasRights('List Fiscal Years')) {
    setup_finance_children.push({
      component: CNavItem,
      name: 'Fiscal Years',
      to: '/fiscal_years',
    })
  }

  if (base.hasRights('List Parties')) {
    setup_finance_children.push({
      component: CNavItem,
      name: 'Parties',
      to: '/parties',
    })
  }

  if (base.hasRights('List Pnl Configs')) {
    setup_finance_children.push({
      component: CNavItem,
      name: 'Pnl Configs',
      to: '/pnl_configs',
    })
  }


  if (
    base.hasRights([
      'List Fiscal Years',
      'List Projects',
      'List Gl Accounts',
      'List Banks',
      'List Parties',
      'List Pnl Configs',
    ])
  ) {
    setup_children.push({
      component: CNavGroup,
      name: 'Finance',
      to: '/base',
      items: setup_finance_children,
    })
  }
  //////////////////////////////////// FINANCE SETUP END //////////////////////////
  out.push({
    component: CNavGroup,
    name: 'Setup',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilSettings} />,
    items: setup_children,
  })
}

//////////////////////// Support Center Route ////////////////////
if (base.hasRights(['List Erp Issues'])) {
  out.push({ component: CNavTitle, name: 'Support Center' })
  const support_center_children = [] // build Setup Children

  if (base.hasRights('List Erp Issues')) {
    support_center_children.push({
      component: CNavItem,
      name: 'Erp Issue',
      to: '/erp_issues',
    })
  }

  out.push({
    component: CNavGroup,
    name: 'Support Centers',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilBusAlt} />,
    items: support_center_children,
  })
}

//////////////////////// Internship Route ////////////////////
if (base.hasRights(['List Internships'])) {
  out.push({ component: CNavTitle, name: 'Internship' })
  const internships_children = [] // build Setup Children

  if (base.hasRights('List Internships')) {
    internships_children.push({
      component: CNavItem,
      name: 'Internship Form',
      to: '/internships',
    })
  }

  out.push({
    component: CNavGroup,
    name: 'Internships',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilFolder} />,
    items: internships_children,
  })
}

//////////////////////// Inventory Route ////////////////////

if (inventories_children.length > 0) {
  out.push({ component: CNavTitle, name: 'Inventory' })
  out.push({
    component: CNavGroup,
    name: 'Inventories',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilFolder} />,
    items: inventories_children,
  })
}


/////////////////////// Sales Route //////////////////////////

if (sales_children.length > 0) {
  out.push({ component: CNavTitle, name: 'Sales' })
  out.push({
    component: CNavGroup,
    name: 'Sales',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilFolder} />,
    items: sales_children,
  })
}

//////////////////////// Reports Route ////////////////////
if (reports_children.length > 0) {
  out.push({ component: CNavTitle, name: 'Reports' })
  out.push({
    component: CNavGroup,
    name: 'Reports',
    to: '/employees',
    icon: <CIcon customClassName="nav-icon" icon={cilFile} />,
    items: reports_children,
  })
}

export default out
