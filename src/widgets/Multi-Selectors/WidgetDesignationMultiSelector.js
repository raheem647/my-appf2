import React from 'react'
import Select from 'react-select'

export default function WidgetDesignationMultiSelector({ onChange, Designations,value }) {
    const handleMultiSelect = (options) => {
        if (options.length) {
            if (options[0].value === '*') {
                onChange([...Designations])
            }
            else {
                onChange(options)
            }
        }
        else {
            onChange([])
        }
    }
    return (
        <Select
            isMulti
            options={[{ value: '*', label: 'Select All' }, ...Designations]}
            onChange={handleMultiSelect}
            value={value}
        />
    )
}
