import { CNavItem } from '@coreui/react'
import BaseListing from 'src/BaseListings'

const base = new BaseListing()
const sales_children = [] // build Setup Children


if (
    base.hasRights([
        'List Sale Orders',
        'List Sale Order Deliveries',
        'List Sale Order Invoices',
    ])
) {

    if (base.hasRights('List Sale Orders')) {
        sales_children.push({
            component: CNavItem,
            name: 'Sales Orders',
            to: '/sale_orders',
        })
    }

    if (base.hasRights('List Sale Order Deliveries')) {
        sales_children.push({
            component: CNavItem,
            name: 'Deliveries',
            to: '/sale_order_deliveries',
        })
    }

    if (base.hasRights('List Sale Order Invoices')) {
        sales_children.push({
            component: CNavItem,
            name: 'Invoices',
            to: '/sale_order_invoices',
        })
    }
    if (base.hasRights('List Invoice Receipt')) {
        sales_children.push({
            component: CNavItem,
            name: 'Invoice Receipt',
            to: '/invoice_receipt',
        })
    }

}


export default sales_children;