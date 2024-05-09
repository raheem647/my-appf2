import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetItemCategorySelector({
  value,
  displayValue,
  item_categories,
  onChange,
  reloadDropdownData,
  viewOnly,
  size,
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={item_categories}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Item Category"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
