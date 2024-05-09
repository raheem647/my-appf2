import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetReportingToSelector({
  value,
  displayValue,
  reporting_to_id,
  onChange,
  viewOnly,
  reloadDropdownData,
  size,
}) {
  return (
    <React.Fragment>
      <WidgetSelector
        viewOnly={viewOnly || false}
        selectedValue={value}
        displayValue={displayValue}
        options={reporting_to_id}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Reporting To"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
