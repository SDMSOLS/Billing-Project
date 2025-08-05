import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../apiUrls/const";
import { Router } from '@angular/router';
@Component({
  selector: 'app-invoice-details',
  templateUrl: './invoice-details.component.html',
  styleUrls: ['./invoice-details.component.css']
})
export class InvoiceDetailsComponent implements OnInit {
  btnValue: boolean = true;
  purchaseDetailsForm: FormGroup | any;

  reportTypeList: any;
  saveBtn: any;
  reportType: any;
  partyDetails: any;
  partyDetailsList: any = [];
  invoiceNo: any;
  date: any;
  branTypeList: any;
  partyNameId: any;
  contractedRate: any;
  branType: any;
  grossWeight: any;
  productName: any;
  productNameList: any;
  partyName: any;
  vechileNo: any;
  productList: any;
  product: any;
  productId: any;
  invoiceAmount: any;
  //////////////Quantity Details/////////
  bagsList: any;
  bagDetailsList: any = [];
  noOfBags: any;
  typeOfBags: any;
  bagWeight: any;
  netWeight: any;
  /////////Account Rate////////
  accountRate: any;
  netRate: any;
  totalAmount: any;
  grossAmount: any;
  Gst: any;
  billedAmount: any;
  amountPayble: any;
  saleNetAmount: any;
  results: any;
  purchaseDetailsList: any;
  partyTypeResiterOrNotList: any;
  quantityDetailsForm: FormGroup | any;
  status: number;
  registerParty: any;
  interval: any;

  ////Lab Code ////////////
  labReportForm: FormGroup | any;

  ffaStandard: any;
  oilStandard: any;
  ffaResult: any;
  oilResult: any;
  ffaDifference: any;
  oilDifference: any;
  ffaAccount: any;
  oilAccount: any;
  productDetailsId: any;

  ///update Code
  purchaseDetailsId: any;
  labReportId: any;
  userName: any;
  // taxTypeList: any;
  // taxType: any;

  constructor(private httpService: NgoService, private fb: FormBuilder, private toastr: ToastrService) { }
  ngOnInit(): void {
    this.userName = localStorage.getItem('userName');

    this.saveBtn = 1

    this.reportTypeList = [
      {
        id: 'Tax',
        text: 'Tax'
      },
      {
        id: 'Manual',
        text: 'Manual'
      },

    ];
    this.partyTypeResiterOrNotList = [
      {
        id: 'Yes',
        text: 'Yes'
      },
      {
        id: 'No',
        text: 'No'
      },

    ];
    this.branTypeList = [
      {
        id: 'Good',
        text: 'Good'
      },
      {
        id: 'Red',
        text: 'Red'
      },

    ];
  // this.taxTypeList = [
  //     {
  //       id: 'Intrastate',
  //       text: 'Intrastate'
  //     },
  //     {
  //       id: 'Interstate',
  //       text: 'Interstate'
  //     },

  //   ];


    this.purchaseDetailsForm = this.fb.group({
      partyNameId: ['', ([Validators.required])],
      reportType: ['', Validators.required],
      registerParty: ['', Validators.required],
      invoiceNo: ['', Validators.required],
      date: ['', Validators.required],
      productId: ['', ([Validators.required])],
      contractedRate: ['', ([Validators.required])],
      branType: ['', ([Validators.required])],
      // taxType: ['', ([Validators.required])],
      grossWeight: ['', ([Validators.required])],
      vechileNo: ['', ([Validators.required])],
      invoiceAmount: ['', ([Validators.required])],
    });
    this.quantityDetailsForm = this.fb.group({
      noOfBags: ['', Validators.required],
      typeOfBags: ['', Validators.required],
      bagWeight: ['', Validators.required],
      netWeight: ['', ([Validators.required])],

    });

    this.labReportForm = this.fb.group({
      // purchaseId: ['', Validators.required],
      ffaStandard: ['', Validators.required],
      oilStandard: ['', Validators.required],
      ffaResult: ['', Validators.required],
      oilResult: ['', Validators.required],
      ffaDifference: ['', Validators.required],
      oilDifference: ['', Validators.required],
      ffaAccount: ['', Validators.required],
      oilAccount: ['', Validators.required],

    });

    this.getPartyDetails();
    this.getItem();
    this.getPurchaseDetails();
    this.getBags()

  }
  partySelect(event: any) {
    if (event.target.value) {


      for (var i = 0; i < this.partyDetailsList.length; i++) {

        if (event.target.value == this.partyDetailsList[i].id) {
          if (this.partyDetailsList[i].gstNo != '' || this.partyDetailsList[i].gstNo != undefined || this.partyDetailsList[i].gstNo != null) {
            this.reportType = 'Tax'
          } else {
            this.reportType = 'Manual'
          }
        }
      }
    }
  }


  getItem() {
    this.productList = [];
    this.httpService.getItem().subscribe((res) => {
      if (res.responseCode === 200) {
        this.product = res.result;
        for (var i = 0; i < this.product.length; i++) {
          this.productList.push({ id: this.product[i]._id, text: this.product[i].productName });
        }

      }
    })
  }

  productTypeSelect(productDetails) {

    this.productDetailsId = productDetails.target.value;
    for (var i = 0; i < this.product.length; i++) {

      if (this.product[i]._id == this.productDetailsId) {
        this.ffaStandard = this.product[i].ffaStandards
        this.oilStandard = this.product[i].oilStandards

      }
    }

  }

  getPartyDetails() {
    this.partyDetailsList = [];
    this.httpService.getPartyDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.partyName = res.result;
        for (var i = 0; i < this.partyName.length; i++) {
          this.partyDetailsList.push({ id: this.partyName[i]._id, text: this.partyName[i].name, gstNo: this.partyName[i].gstNo });
        }

      }
    })
  }

  bagSelect(event: any) {
    if (event.target.value) {
      if (this.purchaseDetailsForm.value.grossWeight != undefined && this.quantityDetailsForm.value.noOfBags != undefined) {


        for (var i = 0; i < this.bagsList.length; i++) {

          if (event.target.value == this.bagsList[i]._id) {
            this.bagWeight = this.quantityDetailsForm.value.noOfBags * this.bagsList[i].bagWeight;// 0.064;
            this.netWeight = (Number(this.purchaseDetailsForm.value.grossWeight) - Number(this.bagWeight)).toFixed(3);
          }
        }
      } else {
        this.toastr.error("", "Please Enter Gross Weight & No Of Bags.", {
          timeOut: 5000,
          progressBar: true,
          positionClass: "toast-top-center"
        });
        this.quantityDetailsForm.reset();
      }
    }
  }
  getBags() {
    this.httpService.getBags().subscribe((res) => {
      if (res.responseCode === 200) {
        this.bagsList = res.result;
        for (var i = 0; i < this.bagsList.length; i++) {
          this.bagDetailsList.push({ id: this.bagsList[i]._id, text: this.bagsList[i].typeOfBags });
        }

      }
    })
  }


  getPurchaseDetails() {
    this.httpService.getPurchaseDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.purchaseDetailsList = res.result;


      }
    })
  }


  fffDifferenceEntry(event: any) {
    if (this.labReportForm.value.ffaResult != null) {
      var value = Number(this.labReportForm.value.ffaResult) - Number(this.labReportForm.value.ffaStandard);
      if (value > 0) {
        this.ffaDifference = value.toFixed(2);
        this.ffaAccount = value.toFixed(2);
      } else {
        this.ffaDifference = 0;
        this.ffaAccount = 0;
      }
    }
  }

  oilDifferenceEntry(event: any) {
    if (this.labReportForm.value.oilResult != null) {
      var value = Number(this.labReportForm.value.oilResult) - Number(this.labReportForm.value.oilStandard);
      if (this.labReportForm.value.oilResult > 16) {

        if (this.labReportForm.value.oilResult <= 24) {
          this.oilDifference = value.toFixed(2);
          this.oilAccount = Number(this.labReportForm.value.oilResult).toFixed(2);

        } else {
          var fullPremium = 24 - Number(this.labReportForm.value.oilStandard);

          var halfPremium = Number(this.labReportForm.value.oilResult) - 24;
          var value = fullPremium + halfPremium / 2;

          this.oilDifference = value.toFixed(2);
          this.oilAccount = Number(this.labReportForm.value.oilResult).toFixed(2);
        }


      } else {
        this.oilDifference = (value * 2).toFixed(2);
        this.oilAccount = Number(this.labReportForm.value.oilResult).toFixed(2);
      }
    }
  }
  onClick(): any {

    if (this.purchaseDetailsForm.valid && this.quantityDetailsForm.valid && this.labReportForm.valid) {
      const formdata = new FormData();
      // formdata.append("purchaseId", this.purchaseId);

      formdata.append("partyNameId", this.purchaseDetailsForm.value.partyNameId);
      formdata.append("reportType", this.purchaseDetailsForm.value.reportType);
      formdata.append("registerParty", this.purchaseDetailsForm.value.registerParty);
      formdata.append("invoiceNo", this.purchaseDetailsForm.value.invoiceNo);
      formdata.append("date", this.purchaseDetailsForm.value.date);
      formdata.append("productId", this.purchaseDetailsForm.value.productId);
      formdata.append("contractedRate", this.purchaseDetailsForm.value.contractedRate);
      formdata.append("branType", this.purchaseDetailsForm.value.branType);
      // formdata.append("taxType", this.purchaseDetailsForm.value.taxType);
      formdata.append("grossWeight", this.purchaseDetailsForm.value.grossWeight);
      formdata.append("vechileNo", this.purchaseDetailsForm.value.vechileNo);
      formdata.append("invoiceAmount", this.purchaseDetailsForm.value.invoiceAmount);
      /////////////////Bag Details///////////////////////////////
      formdata.append("noOfBags", this.quantityDetailsForm.value.noOfBags);
      formdata.append("typeOfBags", this.quantityDetailsForm.value.typeOfBags);
      formdata.append("bagWeight", this.quantityDetailsForm.value.bagWeight);
      formdata.append("netWeight", this.quantityDetailsForm.value.netWeight);
      ////////////Lab Start/////////////////////////////
      formdata.append("ffaStandard", this.labReportForm.value.ffaStandard);
      formdata.append("oilStandard", this.labReportForm.value.oilStandard);
      formdata.append("ffaResult", this.labReportForm.value.ffaResult);
      formdata.append("oilResult", this.labReportForm.value.oilResult);
      formdata.append("ffaDifference", this.labReportForm.value.ffaDifference);
      formdata.append("oilDifference", this.labReportForm.value.oilDifference);
      formdata.append("ffaAccount", this.labReportForm.value.ffaAccount);
      formdata.append("oilAccount", this.labReportForm.value.oilAccount);

      this.httpService.addPurchaseDetails(formdata).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success('', res.responseMessage,
            { timeOut: 5000, progressBar: true })
          this.sendToWhatsApp(res.result);

          this.interval = setInterval(() => {
            window.location.reload();

          }, 800)
        } else if (res.responseCode === 201) {
          this.toastr.error('', res.responseMessage,
            { timeOut: 5000, progressBar: true })

        }
      });
    } else {
      this.toastr.error('', 'Please Fill valid data.',
        { timeOut: 5000, progressBar: true })
    }
  }
  sendToWhatsApp(objData: any) {

    const whstappContent =
      `${objData.partyNameId.name}\n` +
      `Date.- ${objData.date}\n` +
      `G.R.no.- ${objData.serialNo}\n` +
      `Tr. No.- ${objData.vechileNo}\n` +
      `Bags.- ${objData.noOfBags}\n` +
      `Weight.- ${objData.netWeight}\n` +
      `Oil.- ${objData.labReportId.oilResult}\n` +
      `FFA.- ${objData.labReportId.ffaResult}\n` +
      `Rate.- ${objData.contractedRate}/-\n` +
      `${this.userName}`;
    const message = encodeURIComponent(whstappContent);

    window.open(`https://wa.me/${objData.partyNameId.whatsappNumber}?text=${message}`, '_blank');
  }

  onClick2(data: any) {
    this.saveBtn = 0
    this.purchaseDetailsId = data._id;
    this.labReportId = data.labReportId._id

    this.partyNameId = data.partyNameId._id;
    this.reportType = data.reportType;
    this.registerParty = data.registerParty;
    this.invoiceNo = data.invoiceNo;
    this.date = data.date;
    this.productId = data.productId._id;
    this.contractedRate = data.contractedRate;
    this.branType = data.branType;
    this.grossWeight = data.grossWeight;
    this.vechileNo = data.vechileNo;
    this.invoiceAmount = data.invoiceAmount;
    /////////////////Bag Details///////////////////////////////
    this.noOfBags = data.noOfBags;
    this.typeOfBags = data.typeOfBags._id;
    this.bagWeight = data.bagWeight;
    this.netWeight = Number(data.netWeight).toFixed(3);
    ////////////Lab Start/////////////////////////////
    this.ffaStandard = data.labReportId.ffaStandard;
    this.oilStandard = data.labReportId.oilStandard;
    this.ffaResult = data.labReportId.ffaResult;
    this.oilResult = data.labReportId.oilResult;
    this.ffaDifference = data.labReportId.ffaDifference;
    this.oilDifference = data.labReportId.oilDifference;
    this.ffaAccount = data.labReportId.ffaAccount;
    this.oilAccount = data.labReportId.oilAccount;


    this.btnValue = false;
  }


  onEdit() {
    const formdata = new FormData();
    formdata.append("purchaseDetailsId", this.purchaseDetailsId);
    formdata.append("labReportId", this.labReportId);
    formdata.append("partyNameId", this.purchaseDetailsForm.value.partyNameId);
    formdata.append("reportType", this.purchaseDetailsForm.value.reportType);
    formdata.append("registerParty", this.purchaseDetailsForm.value.registerParty);
    formdata.append("invoiceNo", this.purchaseDetailsForm.value.invoiceNo);
    formdata.append("date", this.purchaseDetailsForm.value.date);
    formdata.append("productId", this.purchaseDetailsForm.value.productId);
    formdata.append("contractedRate", this.purchaseDetailsForm.value.contractedRate);
    formdata.append("branType", this.purchaseDetailsForm.value.branType);
    formdata.append("grossWeight", this.purchaseDetailsForm.value.grossWeight);
    formdata.append("vechileNo", this.purchaseDetailsForm.value.vechileNo);
    formdata.append("invoiceAmount", this.purchaseDetailsForm.value.invoiceAmount);
    /////////////////Bag Details///////////////////////////////
    formdata.append("noOfBags", this.quantityDetailsForm.value.noOfBags);
    formdata.append("typeOfBags", this.quantityDetailsForm.value.typeOfBags);
    formdata.append("bagWeight", this.quantityDetailsForm.value.bagWeight);
    formdata.append("netWeight", this.quantityDetailsForm.value.netWeight);
    ////////////Lab Start/////////////////////////////
    formdata.append("ffaStandard", this.labReportForm.value.ffaStandard);
    formdata.append("oilStandard", this.labReportForm.value.oilStandard);
    formdata.append("ffaResult", this.labReportForm.value.ffaResult);
    formdata.append("oilResult", this.labReportForm.value.oilResult);
    formdata.append("ffaDifference", this.labReportForm.value.ffaDifference);
    formdata.append("oilDifference", this.labReportForm.value.oilDifference);
    formdata.append("ffaAccount", this.labReportForm.value.ffaAccount);
    formdata.append("oilAccount", this.labReportForm.value.oilAccount);

    if (this.purchaseDetailsForm.valid && this.quantityDetailsForm.valid && this.labReportForm.valid) {
      this.httpService.editPurchaseDetails(formdata)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.sendToWhatsApp(res.result);
            this.getPurchaseDetails();
            window.location.reload();
          }
        });
    } else {
      this.toastr.error("", "Please Fill valid data.", {
        timeOut: 5000,
        progressBar: true,
        positionClass: "toast-top-center"
      });
    }
  }
}










