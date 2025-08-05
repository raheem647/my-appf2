import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BaseListing from 'src/BaseListings'

export default function POTabs(props) {
  const navigate = useNavigate()
  const Base = new BaseListing()

  return (
    <>
      <ul className="nav nav-pills" style={{ height: '20px' }}>
        {Base.hasRights('View Purchase Order') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 1 ? 'nav-link active' : 'nav-link'}
              to={`/purchase_order#view:${props.viewId || ''}`}
              state={{ po_id: props.viewId, po: props.po }}
            >
              PO Detail
            </Link>
          </li>
        )}
        {Base.hasRights('Summary Purchase Order') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 2 ? 'nav-link active' : 'nav-link'}
              to="/purchase_order_summary"
              state={{ po_id: props.viewId, po: props.po }}
            >
              Summary
            </Link>
          </li>
        )}
        {Base.hasRights('Comments Purchase Order') && (
          <li className="nav-item">
            <Link
              className={props.tab_id === 3 ? 'nav-link active' : 'nav-link'}
              to="/purchase_order_comments"
              state={{ po_id: props.viewId, po: props.po }}
            >
              Comments
            </Link>
          </li>
        )}
      </ul>
      <br />
    </>
  )
}
