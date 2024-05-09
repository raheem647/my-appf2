import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetUserSelector({
  value,
  displayValue,
  users,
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
        options={users}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select User"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
