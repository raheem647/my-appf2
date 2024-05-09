import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetAttendanceMachineSelector({
  value,
  displayValue,
  attendance_machines,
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
        options={attendance_machines}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Attendance Machine"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
