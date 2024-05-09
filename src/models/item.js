export const ItemModel = {
    code: '',
    name: '',
    item_class_id: 0,
    item_class: { name: '' },
    item_category_id: 0,
    item_category: { name: '' },
    item_unit_id: 0,
    item_unit: { name: '' },
    description: '',
    model: '',
    nature: 0,
    item_brands: [],
    procurement_type: 0,
    is_serial_required: 0,
    status: 1
}

///////////////// Item Nature
export const ITEM_NATURE_TYPE_INVENTORY = 1;
export const ITEM_NATURE_TYPE_NON_INVENTORY = 2;

export const ITEM_NATURE_TYPE_NAMES = {
    1: 'Inventory',
    2: 'Non-Inventory',
};

export const ITEM_NATURE_TYPE_DROPDOWN_OPTIONS = [
    { value: ITEM_NATURE_TYPE_INVENTORY, label: ITEM_NATURE_TYPE_NAMES[ITEM_NATURE_TYPE_INVENTORY] },
    { value: ITEM_NATURE_TYPE_NON_INVENTORY, label: ITEM_NATURE_TYPE_NAMES[ITEM_NATURE_TYPE_NON_INVENTORY] },
]

/////////////////// Procurement Type
export const ITEM_PROCUREMENT_TYPE_IN_HOUSE = 1;
export const ITEM_PROCUREMENT_TYPE_LOCAL = 2;

export const ITEM_PROCUREMENT_TYPE_NAMES = {
    1: 'In-House',
    2: 'Local'
};

export const ITEM_PROCUREMENT_TYPE_DROPDOWN_OPTIONS = [
    { value: ITEM_PROCUREMENT_TYPE_IN_HOUSE, label: ITEM_PROCUREMENT_TYPE_NAMES[ITEM_PROCUREMENT_TYPE_IN_HOUSE] },
    { value: ITEM_PROCUREMENT_TYPE_LOCAL, label: ITEM_PROCUREMENT_TYPE_NAMES[ITEM_PROCUREMENT_TYPE_LOCAL] },
]

/////////////// Status
export const ITEM_STATUS_IN_ACTIVE = 0;
export const ITEM_STATUS_ACTIVE = 1;

export const ITEM_STATUS_NAMES = {
    0: 'Inactive',
    1: 'Active'
};

export const ITEM_STATUS_DROPDOWN_OPTIONS = [
    { value: ITEM_STATUS_IN_ACTIVE, label: ITEM_STATUS_NAMES[ITEM_STATUS_IN_ACTIVE] },
    { value: ITEM_STATUS_ACTIVE, label: ITEM_STATUS_NAMES[ITEM_STATUS_ACTIVE] },
]


/////////// Is Serial Required
export const ITEM_IS_SERIAL_NOT_REQUIRED = 0;
export const ITEM_IS_SERIAL_REQUIRED = 1;

export const ITEM_IS_SERIAL_REQUIRED_NAMES = {
    0: 'Not Required',
    1: 'Required',
};

export const ITEM_IS_SERIAL_REQUIRED_DROPDOWN_OPTIONS = [
    { value: ITEM_IS_SERIAL_NOT_REQUIRED, label: ITEM_IS_SERIAL_REQUIRED_NAMES[ITEM_IS_SERIAL_NOT_REQUIRED] },
    { value: ITEM_IS_SERIAL_REQUIRED, label: ITEM_IS_SERIAL_REQUIRED_NAMES[ITEM_IS_SERIAL_REQUIRED] },
]