import { accountModel } from "./accounts";
import { ItemUnitModel } from "./item-unit";


export const PettyItemModel = {
    item_name: '',
    branch_id: 0,
    branch: { name: '' },
    account_id: 0,
    account: { ...accountModel },
    petty_item_unit_id: 0,
    petty_item_unit: { ...ItemUnitModel },
    petty_item_category_id: 0,
    petty_item_category: {name: ''}
}