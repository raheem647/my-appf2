import jsPDF from 'jspdf'
import moment from 'moment'

const SecurityClearanceForm = (pdfdata) => {
  const pdf = new jsPDF()
  let addresses = []

  if (pdfdata.permanent_address !== '' && pdfdata.permanent_address !== null) {
    addresses.push(pdfdata.permanent_address)
  }

  if (pdfdata.resident_address !== '' && pdfdata.resident_address !== null) {
    addresses.push(pdfdata.resident_address)
  }

  const today = moment()
  const currentDate = today.format('DD-MM-YYYY')
  if (addresses.length) {
    for (let i = 0; i < addresses.length; i++) {
      pdf.setFontSize(14)
      pdf.setFont('times', 'bold')
      const pagewidth = pdf.internal.pageSize.width
      const text1 = 'WAH INDUSTRIES LIMITED'
      const text1width = pdf.getTextWidth(text1)
      // Add header text centered horizontally with padding

      pdf.text(text1, pagewidth / 2 - text1width / 2, 10)
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(73, 10.5 + 0.5, 138, 10.5 + 0.5) // Draw the line
      const text2 = 'WAH CANTT'
      const text1width2 = pdf.getTextWidth(text2)
      pdf.text(text2, pagewidth / 2 - text1width2 / 2 - 1.5, 15)
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(90, 15.5 + 0.5, 118, 15.5 + 0.5) // Draw the line
      pdf.setFontSize(12)
      const padding = 20
      pdf.setFont('times', 'normal')
      const officerText2 = 'The Station House Officer,'
      pdf.text(officerText2, 18, 35)

      const lineYCoordinate2 = 35 // Adjusted y-coordinate with padding
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(65, lineYCoordinate2, 18 + 105, lineYCoordinate2) // Draw the line

      const officerDate = currentDate
      const officerText = 'Date :' + officerDate
      const officerYCoordinate = 35 // Adjusted y-coordinate with padding
      pdf.text(officerText, 153, officerYCoordinate)
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(155 + 8, 35 + 0.5, 183, 35 + 0.5) // Draw the line

      const Subjectlabel = 'Subject:-'
      pdf.setFontSize(11)
      const subjectcontent = 'VERIFICATION OF CHARACTER AND ANTECEDENTS'
      pdf.text(Subjectlabel, 18, 54)
      pdf.setFont('times', 'bold') // Replace "helvetica" with the actual font family you are using
      pdf.text(subjectcontent, 35, 53)
      pdf.setFont('times', 'normal') // Replace "helvetica" with the actual font family you are using

      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.5) // Set line width
      pdf.line(35, 54 + 0.5, 135, 54 + 0.5) // Draw the line

      pdf.setFont('times', 'normal')
      const fullNote = `
       Dear Sir,
   
       \t      We are a Government Establishment and would like to request you to verify character 
       and antecedents of the undermentioned individual who has applied for employment / who is an 
       employee in this organization,and return the overleaf form duly completed as early as possible
       for which thank you so much.`
      pdf.setFontSize(13)
      pdf.text(fullNote, 13, 62)

      pdf.setFontSize(11)

      const uname = pdfdata.full_name
      const namelabel = 'Name '
      pdf.text(namelabel, 18, 114)
      pdf.setFont('times', 'bold')
      pdf.text(uname, 31, 113)
      pdf.setFont('times', 'normal')
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(30, 114 + 0.5, 86, 114 + 0.5) // Draw the line

      // const ucaste='Mangi';
      const castelabel = 'Cast '
      pdf.text(castelabel, 90, 114)
      // pdf.text(ucaste, 103, 113);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(90 + 12, 114 + 0.5, 130, 114 + 0.5) // Draw the line

      const uage = pdfdata.age
      const agelabel = 'Age '
      pdf.text(agelabel, 132, 114)
      pdf.setFont('times', 'bold')
      pdf.text(uage, 141, 113)
      pdf.setFont('times', 'normal')
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(131 + 9, 114 + 0.5, 185, 114 + 0.5) // Draw the line

      const dateofbirth = pdfdata.date_of_birth
      const parsedDate = moment(dateofbirth)
      const formattedDate = parsedDate.format('MMM DD, YYYY')

      const doblabel = 'Date Of Birth'
      pdf.text(doblabel, 18, 124)
      pdf.setFont('times', 'bold')
      pdf.text(formattedDate, 43, 123)
      pdf.setFont('times', 'normal')
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(41, 124 + 0.5, 96, 124 + 0.5) // Draw the line

      const fname = pdfdata.father
      const fnamelabel = 'Father Name '
      pdf.text(fnamelabel, 102, 124)
      pdf.setFont('times', 'bold')
      pdf.text(fname, 128, 123)
      pdf.setFont('times', 'normal')

      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(114 + 12, 124 + 0.5, 180, 124 + 0.5) // Draw the line

      const address = addresses[i]

      const addresslabel = 'Address'
      pdf.text(addresslabel, 18, 134)
      pdf.setFont('times', 'bold')
      pdf.text(address, 34, 133)
      pdf.setFont('times', 'normal')
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(33, 134 + 0.5, 185, 134 + 0.5) // Draw the line

      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(18, 144 + 0.5, 185, 144 + 0.5) // Draw the line

      // const identificationmark='Mole On Right Eye Light Gray';
      const identificationlabel = 'Identification Marks'
      pdf.text(identificationlabel, 18, 154)
      // pdf.text(identificationmark, 54, 153);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(53, 154 + 0.5, 185, 154 + 0.5) // Draw the line

      // const thana='Any Thana is not available';
      const thanalabel = 'This individual left Thana'
      pdf.text(thanalabel, 18, 164)
      // pdf.text(thana, 63, 163);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(62, 164 + 0.5, 165, 164 + 0.5) // Draw the line

      // const reside='Reside data';
      const residelabel = 'to reside at '
      pdf.text(residelabel, 166, 164)
      // pdf.text(reside, 128, 123);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(18, 174 + 0.5, 80, 174 + 0.5) // Draw the line

      // const duration='10 year 10 Month 10 Days';
      const durationlabel = 'during the year of '
      pdf.text(durationlabel, 82, 174)
      // pdf.text(duration, 115, 173);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(114, 174 + 0.5, 185, 174 + 0.5) // Draw the line

      const nic = pdfdata.cnic
      const niclabel = 'N.I.C NO'
      pdf.text(niclabel, 18, 184)
      pdf.setFont('times', 'bold')
      pdf.text(nic, 36, 183)
      pdf.setFont('times', 'normal')
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(35, 184 + 0.5, 64, 184 + 0.5) // Draw the line

      const perticulers = 'Particulars of any previous'
      pdf.text(perticulers, 18, 197)

      const Governmentservice = 'Government Service etc'
      pdf.text(Governmentservice, 18, 202)

      const circle00 = '\t\t\t\t\t\t()'
      pdf.text(circle00, 18, 197)

      const circle0 = '\t\t\t\t\t\t()'
      pdf.text(circle0, 18, 202)

      const circle1 = '\t\t\t\t\t\t()'
      pdf.text(circle1, 18, 207)

      const circle2 = '\t\t\t\t\t\t()'
      pdf.text(circle2, 18, 212)

      const circle3 = '\t\t\t\t\t\t()'
      pdf.text(circle3, 18, 217)

      const circle4 = '\t\t\t\t\t\t()'
      pdf.text(circle4, 18, 222)

      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(18, 227 + 0.5, 185, 227 + 0.5) // Draw the line

      //    const officerDate2 = '12-12-2021';
      const datelabel2 = 'Date '
      pdf.text(datelabel2, 18, 237)
      //    pdf.text(officerDate2, 30, 236);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(29, 237 + 0.5, 100, 237 + 0.5) // Draw the line

      //    const officerDate2 = '12-12-2021';
      const Signature = 'Signature '
      pdf.text(Signature, 102, 237)
      //    pdf.text(officerDate2, 30, 236);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(118, 237 + 0.5, 185, 237 + 0.5) // Draw the line

      const station = 'Station '
      pdf.text(station, 18, 247)
      //    pdf.text(officerDate2, 30, 236);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(31, 247 + 0.5, 100, 247 + 0.5) // Draw the line

      //    const officerDate2 = '12-12-2021';
      const designation = 'Designation '
      pdf.text(designation, 102, 247)
      //    pdf.text(officerDate2, 30, 236);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(124, 247 + 0.5, 185, 247 + 0.5) // Draw the line

      pdf.addPage()

      const character = 'CHARACTER CERTIFICATE'
      const characterw = pdf.getTextWidth(character)
      pdf.text(character, pagewidth / 2 - characterw / 2, 30)

      const pauth = '(To be filled in by Police Authorities)'
      const pauthw = pdf.getTextWidth(pauth)
      pdf.text(pauth, pagewidth / 2 - pauthw / 2, 38)

      //    const name2= "MUHAMMAD ALI";
      const name2label = 'Name '
      pdf.text(name2label, 18, 48)
      //    pdf.text(name2,30,47);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(29, 48 + 0.5, 100, 48 + 0.5) // Draw the line

      //    const fname2= "MUHAMMAD NOOR";
      const fname2label = 'Father Name '
      pdf.text(fname2label, 102, 48)
      //    pdf.text(fname2,124,47);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(124, 48 + 0.5, 183, 48 + 0.5) // Draw the line

      //    const village= "New City";
      const villagelabel = 'Village '
      pdf.text(villagelabel, 18, 58)
      //    pdf.text(village,31,57);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(30, 58 + 0.5, 100, 58 + 0.5) // Draw the line

      //    const postoffice= "P O Padidan";
      const postofficelabel = 'Post office '
      pdf.text(postofficelabel, 102, 58)
      //    pdf.text(postoffice,122,57);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(120, 58 + 0.5, 183, 58 + 0.5) // Draw the line

      //    const pstation= "New Hyderabad";
      const pstationlabel = 'Police Station '
      pdf.text(pstationlabel, 18, 68)
      //    pdf.text(pstation,43,67);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(41, 68 + 0.5, 100, 68 + 0.5) // Draw the line

      //    const rstation= "P O Padidan";
      const rstationlabel = 'Railway Station '
      pdf.text(rstationlabel, 102, 68)
      //    pdf.text(rstation,129,67);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(128, 68 + 0.5, 183, 68 + 0.5) // Draw the line

      //    const tehsil= "Hyderabad";
      const tehsillabel = 'Tehsil '
      pdf.text(tehsillabel, 18, 78)
      //    pdf.text(tehsil,30,77);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(29, 78 + 0.5, 100, 78 + 0.5) // Draw the line

      //    const district= "Naushah Feroze Padidan";
      const districtlabel = 'District'
      pdf.text(districtlabel, 102, 78)
      //    pdf.text(district,114,77);
      pdf.setDrawColor(0) // Set draw color to black
      pdf.setLineWidth(0.1) // Set line width
      pdf.line(115, 78 + 0.5, 183, 78 + 0.5) // Draw the line

      const lastpoints = `
       1. Is there any reason to believe that the candidate / employee is not a Pakistani and has spent
   
           the majority portion of his / her adult life in India ? ______________________
   
       2. Please state any known alternative name ____________________________________
   
       3. Has he ever been connected with any anti-Government Activities ? _______________
   
       4. Does he / she bear good moral character in his / her village _____________________
   
       ______________________________________________________________________________________
   
       1. Is there anything against him / her in the police record? If so, state particulars?
   
       ______________________________________________________________________________________
   
       2. How long has the candidate / employee resided at his / her present address __________________
   
   
       _______________________________________________________________________________
   
   
   
   
       \t\t\t\t\t\t\t\t\t\t\t\t\t\tSignature ______________________
       \t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t(S.H.O)
       `

      pdf.text(lastpoints, 14, 84)
      if (addresses.length > 1) {
        pdf.addPage()
      }
    }
  } else {
    pdf.setFontSize(14)
    pdf.setFont('times', 'bold')
    const pagewidth = pdf.internal.pageSize.width
    const text1 = 'WAH INDUSTRIES LIMITED'
    const text1width = pdf.getTextWidth(text1)
    // Add header text centered horizontally with padding

    pdf.text(text1, pagewidth / 2 - text1width / 2, 10)
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(73, 10.5 + 0.5, 138, 10.5 + 0.5) // Draw the line
    const text2 = 'WAH CANTT'
    const text1width2 = pdf.getTextWidth(text2)
    pdf.text(text2, pagewidth / 2 - text1width2 / 2 - 1.5, 15)
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(90, 15.5 + 0.5, 118, 15.5 + 0.5) // Draw the line
    pdf.setFontSize(12)
    const padding = 20
    pdf.setFont('times', 'normal')
    const officerText2 = 'The Station House Officer,'
    pdf.text(officerText2, 18, 35)

    const lineYCoordinate2 = 35 // Adjusted y-coordinate with padding
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(65, lineYCoordinate2, 18 + 105, lineYCoordinate2) // Draw the line

    const officerDate = currentDate
    const officerText = 'Date :' + officerDate
    const officerYCoordinate = 35 // Adjusted y-coordinate with padding
    pdf.text(officerText, 153, officerYCoordinate)
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(155 + 8, 35 + 0.5, 183, 35 + 0.5) // Draw the line

    const Subjectlabel = 'Subject:-'
    pdf.setFontSize(11)
    const subjectcontent = 'VERIFICATION OF CHARACTER AND ANTECEDENTS'
    pdf.text(Subjectlabel, 18, 54)
    pdf.setFont('times', 'bold') // Replace "helvetica" with the actual font family you are using
    pdf.text(subjectcontent, 35, 53)
    pdf.setFont('times', 'normal') // Replace "helvetica" with the actual font family you are using

    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.5) // Set line width
    pdf.line(35, 54 + 0.5, 135, 54 + 0.5) // Draw the line

    pdf.setFont('times', 'normal')
    const fullNote = `
       Dear Sir,
   
       \t      We are a Government Establishment and would like to request you to verify character 
       and antecedents of the undermentioned individual who has applied for employment / who is an 
       employee in this organization,and return the overleaf form duly completed as early as possible
       for which thank you so much.`
    pdf.setFontSize(13)
    pdf.text(fullNote, 13, 62)

    pdf.setFontSize(11)

    const uname = pdfdata.full_name
    const namelabel = 'Name '
    pdf.text(namelabel, 18, 114)
    pdf.setFont('times', 'bold')
    pdf.text(uname, 31, 113)
    pdf.setFont('times', 'normal')
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(30, 114 + 0.5, 86, 114 + 0.5) // Draw the line

    // const ucaste='Mangi';
    const castelabel = 'Cast '
    pdf.text(castelabel, 90, 114)
    // pdf.text(ucaste, 103, 113);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(90 + 12, 114 + 0.5, 130, 114 + 0.5) // Draw the line

    const uage = pdfdata.age
    const agelabel = 'Age '
    pdf.text(agelabel, 132, 114)
    pdf.setFont('times', 'bold')
    pdf.text(uage, 141, 113)
    pdf.setFont('times', 'normal')
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(131 + 9, 114 + 0.5, 185, 114 + 0.5) // Draw the line

    const dateofbirth = pdfdata.date_of_birth
    const parsedDate = moment(dateofbirth)
    const formattedDate = parsedDate.format('MMM DD, YYYY')

    const doblabel = 'Date Of Birth'
    pdf.text(doblabel, 18, 124)
    pdf.setFont('times', 'bold')
    pdf.text(formattedDate, 43, 123)
    pdf.setFont('times', 'normal')
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(41, 124 + 0.5, 96, 124 + 0.5) // Draw the line

    const fname = pdfdata.father
    const fnamelabel = 'Father Name '
    pdf.text(fnamelabel, 102, 124)
    pdf.setFont('times', 'bold')
    pdf.text(fname, 128, 123)
    pdf.setFont('times', 'normal')

    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(114 + 12, 124 + 0.5, 180, 124 + 0.5) // Draw the line

    // const address = addresses[i];

    const addresslabel = 'Address'
    pdf.text(addresslabel, 18, 134)
    pdf.setFont('times', 'bold')
    // pdf.text(address, 34, 133);
    pdf.setFont('times', 'normal')
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(33, 134 + 0.5, 185, 134 + 0.5) // Draw the line

    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(18, 144 + 0.5, 185, 144 + 0.5) // Draw the line

    // const identificationmark='Mole On Right Eye Light Gray';
    const identificationlabel = 'Identification Marks'
    pdf.text(identificationlabel, 18, 154)
    // pdf.text(identificationmark, 54, 153);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(53, 154 + 0.5, 185, 154 + 0.5) // Draw the line

    // const thana='Any Thana is not available';
    const thanalabel = 'This individual left Thana'
    pdf.text(thanalabel, 18, 164)
    // pdf.text(thana, 63, 163);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(62, 164 + 0.5, 165, 164 + 0.5) // Draw the line

    // const reside='Reside data';
    const residelabel = 'to reside at '
    pdf.text(residelabel, 166, 164)
    // pdf.text(reside, 128, 123);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(18, 174 + 0.5, 80, 174 + 0.5) // Draw the line

    // const duration='10 year 10 Month 10 Days';
    const durationlabel = 'during the year of '
    pdf.text(durationlabel, 82, 174)
    // pdf.text(duration, 115, 173);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(114, 174 + 0.5, 185, 174 + 0.5) // Draw the line

    const nic = pdfdata.cnic
    const niclabel = 'N.I.C NO'
    pdf.text(niclabel, 18, 184)
    pdf.setFont('times', 'bold')
    pdf.text(nic, 36, 183)
    pdf.setFont('times', 'normal')
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(35, 184 + 0.5, 64, 184 + 0.5) // Draw the line

    const perticulers = 'Particulars of any previous'
    pdf.text(perticulers, 18, 197)

    const Governmentservice = 'Government Service etc'
    pdf.text(Governmentservice, 18, 202)

    const circle00 = '\t\t\t\t\t\t()'
    pdf.text(circle00, 18, 197)

    const circle0 = '\t\t\t\t\t\t()'
    pdf.text(circle0, 18, 202)

    const circle1 = '\t\t\t\t\t\t()'
    pdf.text(circle1, 18, 207)

    const circle2 = '\t\t\t\t\t\t()'
    pdf.text(circle2, 18, 212)

    const circle3 = '\t\t\t\t\t\t()'
    pdf.text(circle3, 18, 217)

    const circle4 = '\t\t\t\t\t\t()'
    pdf.text(circle4, 18, 222)

    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(18, 227 + 0.5, 185, 227 + 0.5) // Draw the line

    //    const officerDate2 = '12-12-2021';
    const datelabel2 = 'Date '
    pdf.text(datelabel2, 18, 237)
    //    pdf.text(officerDate2, 30, 236);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(29, 237 + 0.5, 100, 237 + 0.5) // Draw the line

    //    const officerDate2 = '12-12-2021';
    const Signature = 'Signature '
    pdf.text(Signature, 102, 237)
    //    pdf.text(officerDate2, 30, 236);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(118, 237 + 0.5, 185, 237 + 0.5) // Draw the line

    const station = 'Station '
    pdf.text(station, 18, 247)
    //    pdf.text(officerDate2, 30, 236);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(31, 247 + 0.5, 100, 247 + 0.5) // Draw the line

    //    const officerDate2 = '12-12-2021';
    const designation = 'Designation '
    pdf.text(designation, 102, 247)
    //    pdf.text(officerDate2, 30, 236);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(124, 247 + 0.5, 185, 247 + 0.5) // Draw the line

    pdf.addPage()

    const character = 'CHARACTER CERTIFICATE'
    const characterw = pdf.getTextWidth(character)
    pdf.text(character, pagewidth / 2 - characterw / 2, 30)

    const pauth = '(To be filled in by Police Authorities)'
    const pauthw = pdf.getTextWidth(pauth)
    pdf.text(pauth, pagewidth / 2 - pauthw / 2, 38)

    //    const name2= "MUHAMMAD ALI";
    const name2label = 'Name '
    pdf.text(name2label, 18, 48)
    //    pdf.text(name2,30,47);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(29, 48 + 0.5, 100, 48 + 0.5) // Draw the line

    //    const fname2= "MUHAMMAD NOOR";
    const fname2label = 'Father Name '
    pdf.text(fname2label, 102, 48)
    //    pdf.text(fname2,124,47);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(124, 48 + 0.5, 183, 48 + 0.5) // Draw the line

    //    const village= "New City";
    const villagelabel = 'Village '
    pdf.text(villagelabel, 18, 58)
    //    pdf.text(village,31,57);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(30, 58 + 0.5, 100, 58 + 0.5) // Draw the line

    //    const postoffice= "P O Padidan";
    const postofficelabel = 'Post office '
    pdf.text(postofficelabel, 102, 58)
    //    pdf.text(postoffice,122,57);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(120, 58 + 0.5, 183, 58 + 0.5) // Draw the line

    //    const pstation= "New Hyderabad";
    const pstationlabel = 'Police Station '
    pdf.text(pstationlabel, 18, 68)
    //    pdf.text(pstation,43,67);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(41, 68 + 0.5, 100, 68 + 0.5) // Draw the line

    //    const rstation= "P O Padidan";
    const rstationlabel = 'Railway Station '
    pdf.text(rstationlabel, 102, 68)
    //    pdf.text(rstation,129,67);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(128, 68 + 0.5, 183, 68 + 0.5) // Draw the line

    //    const tehsil= "Hyderabad";
    const tehsillabel = 'Tehsil '
    pdf.text(tehsillabel, 18, 78)
    //    pdf.text(tehsil,30,77);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(29, 78 + 0.5, 100, 78 + 0.5) // Draw the line

    //    const district= "Naushah Feroze Padidan";
    const districtlabel = 'District'
    pdf.text(districtlabel, 102, 78)
    //    pdf.text(district,114,77);
    pdf.setDrawColor(0) // Set draw color to black
    pdf.setLineWidth(0.1) // Set line width
    pdf.line(115, 78 + 0.5, 183, 78 + 0.5) // Draw the line

    const lastpoints = `
       1. Is there any reason to believe that the candidate / employee is not a Pakistani and has spent
   
           the majority portion of his / her adult life in India ? ______________________
   
       2. Please state any known alternative name ____________________________________
   
       3. Has he ever been connected with any anti-Government Activities ? _______________
   
       4. Does he / she bear good moral character in his / her village _____________________
   
       ______________________________________________________________________________________
   
       1. Is there anything against him / her in the police record? If so, state particulars?
   
       ______________________________________________________________________________________
   
       2. How long has the candidate / employee resided at his / her present address __________________
   
   
       _______________________________________________________________________________
   
   
   
   
       \t\t\t\t\t\t\t\t\t\t\t\t\t\tSignature ______________________
       \t\t\t\t\t\t\t\t\t\t\t\t\t\t\t\t(S.H.O)
       `

    pdf.text(lastpoints, 14, 84)
  }

  pdf.save('SecurityClearanceForm.pdf')
}

export default SecurityClearanceForm
