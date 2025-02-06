import { numberFormat } from 'highcharts';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { toWords } from 'number-to-words';
import { wtFormatMoney, wtFormatMoneyRoundData } from 'src/helpers/commons/utils';

const capitalizeWords = (str) => {
  return str
    .split(' ')
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
};

const capitalizeFirstLetter = (str) => str.charAt(0).toUpperCase() + str.slice(1);


const capitalizeEachWord = (str) => {
  return str.split(/(\s|-|,)/).map(word => capitalizeFirstLetter(word)).join('');
};

const formatChequeDate = (date) => {
  const options = { day: '2-digit', month: 'short', year: 'numeric' };
  return new Date(date).toLocaleDateString('en-GB', options).replace(/ /g, ' - ');
}

const ChequePrintPDF = (data) => {
  
  var accountsPayee=confirm("Do you want to add an Accounts Payee Label?");
  
  const doc = new jsPDF();
  doc.setFont('Helvetica', 'bold') //Header middle branch logo

  const chequeDate = data.chequeDate ? formatChequeDate(data.chequeDate) : "N/A";
  const beneficiaryName = data.beneficiaryName || "N/A";
  const amount = data.amount || 0;

  // Convert amount to words and capitalize each word correctly
  let amountInWords = `*** ${toWords(amount)} Only ***`;
  amountInWords = capitalizeEachWord(amountInWords); // Capitalize first letter of each word



  // const amountInWords = `*** ${capitalizeWords(toWords(amount))} Only ***`;

  doc.setFontSize(10);

  doc.text(beneficiaryName, data.beneficiary_name_x || 113, data.beneficiary_name_y || 15, { angle: data.angle || 270 });
  doc.setFontSize(10);

  doc.text(chequeDate, data.cheque_date_x || 120, data.cheque_date_y || 128, { angle: data.angle || 270 });
  doc.setFontSize(10);
  const maxLineWidth = 100; 
  const amountInWordsLines = doc.splitTextToSize(amountInWords, maxLineWidth);
  const lineHeight = 2.0; // Adjust this value to set the line spacing
  doc.text(amountInWordsLines, data.amount_in_word_x || 105, data.amount_in_word_y || 20, { 
    angle: data.angle || 270,
    lineHeightFactor: lineHeight
  });
  // doc.text(amountInWords, data.amount_in_word_x || 105, data.amount_in_word_y || 20, { angle: data.angle || 270 });
  doc.text(`= ${wtFormatMoneyRoundData(amount,'')}/-`, data.amount_x || 105, data.amount_y || 140, { angle: data.angle || 270 });


  if(accountsPayee){
    doc.line(133, 73, 133, 100);
    doc.text(`Accounts Payee`, 130, 75, { angle: 270 });
    doc.line(129, 73, 129, 100);
  }

  const pdfBlob = doc.output('blob');
  const pdfUrl = URL.createObjectURL(pdfBlob);
  window.open(pdfUrl, '_blank');
}

export default ChequePrintPDF;
