import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetJobTypeSelector({
  value,
  displayValue,
  job_type,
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
        options={job_type}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Job Type"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
