import { SaleOrderModel } from "./sale-orders";
import { WarehouseModel } from "./warehouse";

// voucher status
export const SALE_ORDER_DELIVERY_STATUS_JUST_PLACED = 1;
export const SALE_ORDER_DELIVERY_STATUS_APPROVED = 2;
export const SALE_ORDER_DELIVERY_STATUS_CANCELLED = 3;
// export const SALE_ORDER_DELIVERY_STATUS_POSTED = 3;

export const SALE_ORDER_DELIVERY_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
    // 3: 'Posted',
};

export const SALE_ORDER_DELIVERY_STATUS_DROPDOWN_OPTIONS = [
    { value: SALE_ORDER_DELIVERY_STATUS_JUST_PLACED, label: SALE_ORDER_DELIVERY_STATUS_NAME[SALE_ORDER_DELIVERY_STATUS_JUST_PLACED] },
    { value: SALE_ORDER_DELIVERY_STATUS_APPROVED, label: SALE_ORDER_DELIVERY_STATUS_NAME[SALE_ORDER_DELIVERY_STATUS_APPROVED] },
    // { value: SALE_ORDER_DELIVERY_STATUS_POSTED, label: SALE_ORDER_DELIVERY_STATUS_NAME[STATUS_POSTED] },
    { value: SALE_ORDER_DELIVERY_STATUS_CANCELLED, label: SALE_ORDER_DELIVERY_STATUS_NAME[SALE_ORDER_DELIVERY_STATUS_CANCELLED] },
];

export const SALE_ORDER_DELIVERY_CURRENCY_SYMBOL = 'PKR'

export const SaleOrderDeliveryModel = {
    code: 'Auto Generated',
    branch_id: 0,
    branch: { name: '' },
    party_id: null,
    party: { name: '' },
    project_id: null,
    project: { name: '' },
    warehouse_id: 0,
    warehouse: {...WarehouseModel},
    sale_order_id: 0,
    sale_order: { ...SaleOrderModel },
    remarks: '',
    delivery_date: '',
    status: SALE_ORDER_DELIVERY_STATUS_JUST_PLACED,
    approved_at: '',
    approved_by: { name: '' },
    created_by_id: 0,
    created_by: { name: '' },
    updated_by_id: 0,
    updated_by: { name: '' },
    created_at:'',
    manual_do_no:'',
    sale_order_delivery_details: []
}