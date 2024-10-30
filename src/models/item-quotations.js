export const ItemQuotationModel = {
    party_id:'',
    party:{name:''},
    item_id:0,
    quotation_through:0,
    item_brand_id:'',
    brand:{name:''},
    item_price:'',
    price_valid_till:'',
    payment_terms:'',
    remarks:'',
    attachments: []
  }
  

export const QUOTATION_THROUGH_WHATSAPP = 1;
export const QUOTATION_THROUGH_EMAIL = 2;
export const QUOTATION_THROUGH_HARDCOPY = 3;

export const QUOTATION_THROUGH_NAMES = {
    1: 'Whatsapp',
    2: 'Email',
    3: 'Hard Copy',
};

export const QUOTATION_THROUGH_DROPDOWN_OPTIONS = [
    { value: QUOTATION_THROUGH_WHATSAPP, label: QUOTATION_THROUGH_NAMES[QUOTATION_THROUGH_WHATSAPP] },
    { value: QUOTATION_THROUGH_EMAIL, label: QUOTATION_THROUGH_NAMES[QUOTATION_THROUGH_EMAIL] },
    { value: QUOTATION_THROUGH_HARDCOPY, label: QUOTATION_THROUGH_NAMES[QUOTATION_THROUGH_HARDCOPY] },
];
  