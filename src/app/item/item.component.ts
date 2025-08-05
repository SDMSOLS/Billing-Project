import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../apiUrls/const";
@Component({
  selector: 'app-item',
  templateUrl: './item.component.html',
  styleUrls: ['./item.component.css']
})
export class itemComponent implements OnInit {

  btnValue: boolean = true;
  productForm: FormGroup | any;
  
  productList: any = [];
  productTypeList:any = [];
  productLstList: any;
  productId: any;
  saveBtn: any;

  productName: any;
  range: any;
  price: any;
  description: any;
  productType: any;
  oilStandards: any;
  ffaStandards: any;
  interval: any;



  constructor( private httpService: NgoService,private fb: FormBuilder,private toastr: ToastrService) { }
  ngOnInit(): void {
    this.saveBtn = 1

   


    this.productForm = this.fb.group({
      productName: ['', Validators.required],
      ffaStandards: ['', Validators.required],
      description: ['', Validators.required],
      oilStandards: ['', ([Validators.required])],
    });
    this.getItem();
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


 


 
  onClick(): any {
	  if (this.productForm.valid) {
	  const formdata = new FormData();
	    formdata.append("productName", this.productForm.value.productName);
      formdata.append("ffaStandards", this.productForm.value.ffaStandards);
      formdata.append("oilStandards", this.productForm.value.oilStandards);
      formdata.append("description", this.productForm.value.description);
	  this.httpService.addItem(formdata).subscribe((res) => {
		if (res.responseCode === 200) {
		  this.toastr.success('', res.responseMessage,
			{ timeOut: 5000, progressBar: true })
       this.interval = setInterval(() => {
              window.location.reload();

            }, 800)
			// this.modalRef1.hide();
		}
	  });
	}else{
	  this.toastr.error('', 'Please Fill valid data.',
	  { timeOut: 5000, progressBar: true })
	}
  }
  public onClick2(data:any) {
    this.saveBtn = 0
    this.productId = data._id;
    this.productName = data.productName;
    this.ffaStandards = data.ffaStandards;
    this.oilStandards = data.oilStandards;
    this.description = data.description;
    // this.date = new Date(data.date);
   
    this.btnValue = false;
  }
  onEdit() {
    const formData = new FormData();
 
    formData.append('productId', this.productId);
    formData.append('productName', this.productForm.value.productName);
    formData.append("ffaStandards", this.productForm.value.ffaStandards);
    formData.append("oilStandards", this.productForm.value.oilStandards);
    formData.append('description', this.productForm.value.description);

    if (this.productForm.valid) {
      this.httpService.editItem(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getItem();
 this.interval = setInterval(() => {
              window.location.reload();

            }, 800)          }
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

