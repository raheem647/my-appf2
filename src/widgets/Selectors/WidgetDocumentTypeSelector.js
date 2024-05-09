import React from "react";
import WidgetSelector from "./WidgetSelector";

export default function WidgetDocumentTypeSelector({
  value,
  displayValue,
  document_types,
  onChange,
  viewOnly,
  size,
  reloadDropdownData,
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={document_types}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Document Type"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  );
}
