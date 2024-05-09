export const wtBasicSalary = (basic_salary, factor) => {
  return (basic_salary / factor) * 100;
};

export const wtGrossSalary = (basic_salary, factor) => {
  return Math.round((basic_salary / 100) * factor);
};

export const wtpaidamount = (loan_amount,interest,balance_amount) => {
  let interestamount = (interest/100) * loan_amount
  let totalamount = (loan_amount + interestamount ) - balance_amount;
  return totalamount;
};
