import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetCompanySelector({
  value,
  displayValue,
  companies,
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
        options={companies}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Company"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
