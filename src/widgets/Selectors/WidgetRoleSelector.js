import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetRoleSelector({
  value,
  displayValue,
  roles,
  onChange,
  reloadDropdownData,
  viewOnly=false,
  size,
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={roles}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Role"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
