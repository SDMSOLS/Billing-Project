import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';

@Component({
  selector: 'app-partydetails',
  templateUrl: './partydetails.component.html',
  styleUrls: ['./partydetails.component.css']
})
export class PartydetailsComponent implements OnInit {

  btnValue: boolean = true;
  partyDetailsForm: FormGroup | any;
  isError = false;
  private _isDisabled!: boolean;
  partyDetailsList: any = [];
  partyDetailsId: any;
  saveBtn: any;
  name: any;
  contactPerson: any;
  phoneNumber: any;
  mobileNumber: any;
  whatsappNumber: any;
  addressOne: any;
  addressTwo: any;
  public countryList: any = [];
  public stateList: any = [];
  public cityList: any = [];
  partyDetailsTab: any;
  country: any;
  countryId: any;
  stateId: any;
  state: any;
  city: any;
  cityId: any;
  emailId: any;
  postalCode: any;
  faxNo: any;
  gstNo: any;
  customerTypeList: any = [];
  customerType: any;
  description: any;
  role: any;
  interval: any;
  tdsTypeList: any = [];
  tdsType: any;
  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor(private httpService: NgoService, private fb: FormBuilder, private toastr: ToastrService) { }
  ngOnInit(): void {
    this.saveBtn = 1
    this.initCountry()
    this.partyDetailsForm = this.fb.group({
      name: ['', Validators.required],
      contactPerson: ['', Validators.required],
      phoneNumber: [''],
      mobileNumber: ['', Validators.required],
      whatsappNumber: ['', Validators.required],
      addressOne: ['', Validators.required],
      addressTwo: [''],
      country: ['', ([Validators.required])],
      state: ['', ([Validators.required])],
      city: ['', ([Validators.required])],
      emailId: [''],
      postalCode: ['', Validators.required],
      faxNo: [''],
      gstNo: [''],
      customerType: ['', Validators.required],
      description: ['', Validators.required],
      tdsType: ['', Validators.required],
    });

    this.customerTypeList = [
      {
        id: 'Seller',
        text: 'Seller'
      },
      {
        id: 'Buyer',
        text: 'Buyer'
      },

    ];

    this.tdsTypeList = [
      {
        id: 'Yes',
        text: 'Yes'
      },
      {
        id: 'No',
        text: 'No'
      },
    ]

    this.role = localStorage.getItem('role');
    this.getPartyDetails();
  }
  getPartyDetails() {
    this.httpService.getPartyDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.partyDetailsList = res.result;


      }
    })
  }
  onClick(): any {

    const countryOb = this.countryList.find((country: { id: any; }) => country.id === this.partyDetailsForm.value.country);
    // const modifiedTextCountry = { "id": countryOb.id, "name": countryOb.text, "currencyName": countryOb.currencyName, "symbol": countryOb.symbol, "currencyCode": countryOb.currencyCode };

    const modifiedTextCountry = { "id": countryOb.id, "name": countryOb.text, "sortName": countryOb.sortName, "currencyName": countryOb.currencyName, "symbol": countryOb.symbol, "currencyCode": countryOb.currencyCode, "lat": countryOb.lat, "lng": countryOb.lng };
    var modifiedTextState;
    const stateObj = this.stateList.find((state: { id: any; }) => state.id === this.partyDetailsForm.value.state);
    if (stateObj) {
      //  modifiedTextState = { "id": stateObj.id, "name": stateObj.text, "countryId": countryOb.id }
      modifiedTextState = { "id": stateObj.id, "name": stateObj.text, "sortName": stateObj.sortName, "countryId": countryOb.id, "lat": stateObj.lat, "lng": stateObj.lng }
    }

    var modifiedTextCity;


    if (this.cityList.length !== 0) {
      const cityOb = this.cityList.find((city: { id: any; }) => city.id === this.partyDetailsForm.value.city);
      if (cityOb) {
        // modifiedTextCity = { "id": cityOb.id, "name": cityOb.text, "state_id": stateObj.id }
        modifiedTextCity = { "id": cityOb.id, "name": cityOb.text, "state_id": stateObj.id, "lat": cityOb.lat, "lng": cityOb.lng }
      }
    } else {
      modifiedTextCity = null;
    }


    if (this.partyDetailsForm.valid) {
      const formdata = new FormData();

      formdata.append("name", this.partyDetailsForm.value.name);
      formdata.append("contactPerson", this.partyDetailsForm.value.contactPerson);
      formdata.append("phoneNumber", this.partyDetailsForm.value.phoneNumber);
      formdata.append("mobileNumber", this.partyDetailsForm.value.mobileNumber);
      formdata.append("whatsappNumber", this.partyDetailsForm.value.whatsappNumber);
      formdata.append("addressOne", this.partyDetailsForm.value.addressOne);
      formdata.append("addressTwo", this.partyDetailsForm.value.addressTwo);
      formdata.append("country", JSON.stringify(modifiedTextCountry));
      formdata.append("state", JSON.stringify(modifiedTextState));
      formdata.append("city", JSON.stringify(modifiedTextCity));
      formdata.append("emailId", this.partyDetailsForm.value.emailId);
      formdata.append("postalCode", this.partyDetailsForm.value.postalCode);
      formdata.append("faxNo", this.partyDetailsForm.value.faxNo);
      formdata.append("gstNo", this.partyDetailsForm.value.gstNo);
      formdata.append("customerType", this.partyDetailsForm.value.customerType);
      formdata.append("tdsType", this.partyDetailsForm.value.tdsType);



      formdata.append("description", this.partyDetailsForm.value.description);

      this.httpService.addPartyDetails(formdata).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success('', res.responseMessage,
            { timeOut: 5000, progressBar: true })
          this.interval = setInterval(() => {
            window.location.reload();

          }, 800)
          // this.modalRef1.hide();
        }
      });
    } else {
      this.toastr.error('', 'Please Fill valid data.',
        { timeOut: 5000, progressBar: true })
    }
  }
  public onClick2(data: any) {
    this.saveBtn = 0
    this.partyDetailsId = data._id;

    this.name = data.name;
    this.contactPerson = data.contactPerson;
    this.phoneNumber = data.phoneNumber ? data.phoneNumber : '';
    this.mobileNumber = data.mobileNumber;
    this.whatsappNumber = data.whatsappNumber;
    this.addressOne = data.addressOne;
    this.addressTwo = data.addressTwo;
    this.country = data.country.id;
    this.onChangeCountrys(this.country);
    this.state = data.state.id;
    this.onChangeState(this.state);
    this.city = data.city.id;

    this.emailId = data.emailId ? data.emailId : '';
    this.postalCode = data.postalCode;
    this.faxNo = data.faxNo ? data.faxNo : '';
    this.gstNo = data.gstNo;
    this.customerType = data.customerType;
    this.tdsType = data.tdsType;
    this.description = data.description;

    this.btnValue = false;
  }
  onEdit() {
    const formData = new FormData();

    const countryOb = this.countryList.find((country: { id: any; }) => country.id === this.partyDetailsForm.value.country);
    // const modifiedTextCountry = { "id": countryOb.id, "name": countryOb.text, "currencyName": countryOb.currencyName, "symbol": countryOb.symbol, "currencyCode": countryOb.currencyCode };

    const modifiedTextCountry = { "id": countryOb.id, "name": countryOb.text, "sortName": countryOb.sortName, "currencyName": countryOb.currencyName, "symbol": countryOb.symbol, "currencyCode": countryOb.currencyCode, "lat": countryOb.lat, "lng": countryOb.lng };
    var modifiedTextState;
    const stateObj = this.stateList.find((state: { id: any; }) => state.id === this.partyDetailsForm.value.state);
    if (stateObj) {
      //  modifiedTextState = { "id": stateObj.id, "name": stateObj.text, "countryId": countryOb.id }
      modifiedTextState = { "id": stateObj.id, "name": stateObj.text, "sortName": stateObj.sortName, "countryId": countryOb.id, "lat": stateObj.lat, "lng": stateObj.lng }
    }

    var modifiedTextCity;


    if (this.cityList.length !== 0) {
      const cityOb = this.cityList.find((city: { id: any; }) => city.id === this.partyDetailsForm.value.city);
      if (cityOb) {
        // modifiedTextCity = { "id": cityOb.id, "name": cityOb.text, "state_id": stateObj.id }
        modifiedTextCity = { "id": cityOb.id, "name": cityOb.text, "state_id": stateObj.id, "lat": cityOb.lat, "lng": cityOb.lng }
      }
    } else {
      modifiedTextCity = null;
    }

    formData.append("partyId", this.partyDetailsId);
    formData.append("name", this.partyDetailsForm.value.name);
    formData.append("contactPerson", this.partyDetailsForm.value.contactPerson);
    formData.append("phoneNumber", this.partyDetailsForm.value.phoneNumber);
    formData.append("mobileNumber", this.partyDetailsForm.value.mobileNumber);
    formData.append("whatsappNumber", this.partyDetailsForm.value.whatsappNumber);
    formData.append("addressOne", this.partyDetailsForm.value.addressOne);
    formData.append("addressTwo", this.partyDetailsForm.value.addressTwo);
    formData.append("country", JSON.stringify(modifiedTextCountry));
    formData.append("state", JSON.stringify(modifiedTextState));
    formData.append("city", JSON.stringify(modifiedTextCity));
    formData.append("emailId", this.partyDetailsForm.value.emailId);
    formData.append("postalCode", this.partyDetailsForm.value.postalCode);
    formData.append("faxNo", this.partyDetailsForm.value.faxNo);
    formData.append("gstNo", this.partyDetailsForm.value.gstNo);
    formData.append("customerType", this.partyDetailsForm.value.customerType);
    formData.append("tdsType", this.partyDetailsForm.value.tdsType);
    formData.append("description", this.partyDetailsForm.value.description);

    if (this.partyDetailsForm.valid) {
      this.httpService.editPartyDetails(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getPartyDetails();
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
  initCountry() {
    this.httpService.country().subscribe((res) => {
      this.countryList = res.responseCode === 200 ? res.result : []
    })
  }
  onChangeCountrys(event: any) {
    if (event.target) {
      this.countryId = event.target.value;

    } else {
      this.countryId = event;
    }
    this.httpService.getState(this.countryId).subscribe(res => {
      this.stateList = res.responseCode === 200 ? res.result : [];
      // this.currencyList = res.responseCode === 200 ? res.result : [];
    });
  }
  onChangeState(event: any) {
    if (event.target) {
      this.stateId = event.target.value;

    } else {
      this.stateId = event;

    }
    if (this.stateId === null || this.stateId === "") {
      return;
    } else {
      this.httpService.getCity(this.stateId).subscribe(res => {
        this.cityList = res.responseCode === 200 ? res.result : [];
      });
    }
  }
}
