export const currencyFormatter = (val, locale='en-US', currencyCode='USD', minimumFractionDigits=0, maximumFractionDigits=0, keepSign=false) => {


    val = (!keepSign && val < 0) ? (val) : val;
    let formatter = new Intl.NumberFormat(locale, {
        style: 'currency',
        currency: currencyCode,
        minimumFractionDigits: minimumFractionDigits,
        maximumFractionDigits: maximumFractionDigits,
    });

    return formatter.format(val);
};

export const currencyFormatterWithOutSymbol = (val, locale='en-US', minimumFractionDigits=0, maximumFractionDigits=0) => {
    let formatter = new Intl.NumberFormat(locale, {
        minimumFractionDigits: minimumFractionDigits,
        maximumFractionDigits: maximumFractionDigits,
    });

    return formatter.format(val);
};