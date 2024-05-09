import React, { useEffect } from 'react'
import { DatePicker, Space, TimePicker } from 'antd'
import moment from 'moment';
import dayjs from 'dayjs';

const WidgetTimePicker = ({ size = 'large', value, setTime, placeholder = "Select Time", className = "",disabledDates }) => {
  const timeFormat = 'HH:mm';
  const onChange = (date, timeString) => {
    setTime(timeString)
  }
  if (className === 'is-invalid') {
    className = 'error'
  }
  return (
    <>
      <Space direction="vertical" style={{ width: '100%' }}>
        <TimePicker
          onChange={onChange}
          size={size}
          defaultValue={value ? dayjs(value, timeFormat) : ''}
          style={{ width: '100%' }}
          placeholder={placeholder}
          status={className}
          getPopupContainer={(triggerNode) => {
            return triggerNode.parentNode
          }}
          disabledDate={disabledDates}
          format={timeFormat}
        />
      </Space>
    </>
  )
}

export default WidgetTimePicker
