import React from 'react'
import Select from 'react-select'

export default function WidgetItemBrandsMultiSelector({ onChange, itemBrands, value,isDisabled }) {
  const handleMultiSelect = (options) => {
    if (options.length) {
      if (options[0].value === '*') {
        onChange([...itemBrands])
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
      options={[{ value: '*', label: 'Select All' }, ...itemBrands]}
      onChange={handleMultiSelect}
      value={value}
      isDisabled={isDisabled}
    />
  )
}
