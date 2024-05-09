import React from 'react'
import WidgetSelector from './WidgetSelector'

export default function WidgetGlGroupSelector({
  value,
  displayValue,
  gl_groups,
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
        options={gl_groups}
        onChange={(values) => onChange(values)}
        reloadDropdownData={() => reloadDropdownData()}
        placeHolder="Select Gl Group"
        showCloudIcon={true}
        size={size}
      />
    </React.Fragment>
  )
}
