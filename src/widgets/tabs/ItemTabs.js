import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BaseListing from 'src/BaseListings'

export default function ItemTabs(props) {
    const navigate = useNavigate()
    const Base = new BaseListing()

    return (
        <>
            <ul className="nav nav-pills">
                {Base.hasRights('List Items') && (
                    <li className="nav-item">
                        <Link
                            className={props.tab_id === 1 ? 'nav-link active' : 'nav-link'}
                            to={`/items#view:${props.viewId || ''}`}
                        >
                            Item Information
                        </Link>

                    </li>
                )}
                {Base.hasRights('View Items') && (
                    <li className="nav-item">
                        <Link
                            className={props.tab_id === 2 ? 'nav-link active' : 'nav-link'}
                            to={`/item_requisition`}
                            state={{ item_id: props.viewId, item: props.item }}
                        >
                            View Requisition
                        </Link>
                    </li>
                )}
                {Base.hasRights('View Items') && (
                    <li className="nav-item">
                        <Link
                            className={props.tab_id === 3 ? 'nav-link active' : 'nav-link'}
                            to={`/item_purchase_order`}
                            state={{ item_id: props.viewId, item: props.item }}
                        >
                            Purchase History
                        </Link>
                    </li>
                )}
                {Base.hasRights('View Items') && (
                    <li className="nav-item">
                        <Link
                            className={props.tab_id === 4 ? 'nav-link active' : 'nav-link'}
                            to={`/item_quotations`}
                            state={{ item_id: props.viewId, item: props.item }}
                        >
                           Quotations
                        </Link>
                    </li>
                )}
                {/* {Base.hasRights('View Items') && (
                    <li className="nav-item">
                        <Link
                            className={props.tab_id === 2 ? 'nav-link active' : 'nav-link'}
                            to={`/item_sale_orders`}
                            state={{ item_id: props.viewId, item: props.item }}
                        >
                            Sale Orders
                        </Link>
                    </li>
                )} */}
                {/* {Base.hasRights('View Items') && (
                    <li className="nav-item">
                        <Link
                            className={props.tab_id === 3 ? 'nav-link active' : 'nav-link'}
                            to={`/item_deliveries`}
                            state={{ item_id: props.viewId, item: props.item }}
                        >
                            Deliveries
                        </Link>
                    </li>
                )} */}
                {/* {Base.hasRights('View Items') && (
                    <li className="nav-item">
                        <Link
                            className={props.tab_id === 4 ? 'nav-link active' : 'nav-link'}
                            to={`/item_invoices`}
                            state={{ item_id: props.viewId, item: props.item }}
                        >
                            Invoices
                        </Link>
                    </li>
                )} */}
                {/* {Base.hasRights('View Items') && (
                    <li className="nav-item">
                        <Link
                            className={props.tab_id === 5 ? 'nav-link active' : 'nav-link'}
                            to={`/item_ledger`}
                            state={{ item_id: props.viewId, item: props.item }}
                        >
                            Ledger
                        </Link>
                    </li>
                )} */}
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
