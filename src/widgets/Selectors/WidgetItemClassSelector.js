import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetItemClassSelector({
  value,
  displayValue,
  item_classes,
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
        options={item_classes}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Item Class"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
