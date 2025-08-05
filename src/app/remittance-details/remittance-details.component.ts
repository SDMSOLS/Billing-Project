import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../apiUrls/const";
import { Router } from '@angular/router';
@Component({
  selector: 'app-remittance-details',
  templateUrl: './remittance-details.component.html',
  styleUrls: ['./remittance-details.component.css']
})
export class RemittanceDetailsComponent implements OnInit {
  btnValue: boolean = true;
  RemittanceDetailsForm: FormGroup | any;
 
  isError = false;
  private _isDisabled!: boolean;
  profilePictures: any;
  employeeList: any = [];
  employeedetailsList: any;
  condition: any;
  saveBtn: any;
  itemName: any;
  description: any;
  profilePicTouch: number = 0;
  emailId: any;
  destination: any;
  quantity: any;
  volunteerId: any;
  discount: any;
  amount: any;
  netAmount: any;
  getImgUrl: any;
  role: any;
  partyName: any;

  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor(private router: Router,private httpService: NgoService, private fb: FormBuilder, private toastr: ToastrService) { }
  ngOnInit(): void {
    this.saveBtn = 1
    this.RemittanceDetailsForm = this.fb.group({
      itemName: ['', Validators.required],
      partyName: ['', Validators.required],
      condition: ['', Validators.required],
      quantity: ['', Validators.required],
      netAmount: ['', Validators.required],
      discount: ['', Validators.required],
      amount: ['', Validators.required],
    });
    this.role = localStorage.getItem('role');
    this.getEmployeeDetails();
  }
  getEmployeeDetails() {
    this.httpService.getEmployeeDetails().subscribe((res) => {
      if (res.responseCode === 200) {
        this.employeedetailsList = res.result;


      }
    })
  }
 
  onClick(): any {

      this.router.navigate(['/customer-bill']);

    
    // if (this.RemittanceDetailsForm.valid) {
    //   const formdata = new FormData();
    //   formdata.append("itemName", this.RemittanceDetailsForm.value.itemName);
    //   formdata.append("partyName", this.RemittanceDetailsForm.value.partyName);
    //   formdata.append("condition", this.RemittanceDetailsForm.value.condition);
    //   formdata.append("amount", this.RemittanceDetailsForm.value.amount);
    //   formdata.append("netAmount", this.RemittanceDetailsForm.value.netAmount);
    //   formdata.append("quantity", this.RemittanceDetailsForm.value.quantity);
    //   formdata.append("discount", this.RemittanceDetailsForm.value.discount);
    //   this.httpService.addInvoiceDetails(formdata).subscribe((res) => {
    //     if (res.responseCode === 200) {
    //       this.toastr.success('', res.responseMessage,
    //         { timeOut: 5000, progressBar: true })
    //       window.location.reload();
    //     } else if (res.responseCode === 201) {
    //       this.toastr.error('', res.responseMessage,
    //         { timeOut: 5000, progressBar: true })
    //     }
    //   });
    // } else {
    //   this.toastr.error('', 'Please Fill valid data.',
    //     { timeOut: 5000, progressBar: true })
    // }
  }
  public onClick2(data: any) {
    this.saveBtn = 0
    this.condition = data.condition;
    this.volunteerId = data._id;

    this.itemName = data.itemName;
    this.partyName = data.partyName;
    this.netAmount = data.netAmount;
    this.amount = data.amount;
    this.quantity = data.quantity;
    // this.description = data.description;
    this.discount = data.discount;
   
    this.btnValue = false;
  }
  onEdit() {
    const formData = new FormData();
    if (this.RemittanceDetailsForm.value.itemName != ''
      && this.RemittanceDetailsForm.value.emailId != '' && this.RemittanceDetailsForm.value.quantity != '' && this.RemittanceDetailsForm.value.description != ''
    ) {
      this.profilePicTouch = 1;
    }
    formData.append('condition', this.condition);
    formData.append("itemName", this.RemittanceDetailsForm.value.itemName);
    formData.append("partyName", this.RemittanceDetailsForm.value.partyName);

    
    formData.append("amount", this.RemittanceDetailsForm.value.amount);
    formData.append("netAmount", this.RemittanceDetailsForm.value.netAmount);
    formData.append("quantity", this.RemittanceDetailsForm.value.quantity);
    formData.append("discount", this.RemittanceDetailsForm.value.discount);
    formData.append('volunteerId', this.volunteerId);
    if (this.RemittanceDetailsForm.valid) {
      this.httpService.editEmployeeDetails(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getEmployeeDetails();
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


