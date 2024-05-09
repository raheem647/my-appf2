import { ItemModel } from "./item";
import { ItemBrandModel } from "./item-brand";
import { ItemUnitModel } from "./item-unit";

export const RawEntryDetailModel = {
  item_id: 0,
  item: ItemModel,
  item_name: '',
  item_code: '',
  item_brand_id: 0,
  item_brand: ItemBrandModel,
  item_unit_id: 0,
  item_unit: ItemUnitModel,
  quantity: 0,
  unit_cost: 0,
  total_cost: 0,
  brands: [],
  item_serials: []
}
