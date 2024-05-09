import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetEmployeeDegreeSelector({
  value,
  displayValue,
  employee_degrees,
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
        options={employee_degrees}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Degree"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
