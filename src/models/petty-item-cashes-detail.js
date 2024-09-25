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
    account_id: '',
    account: {name: ''},
    petty_item_id: 0,
    item: {name: ''},
    unit_name: '',
    petty_item_category_id: 0,
    category_name: '',
    price: 0,
    qty: 0,
    total: 0,
    project_id: '',
    project: {name: ''},
    remarks: '',
}