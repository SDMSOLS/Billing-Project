import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../apiUrls/const";


@Component({
  selector: 'app-remitancestatement',
  templateUrl: './remitancestatement.component.html',
  styleUrls: ['./remitancestatement.component.css']
})
export class RemitancestatementComponent implements OnInit {
  titles = 'Angular Search Using ng2-search-filter';
  Math = Math; // Add this in your component class
  searchText: any;
  btnValue: boolean = true;
  purchaseDetailsForm: FormGroup | any;
  purchaseDetailsFormOne: FormGroup | any;
  saveBtn: any;
  status: any;
  purchaseDetailsList: any;
  invoiceRecordId: any;
  imgUrl: any;
  purchaseDetailsReport: any;
  bagWeightValue: any;
  materialAmount: any;
  rebateForFFA: any;
  productId: any;
  accountRate: any;
  netBillAmount: any;
  rebateForOil: any;
  premiumForOil: any;
  sgstAmount: any;
  cgstAmount: any;
  grossBilledAmount: any;
  payableAmount: any;
  amountInWords: any;
  partyDetailsList: any = [];
  partyNameList: any;
  partyNameId: any;
  partyId: any;
  modal: any;
  netRate: any;
  noteType: any;
  organizationDetails: any;
  userId: any;
  printSectionOpen: any = 0;
  sgstDibitCreditAmount: any = 0;
  cgstDibitCreditAmount: any = 0;
  totalDeitCreditAmount: any = 0;
  rateDifferenceAmount: any = 0;
  amountDeitCreditInWords: any;
  rebateForOilValue: any;
  igstAmount: any;
  igstDibitCreditAmount: any;
  igstValue: any = 0;
  holdTaxAmount: any;
  tdsAmount: any;
  findRecordsForParty: any = [];
  tdsFlag: any = 0;

  constructor(private httpService: NgoService, private fb: FormBuilder, private toastr: ToastrService) { }
  ngOnInit(): void {
    this.igstValue = 0;
    this.tdsFlag = 0;
    this.userId = localStorage.getItem('userId');
    this.imgUrl = constants_url.imageUrl;
    this.saveBtn = 1
    // this.purchaseDetailsForm = this.fb.group({
    //   reportType: ['', Validators.required],
    //   partyDetails: ['', Validators.required],
    //   invoiceNo: ['', Validators.required],

    // });
    this.purchaseDetailsForm = this.fb.group({
      partyNameId: new FormControl('', [Validators.required,]),

    });
    this.purchaseDetailsFormOne = this.fb.group({
      invoiceNo: new FormControl('', [Validators.required,]),

    });
    this.getOrganisation(this.userId)
    this.getPartyDetails();
    this.getPurchaseDetails();
  }
  getOrganisation(organizationId) {
    this.httpService.getOrganisation(organizationId).subscribe((res) => {
      if (res.responseCode === 200) {
        this.organizationDetails = res.result;
      }
    })
  }

  getPartyDetails() {
    this.partyDetailsList = [];
    this.httpService.getPartyDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.partyNameList = res.result;
        for (var i = 0; i < this.partyNameList.length; i++) {
          this.partyDetailsList.push({ id: this.partyNameList[i]._id, text: this.partyNameList[i].name, gstNo: this.partyNameList[i].gstNo });
        }

      }
    })
  }
  partySelect(event: any) {
    if (event.target.value) {
      this.partyId = event.target.value
      this.getPurchaseDetailsFilter(this.partyId)
    }
  }

  invoiceSearch() {

  }

  getPurchaseDetails() {
    this.httpService.getPurchaseDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.purchaseDetailsList = res.result;


      }
    })
  }
  getPurchaseDetailsFilter(partId) {
    var purchaseDetails = {
      partId: partId,
      status: 1
    }
    this.httpService.getPurchaseDetailsFilter(purchaseDetails).subscribe((res) => {
      if (res.responseCode === 200) {
        this.purchaseDetailsList = res.result;


      }
    })
  }
  remitanceReportDownload(purchaseDetails) {

    this.findRecordsForParty = this.purchaseDetailsList
      .filter(item => item.partyNameId._id == purchaseDetails.partyNameId._id)



    this.httpService.remitanceReportDownload(JSON.stringify(this.findRecordsForParty)).subscribe((res) => {
      if (res.responseCode === 200) {
        var currentPriceIsGretterThan50lOrNot = Number(res.result) - Number(this.payableAmount);
        if (currentPriceIsGretterThan50lOrNot > 5000000) {
          this.tdsFlag = 1;
          this.tdsAmount = ((0.1 / 100) * this.payableAmount).toFixed(2);
          this.payableAmount = (Math.abs(this.payableAmount) - Number(this.tdsAmount)).toFixed(2);


        } else {
          var isThisAbove50L = Number(currentPriceIsGretterThan50lOrNot) + Number(this.payableAmount);


          if (isThisAbove50L > 5000000) {
            this.tdsFlag = 1;
            var howMuchDiffAbove50L = Number(isThisAbove50L) - 5000000;
            this.tdsAmount = ((0.1 / 100) * Number(howMuchDiffAbove50L)).toFixed(2);
            this.payableAmount = (Math.abs(this.payableAmount) - Number(this.tdsAmount)).toFixed(2);
          }

        }
        this.amountInWords = this.convertToWordsIndian(Math.abs(this.payableAmount));


        if (this.payableAmount < 0) {
          this.noteType = 'Debit Note';

        } else {
          this.noteType = 'Credit Note';

        }
        if (purchaseDetails.partyNameId.state.name == 'Odisha') {
          this.sgstDibitCreditAmount = Math.abs((2.5 / 100) * this.payableAmount).toFixed(2);
          this.cgstDibitCreditAmount = Math.abs((2.5 / 100) * this.payableAmount).toFixed(2);
          this.rateDifferenceAmount = Math.abs(this.payableAmount) - (Number(this.sgstDibitCreditAmount) + Number(this.cgstDibitCreditAmount));

          this.totalDeitCreditAmount = (Number(this.rateDifferenceAmount) + Number(this.sgstDibitCreditAmount) + Number(this.cgstDibitCreditAmount)).toFixed(2);
        } else {
          this.igstDibitCreditAmount = Math.abs((5 / 100) * this.payableAmount).toFixed(2);
          this.rateDifferenceAmount = Math.abs(this.payableAmount) - (Number(this.sgstDibitCreditAmount) + Number(this.cgstDibitCreditAmount));;

          this.totalDeitCreditAmount = (Number(this.rateDifferenceAmount) + Number(this.igstDibitCreditAmount)).toFixed(2);

        }

        this.amountDeitCreditInWords = this.convertToWordsIndian(Math.abs(Math.round(this.totalDeitCreditAmount)));
      }
    })
  }
  remitanceReportView(modal: string, purchaseDetails) {
    if (purchaseDetails.partyNameId.state.name == 'Odisha') {
      this.igstValue = 0

    } else {

      this.igstValue = 1

    }
    this.purchaseDetailsReport = purchaseDetails;
    this.bagWeightValue = (Number(this.purchaseDetailsReport.noOfBags) * Number(this.purchaseDetailsReport.typeOfBags.bagWeight)).toFixed(3);
    this.materialAmount = (Number(this.purchaseDetailsReport.netWeight) * Number(this.purchaseDetailsReport.contractedRate)).toFixed(2);
    // this.rebateForFFA = Number(this.purchaseDetailsReport.netWeight)
    if (this.purchaseDetailsReport.productId._id) {
      this.productId = this.purchaseDetailsReport.productId._id;
      this.getProductParameterFFADetailsById(this.purchaseDetailsReport);
      // this.purchaseDetailsReport.labReportId.
    }
    this.modal = document.getElementById(modal);
    this.modal.style.display = 'block';
  }

  async getProductParameterFFADetailsById(purchaseDetailsReport) {
    var productDetails = {
      productId: this.purchaseDetailsReport.productId._id,
      ffaResult: this.purchaseDetailsReport.labReportId.ffaResult
    }
    this.httpService.getProductParameterFFADetailsById(productDetails).subscribe((res) => {
      if (res.responseCode === 200) {
        if (res.result) {
          res["result"] = res.result;
        } else {
          res["result"] = 0;

        }
        res.result
        this.rebateForFFA = (Number(this.purchaseDetailsReport.netWeight) * Number(res.result)).toFixed(2);

        this.accountRate = (Number(this.purchaseDetailsReport.contractedRate) - Number(res.result)).toFixed(2);

        if (this.purchaseDetailsReport.labReportId.oilDifference > 0) {


          this.premiumForOil = (((Number(this.accountRate) / Number(this.purchaseDetailsReport.labReportId.oilStandard)) * Number(this.purchaseDetailsReport.labReportId.oilDifference)) * Number(this.purchaseDetailsReport.netWeight)).toFixed(2);
          this.rebateForOil = (0).toFixed(2);
          this.netBillAmount = ((Number(this.materialAmount) - Number(this.rebateForFFA)) + Number(this.premiumForOil)).toFixed(2);;

        } else {
          this.premiumForOil = (0).toFixed(2);
          this.rebateForOil = (((Number(this.accountRate) / Number(this.purchaseDetailsReport.labReportId.oilStandard)) * Number(this.purchaseDetailsReport.labReportId.oilDifference)) * Number(this.purchaseDetailsReport.netWeight)).toFixed(2);
          this.netBillAmount = ((Number(this.materialAmount) - Number(this.rebateForFFA)) - Number(Math.abs(this.rebateForOil))).toFixed(2);

        }

        this.netRate = ((Number(this.accountRate) * Number(this.purchaseDetailsReport.labReportId.oilResult)) / Number(this.purchaseDetailsReport.labReportId.oilStandard)).toFixed(2);;



        if (purchaseDetailsReport.partyNameId.state.name == 'Odisha') {
          this.sgstAmount = ((2.5 / 100) * this.netBillAmount).toFixed(2);
          this.cgstAmount = ((2.5 / 100) * this.netBillAmount).toFixed(2);
          this.grossBilledAmount = (Number(this.netBillAmount) + Number(this.sgstAmount) + Number(this.cgstAmount)).toFixed(2);
          this.holdTaxAmount = (Number(this.sgstAmount) + Number(this.cgstAmount)).toFixed(2);
        } else {
          this.igstAmount = ((5 / 100) * this.netBillAmount).toFixed(2);
          this.grossBilledAmount = (Number(this.netBillAmount) + Number(this.igstAmount)).toFixed(2);
          this.holdTaxAmount = (this.igstAmount).toFixed(2);

        }

        if (purchaseDetailsReport.partyNameId.tdsType == 'No') {
          this.remitanceReportDownload(purchaseDetailsReport);
        }


        this.payableAmount = (Number(this.grossBilledAmount) - Number(purchaseDetailsReport.invoiceAmount)).toFixed(2);
        this.amountInWords = this.convertToWordsIndian(Math.abs(this.payableAmount));


        if (this.payableAmount < 0) {
          this.noteType = 'Debit Note';

        } else {
          this.noteType = 'Credit Note';

        }
        if (purchaseDetailsReport.partyNameId.state.name == 'Odisha') {
          this.sgstDibitCreditAmount = Math.abs((2.5 / 100) * this.payableAmount).toFixed(2);
          this.cgstDibitCreditAmount = Math.abs((2.5 / 100) * this.payableAmount).toFixed(2);
          this.rateDifferenceAmount = Math.abs(this.payableAmount) - (Number(this.sgstDibitCreditAmount) + Number(this.cgstDibitCreditAmount));

          this.totalDeitCreditAmount = (Number(this.rateDifferenceAmount) + Number(this.sgstDibitCreditAmount) + Number(this.cgstDibitCreditAmount)).toFixed(2);
        } else {
          this.igstDibitCreditAmount = Math.abs((5 / 100) * this.payableAmount).toFixed(2);
          this.rateDifferenceAmount = Math.abs(this.payableAmount) - Number(this.igstDibitCreditAmount);

          this.totalDeitCreditAmount = (Number(this.rateDifferenceAmount) + Number(this.igstDibitCreditAmount)).toFixed(2);

        }




        this.amountDeitCreditInWords = this.convertToWordsIndian(Math.abs(Math.round(this.totalDeitCreditAmount)));

        // this.getProductParameterOILDetailsById(purchaseDetailsReport);

      }
    })
  }

  getProductParameterOILDetailsById(purchaseDetailsReport) {

    var productDetails = {
      productId: purchaseDetailsReport.productId._id,
      oilResult: purchaseDetailsReport.labReportId.oilResult
    }
    this.httpService.getProductParameterOILDetailsById(productDetails).subscribe((res) => {
      if (res.responseCode === 200) {
        if (res.result) {
          this.rebateForOilValue = res.result;
          if (this.rebateForOilValue > 0) {
            this.rebateForOil = (((Number(this.accountRate) / Number(this.purchaseDetailsReport.labReportId.oilStandard)) * Number(this.purchaseDetailsReport.labReportId.oilDifference)) * Number(this.purchaseDetailsReport.netWeight)).toFixed(2);

          }

        } else {
          this.rebateForOilValue = 0;
          this.rebateForOil = 0;

        }
      }
    })
  }
  convertToWordsIndian(num: number): string {
    const a = [
      '', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine',
      'ten', 'eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen',
      'sixteen', 'seventeen', 'eighteen', 'nineteen'
    ];
    const b = ['', '', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

    const numberToWords = (n: number): string => {
      if (n < 20) return a[n];
      if (n < 100) return b[Math.floor(n / 10)] + (n % 10 ? ' ' + a[n % 10] : '');
      if (n < 1000) return a[Math.floor(n / 100)] + ' hundred' + (n % 100 ? ' ' + numberToWords(n % 100) : '');
      if (n < 100000) return numberToWords(Math.floor(n / 1000)) + ' thousand' + (n % 1000 ? ' ' + numberToWords(n % 1000) : '');
      if (n < 10000000) return numberToWords(Math.floor(n / 100000)) + ' lakh' + (n % 100000 ? ' ' + numberToWords(n % 100000) : '');
      return numberToWords(Math.floor(n / 10000000)) + ' crore' + (n % 10000000 ? ' ' + numberToWords(n % 10000000) : '');
    };

    const parts = Number(num).toFixed(2).split('.');
    const whole = parseInt(parts[0], 10);
    const fraction = parseInt(parts[1], 10);

    let words = 'Rupees ' + numberToWords(whole);
    if (fraction > 0) {
      words += ' and ' + numberToWords(fraction) + ' paise';
    }
    return words + ' only';
  }

  closeModal(modal: string) {

    this.modal = document.getElementById(modal);
    this.modal.style.display = 'none';

  }

  printSpecific(sectionId: string) {
    this.printSectionOpen = 1;
    const printContent = document.getElementById(sectionId);
    const WindowPrt = window.open('', '', 'left=0,top=0,toolbar=0,scrollbars=0,status=0');
    if (WindowPrt && printContent) {
      WindowPrt.document.write(`
      <html>
        <head>
          <title>Print</title>
          <style>
            body { font-family: Arial, sans-serif; margin: 20px; }
          </style>
        </head>
        <body>
          ${printContent.innerHTML}
        </body>
      </html>
    `);
      WindowPrt.document.close();
      WindowPrt.focus();
      WindowPrt.print();
      WindowPrt.close();

    }
  }
  deleteInvoice(purchaseDetailsReport: any) {
    if (confirm("Are you sure you want to delete this record?")) {
      var purchaseDetails = {
        purchaseId: purchaseDetailsReport._id,
        labId: purchaseDetailsReport.labReportId._id
      }
      this.httpService.deleteInvoice(purchaseDetails).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success(res.responseMessage);
          this.getPurchaseDetails();

        }
      })
    }
  }

  sendMessage() {

    this.httpService.whatsappSendSms().subscribe((res) => {
      if (res.responseCode === 200) {
        // this.purchaseDetailsList = res.result;


      }
    })

    //   var message = 'testing by kishor'
    // const phone = '919337729266';
    // const url = `https://wa.me/${phone}?text=${encodeURIComponent(message)}`;
    // window.open(url, '_blank');
  }

  // autoShareToWhatsApp() {
  //   const phoneNumber = '919337729266'; // international format
  //   const message = `Hello, check out this content`;
  //   const encodedMessage = encodeURIComponent(message);
  //   const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;

  //   // Automatically open the WhatsApp link
  //   window.open(whatsappUrl, '_blank');
  // }

  sendToWhatsApp() {
    const phone = '917978470584'; // with country code, no + or spaces
    const message = encodeURIComponent('HI, this is an auto message from Angular app!');
    window.open(`https://wa.me/${phone}?text=${message}`, '_blank');
  }
}










