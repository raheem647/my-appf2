import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

export default function EmployeePermissionTabs(props) {
  const navigate = useNavigate()

  return (
    <>
      <ul className="nav nav-pills">
        <li className="nav-item">
          <Link
            className={props.tab_id === 1 ? 'nav-link active' : 'nav-link'}
            to={`/employee_permission_types`}
          >
            Employee Permission Types
          </Link>
        </li>
        <li className="nav-item">
          <Link
            className={props.tab_id === 2 ? 'nav-link active' : 'nav-link'}
            to={`/employee_permissions`}
          >
            Employee Permissions
          </Link>
        </li>
      </ul>
      <br />
      <br />
    </>
  )
}
