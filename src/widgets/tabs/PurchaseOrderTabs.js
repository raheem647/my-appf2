import { cilArrowLeft } from '@coreui/icons'
import CIcon from '@coreui/icons-react'
import { CButton } from '@coreui/react'
import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BaseListing from 'src/BaseListings'

export default function PurchesOrderTab(props) {
  const navigate = useNavigate()
  const Base = new BaseListing()

  return (
    <>
      <ul className="nav nav-pills">
        {Base.hasRights('List Purchase Order') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 1 ? 'nav-link active' : 'nav-link'}
              to={`/purchase_order`}
            >
              Purchase Order
            </Link>
          </li>
        )}
        {Base.hasRights('View Purchase Order') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 2 ? 'nav-link active' : 'nav-link'}
              to={`/purchase_order_details`}
            >
              Purchase Order Details
            </Link>
          </li>
        )}
        {Base.hasRights('View Purchase Order') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 3 ? 'nav-link active' : 'nav-link'}
              to={`/purchase_order_deleted`}
            >
              Deleted PO
            </Link>
          </li>
        )}
        {Base.hasRights('View Purchase Order') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 4 ? 'nav-link active' : 'nav-link'}
              to={`/goods_recevied_note`}
            >
              GRN
            </Link>
          </li>
        )}
        {Base.hasRights('View Purchase Order') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 5 ? 'nav-link active' : 'nav-link'}
              to={`/goods_recevied_note_detail`}
            >
              GRN Details
            </Link>
          </li>
        )}
        {Base.hasRights('View Purchase Order') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 6 ? 'nav-link active' : 'nav-link'}
              to={`/goods_recevied_note_deleted`}
            >
              Deleted GRN
            </Link>
          </li>
        )}
      </ul>
      <br />
    </>
  )
}
