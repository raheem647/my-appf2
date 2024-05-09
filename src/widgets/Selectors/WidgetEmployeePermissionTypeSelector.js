import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetEmployeePermissionTypeSelector({
  value,
  displayValue,
  employee_permission_types,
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
        options={employee_permission_types}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Employee Permission Type"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
