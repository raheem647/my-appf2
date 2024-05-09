import React from 'react'
import Select from 'react-select'

export default function WidgetBranchMultiSelector({ onChange, Branches,value }) {
    const handleMultiSelect = (options) => {
        if (options.length) {
            if (options[0].value === '*') {
                onChange([...Branches])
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
            options={[{ value: '*', label: 'Select All' }, ...Branches]}
            onChange={handleMultiSelect}
            value={value}
        />
    )
}
