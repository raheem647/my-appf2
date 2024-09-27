export const PETTY_CASH_Detail_STATUS_NAME = {
    1: 'Just Placed',
    2: 'Approved',
    3: 'Cancelled',
};


export const PETTY_CASH_DETAIL_JUST_PLACED = 1;
export const PETTY_CASH_DETAIL_APPROVED = 2;
export const PETTY_CASH_DETAIL_REJECTED = 3;

export const PettyItemCashesDetailModel = {
    petty_detail_id: 0,
    is_checked: '',
    petty_cash_id: 0,
    date: '',
    petty_item_category_id: 0,
    petty_item_category: {name: ''},
    petty_item_id: 0,
    petty_item: {name: ''},
    item_unit_id: 0,
    item_unit_name: null,

    // item_unit: {name: ''},
    price: 0,
    qty: 0,
    total: 0,
    project_id: '',
    project: {name: ''},
    remarks: '',
}