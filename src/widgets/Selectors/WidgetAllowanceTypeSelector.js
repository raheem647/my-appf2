import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetAllowanceTypeSelector({
  value,
  displayValue,
  allowanceTypes,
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
        options={allowanceTypes}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Allowance"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
