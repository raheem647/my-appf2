import React from 'react';
import { DatePicker, Space } from 'antd';
import dayjs from 'dayjs';

const WidgetDatePicker = ({ size = 'large', value, setDate, placeholder = "Select Date", className = "", disabledDates, disabled, getPopupContainer }) => {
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
        getPopupContainer={getPopupContainer || ((trigger) => trigger.parentNode)} // Ensure it renders within the correct container
        popupStyle={{ zIndex: 9999 }} // Set a high z-index to appear above the modal
      />
    </Space>
  );
};

export default WidgetDatePicker;
