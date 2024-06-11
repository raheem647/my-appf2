import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetSalaryDeductionSelector({
  value,
  displayValue,
  SalaryDeductionType,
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
        options={SalaryDeductionType}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Deduction"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
