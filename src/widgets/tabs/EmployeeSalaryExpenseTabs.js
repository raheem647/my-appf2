import { cilArrowLeft, cilBackspace } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { CButton } from '@coreui/react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BaseListing from 'src/BaseListings'

export default function EmployeeSalaryExpenseTabs(props) {
  const navigate = useNavigate()
  const Base = new BaseListing()

  return (
    <>
      <ul className="nav nav-pills">
        {Base.hasRights('List Employee Salary Expense') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 1 ? 'nav-link active' : 'nav-link'}
              to={`/employee_salary_expenses`}
            >
              Salary Expense
            </Link>
          </li>
        )}
        {Base.hasRights('List Employee Salary Expense View') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 2 ? 'nav-link active' : 'nav-link'}
              to={`/employee_salary_expense_view`}
            >
              Salary Expense View
            </Link>
          </li>
        )}
        {Base.hasRights('List Employee Salary Payment') && (
        <li className="nav-item">
          <Link
            className={props.tab_id === 3 ? 'nav-link active' : 'nav-link'}
            to={`/employee_salary_payment`}
          >
            Salary Payments
          </Link>
        </li>
         )} 
        {Base.hasRights('List Employee Salary Payment View') && (
        <li className="nav-item">
          <Link
            className={props.tab_id === 4 ? 'nav-link active' : 'nav-link'}
            to={`/employee_salary_payment_view`}
          >
            Salary Payments View
          </Link>
        </li>
        )}
        {Base.hasRights('List Employee Salary Detail View') && (
        <li className="nav-item">
          <Link
            className={props.tab_id === 5 ? 'nav-link active' : 'nav-link'}
            to={`/employee_salary_detail_view`}
          >
            Salary Payment Details
          </Link>
        </li>
         )} 
      </ul>
      {/* <br /> */}
      {/* <CButton
        className="btn-sm text-white"
        color="primary"
        onClick={() => navigate(`/employee_attendances/`)}
      >
        <CIcon icon={cilArrowLeft} onClick={() => navigate(`/employee_attendances/`)} />
      </CButton> */}
      <br />
    </>
  )
}
