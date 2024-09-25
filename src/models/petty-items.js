import { accountModel } from "./accounts";
import { ItemUnitModel } from "./item-unit";


export const PettyItemModel = {
    name: '',
    branch_id: 0,
    branch: { name: '' },
    account_id: '',
    account: { ...accountModel },
    item_unit_id: 0,
    item_unit:{name:''},
    // petty_item_unit: {...ItemUnitModel },
    category_id: 0,
    petty_item_category: {name: ''}
}