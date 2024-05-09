import { cilArrowLeft, cilBackspace } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { CButton } from '@coreui/react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BaseListing from 'src/BaseListings'

export default function VoucehrsTab(props) {
  const navigate = useNavigate()
  const Base = new BaseListing()

  return (
    <>
      <ul className="nav nav-pills">
        {Base.hasRights('List Vouchers') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 1 ? 'nav-link active' : 'nav-link'}
              to={`/vouchers`}
            >
              Vouchers
            </Link>
          </li>
        )}
        {Base.hasRights('View Vouchers') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 2 ? 'nav-link active' : 'nav-link'}
              to={`/vouchers_details`}
            >
              Voucher Details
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
