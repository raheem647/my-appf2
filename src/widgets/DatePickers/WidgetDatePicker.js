import React from 'react';
import { DatePicker, Space } from 'antd';
import dayjs from 'dayjs';

const WidgetDatePicker = ({ size = 'large', value, setDate, placeholder = "Select Date", className = "", disabledDates, disabled,getPopupContainer }) => {
  const dateFormat = 'YYYY-MM-DD';
  const onChange = (date, dateString) => {
    setDate(dateString);
  };

  return (
    <Space direction="vertical" style={{ width: '100%' }}>
      <DatePicker
        onChange={onChange}
        size={size}
        value={value ? dayjs(value, dateFormat) : null}
        style={{ width: '100%' }}
        placeholder={placeholder}
        status={className}
        disabledDate={disabledDates}
        disabled={disabled}
        getPopupContainer={getPopupContainer}
      />
    </Space>
  );
};

export default WidgetDatePicker;
