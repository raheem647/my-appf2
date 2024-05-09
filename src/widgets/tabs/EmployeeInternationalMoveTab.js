import { cilArrowLeft, cilBackspace } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { CButton } from '@coreui/react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BaseListing from 'src/BaseListings'

export default function EmployeeInternationalMoveTab(props) {
  const navigate = useNavigate()
  const Base = new BaseListing()

  return (
    <>
      <ul className="nav nav-pills">
        {Base.hasRights('View Employee International Moves') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 1 ? 'nav-link active' : 'nav-link'}
              to={`/employee_international_moves`}
            >
                International Move
            </Link>
          </li>
        )}
        {Base.hasRights('View Employee International Moves') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 2 ? 'nav-link active' : 'nav-link'}
              to={`/employee_international_move_details`}
            >
                International Move Details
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
