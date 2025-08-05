import { Component, OnInit } from '@angular/core';
import { FormArray, FormBuilder, FormControl, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';

@Component({
  selector: 'app-product-parameter',
  templateUrl: './product-parameter.component.html',
  styleUrls: ['./product-parameter.component.css']
})
export class ProductParameterComponent implements OnInit {
  ProductParameterForm: FormGroup | any;
  isPublished: boolean | any;
  isLive: boolean | any;
  private _isDisabled!: boolean;
  productId: any;
  saveBtn: any;
  productType: any;
  productList: any = [];
  productTypeList: any = [];
  productLstList: any;

  btnValue: boolean;
  productParameterList: any;
  parameterList: any = [];
  productTypeValueList: any = [];
  public modal: any;
  prodParameterList: any = [];
  flatCalculationTypeList: any;
  flatCalculation: any;

  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor(private fb: FormBuilder,
    private httpService: NgoService,
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
        this.flatCalculation = 'No'

    this.saveBtn = 1
    this.productTypeValueList = [
      {
        id: 'FFA',
        text: 'FFA'
      },
      {
        id: 'OIL',
        text: 'OIL'
      },

    ];

    this.flatCalculationTypeList = [
      {
        id: 'No',
        text: 'No'
      },
      {
        id: 'Yes',
        text: 'Yes'
      },

    ];
    this.ProductParameterForm = this.fb.group({
      productId: ['', Validators.required],
      productType: ['', Validators.required],
      courses: new FormArray([
        this.initCourse(),
      ])

    });
    this.getItem();
    this.getProductParameter();

  }
  getItem() {
    this.productList = [];
    this.httpService.getItem().subscribe((res) => {
      if (res.responseCode === 200) {
        this.productLstList = res.result;
        for (var i = 0; i < this.productLstList.length; i++) {
          this.productList.push({ id: this.productLstList[i]._id, text: this.productLstList[i].productName });
        }

      }
    })
  }


  getProductParameter() {
    this.httpService.getProductParameter().subscribe((res) => {
      if (res.responseCode === 200) {
        this.productParameterList = res.result;


      }
    })
  }
  getCourses(form) {
    return form.get('courses').controls;
  }
  addParameterList() {
    if (this.ProductParameterForm.value.productId == "" || this.ProductParameterForm.value.productType == "") {
      this.toastr.error("First fill the product name & product type.");
      return;
    }

    const control = this.ProductParameterForm.get('courses') as FormArray;
    for (var i = 0; i < this.ProductParameterForm.value.courses.length; i++) {
      if (this.ProductParameterForm.value.courses[i].name == "" 
        || this.ProductParameterForm.value.courses[i].rangeValue == ""
        || this.ProductParameterForm.value.courses[i].flatCalculation == ""
        || this.ProductParameterForm.value.courses[i].price == "") {
        this.toastr.error("First fill the above product parameter details");
        return;
      }
    }
    control.push(this.initCourse());
  }

  initCourse() {
    return new FormGroup({
      // courseName: new FormControl('Entrée'),
      // products: new FormArray([
      name: new FormControl(''),
      rangeValue: new FormControl(''),
      price: new FormControl(''),
      flatCalculation: new FormControl(''),

    });
  }


  onClick(): any {
    if (this.ProductParameterForm.valid) {
      if (this.ProductParameterForm.valid) {
        const formdata = new FormData();
        this.parameterList = this.ProductParameterForm.value.courses;//arr2;

        formdata.append("productId", this.ProductParameterForm.value.productId);
        formdata.append("productType", this.ProductParameterForm.value.productType);
        formdata.append("parameterList", JSON.stringify(this.parameterList));

        this.httpService.addParameter(formdata).subscribe((res) => {
          if (res.responseCode === 200) {
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            window.location.reload();
            // this.modalRef1.hide();
          }
        });
      } else {
        this.toastr.error('', 'Please Fill valid data.',
          { timeOut: 5000, progressBar: true })
      }
    }
  }

  
 ParameterDetailsShow(modal: string, productParameterDetails: any) {
  this.prodParameterList = productParameterDetails.parameterList
    // this.productDetails = itemDetails.itemId;
    // this.itemReview = itemDetails.itemId.totalAveargeReview

    this.modal = document.getElementById(modal);
    this.modal.style.display = 'block';
  }
  closeModal(modal: string) {

    this.modal = document.getElementById(modal);
    this.modal.style.display = 'none';

  }
  // public onClick2(data: any) {
  //   this.saveBtn = 0
  //   this.organisationId = data._id;
  //   this.organisationName = data.organisationName;
  //   this.email = data.email;
  //   this.mobileNumber = data.mobileNumber;
  //   this.tinNumber = data.tinNumber;
  //   this.gstNumber = data.gstNumber;
  //   this.aadhaarNumber = data.aadhaarNumber;
  //   this.address = data.address;
  //   this.btnValue = false;
  // }
  // onEdit() {
  //   const formData = new FormData();
  //   if (this.ProductParameterForm.value.organisationName != ''
  //     && this.ProductParameterForm.value.email != '' && this.ProductParameterForm.value.mobileNumber != '' && this.ProductParameterForm.value.tinNumber != '' && this.ProductParameterForm.value.gstNumber != '' && this.ProductParameterForm.value.aadhaarNumber != '' && this.ProductParameterForm.value.address != ''
  //   )
  //     formData.append('organisationId', this.organisationId);
  //   formData.append("organisationName", this.ProductParameterForm.value.organisationName);
  //   formData.append("email", this.ProductParameterForm.value.email);
  //   formData.append("mobileNumber", this.ProductParameterForm.value.mobileNumber);
  //   formData.append("tinNumber", this.ProductParameterForm.value.tinNumber);
  //   formData.append("gstNumber", this.ProductParameterForm.value.gstNumber);
  //   formData.append("aadhaarNumber", this.ProductParameterForm.value.aadhaarNumber);
  //   formData.append("address", this.ProductParameterForm.value.address);
  //   if (this.ProductParameterForm.valid) {
  //     this.httpService.editOrganisation(formData)
  //       .subscribe((res) => {
  //         if (res.responseCode === 200) {
  //           // this.modalRef1.hide();
  //           this.toastr.success('', res.responseMessage,
  //             { timeOut: 5000, progressBar: true })
  //           this.getOrganisation();
  //           window.location.reload();
  //         }
  //       });
  //   } else {
  //     this.toastr.error("", "Please Fill valid data.", {
  //       timeOut: 5000,
  //       progressBar: true,
  //       positionClass: "toast-top-center"
  //     });
  //   }
  // }


}
