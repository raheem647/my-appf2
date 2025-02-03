import jsPDF from 'jspdf';
import 'jspdf-autotable';
import { toWords } from 'number-to-words';
import { wtFormatMoney, wtFormatMoneyRoundData } from 'src/helpers/commons/utils';

const capitalizeFirstLetter = (str) => str.charAt(0).toUpperCase() + str.slice(1);
const capitalizeEachWord = (str) => {
    return str.split(/(\s|-|,)/).map(word => capitalizeFirstLetter(word)).join('');
  };

const formatChequeDate = (date) => {
    const options = { day: '2-digit', month: 'short', year: 'numeric' };
    return new Date(date).toLocaleDateString('en-GB', options).replace(/ /g, ' - ');
}

const ChequePrintPDFAll = (response) => {
  
  const data = response.data;  // Extract the data array
  const doc = new jsPDF();
  doc.setFont('Helvetica', 'bold') //Header middle branch logo
    data.forEach((cheque, index) => {
        const chequeDate = cheque.cheque_date ? formatChequeDate(cheque.cheque_date) : "N/A";
        const beneficiaryName = cheque.beneficiary_name || "N/A";
        const amount = cheque.amount_paying || 0;
        let amountInWords = `*** ${toWords(amount)} Only ***`;
          amountInWords = capitalizeEachWord(amountInWords); // Capitalize first letter of each word

        doc.setFontSize(10);
        doc.text(beneficiaryName, cheque.beneficiary_name_x || 113,  cheque.beneficiary_name_y || 15, { angle: 270 });
        doc.setFontSize(10);
        doc.text(chequeDate, cheque.cheque_date_x || 120,  cheque.cheque_date_y || 128, { angle: 270 });
        doc.setFontSize(10);
        const maxLineWidth = 100; 
        const amountInWordsLines = doc.splitTextToSize(amountInWords, maxLineWidth);
      
        const lineHeight = 2.0; // Adjust this value to set the line spacing
        doc.text(amountInWordsLines, data.amount_in_word_x || 105, data.amount_in_word_y || 20, { 
          angle: data.angle || 270,
          lineHeightFactor: lineHeight
        });
      
        // doc.text(amountInWords, cheque.amount_in_word_x || 105,   cheque.amount_in_word_y || 20, { angle: 270 });
        doc.text(`= ${wtFormatMoneyRoundData(amount,'')}/-`, cheque.amount_x || 105,   cheque.amount_y || 140, { angle: 270 });

        doc.line(133, 73, 133, 100);
        doc.text(`Accounts Payee`, 130, 75, { angle: 270 });
        doc.line(129, 73, 129, 100);

        if (index < data.length - 1) {
            doc.addPage();  // Add a new page if it's not the last cheque
        }
    });

    window.open(doc.output('bloburl'), '_blank');
}

export default ChequePrintPDFAll;
