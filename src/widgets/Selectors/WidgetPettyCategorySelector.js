import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetPettyCategorySelector({
  value,
  displayValue,
  petty_categories,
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
        options={petty_categories}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Category"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
