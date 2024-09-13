import { accountModel } from "./accounts";
import { ItemUnitModel } from "./item-unit";


export const PettyItemModel = {
    item_name: '',
    branch_id: 0,
    branch: { name: '' },
    account_id: 0,
    account: { ...accountModel },
    unit_id: 0,
    unit: { ...ItemUnitModel }
}