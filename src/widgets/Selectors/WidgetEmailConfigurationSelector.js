import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetEmailConfigurationSelector({
  value,
  displayValue,
  email_types,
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
        options={email_types}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Email Type"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
