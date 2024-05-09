import React from 'react'
import Select from 'react-select'

export default function WidgetEmployeeMultiSelector({ onChange, Drivers, value,isDisabled }) {
  const handleMultiSelect = (options) => {
    if (options.length) {
      if (options[0].value === '*') {
        onChange([...Drivers])
      } else {
        onChange(options)
      }
    } else {
      onChange([])
    }
  }
  return (
    <Select
      isMulti
      options={[{ value: '*', label: 'Select All' }, ...Drivers]}
      onChange={handleMultiSelect}
      value={value}
      isDisabled={isDisabled}
    />
  )
}
