import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetBrandSelector({
  value,
  displayValue,
  item_brands,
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
        options={item_brands}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Brand"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
