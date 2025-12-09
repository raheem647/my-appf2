
import { CNavItem } from '@coreui/react'
import BaseListing from 'src/BaseListings'

const base = new BaseListing()
const inventories_children = [] // build Setup Children


if (
    base.hasRights([
        'List Item Classes',
        'List Item Categories',
        'List Item Units',
        'List Item Brands',
        'List Items',
        'List Warehouses',
        'List Tax Heads',
        'List Sale Orders',
        'List Inventory Transfer Request',
    ])
) {


    if (base.hasRights('List Item Classes')) {
        inventories_children.push({
            component: CNavItem,
            name: 'Item Classes',
            to: '/item_classes',
        })
    }

    if (base.hasRights('List Item Categories')) {
        inventories_children.push({
            component: CNavItem,
            name: 'Item Categories',
            to: '/item_categories',
        })
    }

    if (base.hasRights('List Item Units')) {
        inventories_children.push({
            component: CNavItem,
            name: 'Item Units',
            to: '/item_units',
        })
    }

    if (base.hasRights('List Item Brands')) {
        inventories_children.push({
            component: CNavItem,
            name: 'Item Brands',
            to: '/item_brands',
        })
    }

    if (base.hasRights('List Items')) {
        inventories_children.push({
            component: CNavItem,
            name: 'Items',
            to: '/items',
        })
    }

    if (base.hasRights('List Warehouses')) {
        inventories_children.push({
            component: CNavItem,
            name: 'Warehouses',
            to: '/warehouses',
        })
    }

    if (base.hasRights('List Tax Heads')) {
        inventories_children.push({
            component: CNavItem,
            name: 'Tax Heads',
            to: '/tax_heads',
        })
    }

    if (base.hasRights('List Raw Entries')) {
        inventories_children.push({
            component: CNavItem,
            name: 'Raw Entries',
            to: '/raw_entries',
        })
    }
    if (base.hasRights('List Inventory Transfer Request')) {
        inventories_children.push({
            component: CNavItem,
            name: 'Inventory Transfer Request',
            to: '/inventory_transfer_request',
        })
    }

}


export default inventories_children;
