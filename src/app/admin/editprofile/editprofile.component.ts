import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
import * as constants_url from "../../apiUrls/const";

@Component({
  selector: 'app-editprofile',
  templateUrl: './editprofile.component.html',
  styleUrls: ['./editprofile.component.css']
})
export class EditprofileComponent implements OnInit {
  organisationForm: FormGroup | any;
  interval:any;

  @ViewChild('password') password: ElementRef | any;
  showPassword: boolean = false;

  @ViewChild('ngOtpInput', { static: false }) ngOtpInput: any;
  config = {
    allowNumbersOnly: false,
    length: 6,
    isPasswordInput: false,
    disableAutoFocus: false,
    inputStyles: {
      'width': '50px',
      'height': '50px'
    }
  };

  isPublished: boolean | any;
  isLive: boolean | any;
  private _isDisabled!: boolean;
  organisationId: any;
  saveBtn: any;
  organisationName: any;
  email: any;
  mobileNumber: any;
  passwordValue: any;
  gstNumber: any;
  aadhaarNumber: any;
  address: any;
  btnValue: boolean;
  organisationList: any;
  profileImgaes: File | any;
  profilemain: boolean = true;
  public thumbnailPreview: any = null;
  selectedFiles: File[] | any;
  imagemain: any = [];
  imgUrl: any;
  previewUrl: any;
  isError = false;
  profilePicTouch: number = 0;

  profilePictures: any;
  role: any;
  userId: any;
  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor(private fb: FormBuilder,
    private httpService: NgoService,
    private toastr: ToastrService,
    private router: Router,
    private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.saveBtn = 1
    this.role = localStorage.getItem('role');
    this.userId = localStorage.getItem('userId');
    this.imgUrl = constants_url.imageUrl;
    this.organisationForm = this.fb.group({
      organisationName: ['', Validators.required],
      email: ['', Validators.required],
      password: ['', ([Validators.required])],
      mobileNumber: ['', Validators.required],
      gstNumber: ['', Validators.required],
      aadhaarNumber: ['', Validators.required],
      address: ['', Validators.required],

    });
    if (this.userId) {
      this.getOrganisation(this.userId);

    }

  }
  showHidePassword() {
    var pwdInput = this.password.nativeElement;
    if (pwdInput.value.length > 0) {

      this.showPassword ? pwdInput.type = "password" : pwdInput.type = "text";
      this.showPassword = !this.showPassword;
    }

  }
  getOrganisation(organizationId) {
    this.httpService.getOrganisation(organizationId).subscribe((res) => {
      if (res.responseCode === 200) {
        this.onClick2(res.result);


      }
    })
  }
  onTrim() {
    if (this.organisationForm.value.organisationName != null) {
      var value = this.organisationForm.value.organisationName;
      var newStr = value.replace(/  +/g, ' ');
      this.organisationForm.controls['organisationName'].setValue(newStr);
      // this.personalForm.controls['partyName'].setValue(value.trim());
    }
    if (this.organisationForm.value.address != null) {
      var value = this.organisationForm.value.address;
      var newStr = value.replace(/  +/g, ' ');
      this.organisationForm.controls['address'].setValue(newStr);
    }
    if (this.organisationForm.value.password != null) {
      var value = this.organisationForm.value.password;
      var newStr = value.replace(/  +/g, ' ');
      this.organisationForm.controls['password'].setValue(newStr);
    }

  }
  uploadImage(event: any, index: any) {
    if (event.target.files[0].size > 0) {
      if (event.target.files[0].type == 'image/jpeg' || event.target.files[0].type == 'image/png' || event.target.files[0].type == 'image/jpg') {
        this.selectedFiles[index] = <File>event.target.files[0];
        this.imagemain[index] = false;
        this.preview(index);
      } else {
        /* $("#uploadImg" + index).val(''); */
        this.toastr.error("Only jpg, jpeg and png file format are allowed");
      }
    } else {
      /*       $("#uploadImg" + index).val(''); */
      this.toastr.error("Not allow to upload zero bytes file");
      return;
    }

  }
  profilePicture(event: any) {
    if (event.target.files[0].size > 0) {
      if (event.target.files[0].type == 'image/jpeg' || event.target.files[0].type == 'image/png' || event.target.files[0].type == 'image/jpg') {
        this.profileImgaes = <File>event.target.files[0];
        this.profilemain = false;
        this.profilePicPreivew();
        this.isError = false;
      } else {
        /*         $("#thumbnail").val(''); */
        this.toastr.error("Only JPG, JPEG and PNG file formats are allowed");
      }
    } else {
      /* $("#thumbnail").val(''); */
      this.toastr.error("Not allowed to upload zero bytes file");
    }
  }
  profilePicPreivew() {
    // Show preview 
    var mimeType = this.profileImgaes.type;
    if (mimeType.match(/image\/*/) == null) {
      return;
    }
    var reader = new FileReader();
    reader.readAsDataURL(this.profileImgaes);
    reader.onload = (_event) => {
      this.thumbnailPreview = reader.result;
    }
  }
  preview(index: any) {
    // Show preview 
    var mimeType = this.selectedFiles[index].type;
    if (mimeType.match(/image\/*/) == null) {
      return;
    }

    var reader = new FileReader();
    reader.readAsDataURL(this.selectedFiles[index]);
    reader.onload = (_event) => {
      this.previewUrl[index] = reader.result;
    }
  }
  // onRemoveOnClose(type: any, index: any) {
  //   var flag = 0;
  //   if (type == 'thumb_image') {
  //     this.profilemain = true;
  //     this.thumbnailPreview = false;
  //     this.bannerPic = false;
  //     // this.bannerForm.setErrors({ 'invalid': true });
  //   }
  // }


  onRemoveOnClose(type: any, index: any) {
    var flag = 0;
    if (type == 'images') {
      this.imagemain[index] = true;
      this.previewUrl[index] = false;
      this.selectedFiles[index] = null;
    } else if (type == 'thumb_image') {
      this.profilemain = true;
      this.thumbnailPreview = false;
      this.profilePictures = false;

    }
  }

  public onClick2(data: any) {
    this.saveBtn = 0
    this.organisationId = data._id;
    this.organisationName = data.organisationName;
    this.email = data.email;
    this.mobileNumber = data.mobileNumber;
    this.passwordValue = data.password;
    this.organisationForm.value.password = this.password;
    this.gstNumber = data.gstNumber;
    this.aadhaarNumber = data.aadhaarNumber;
    this.profilePictures = data.uploadImages != null ? data.uploadImages : '';
    if (this.profilePictures != null) {
      this.profilemain = (this.profilePictures != null) ? false : true;
    }
    else {
      this.profilemain = true;
    }
    this.address = data.address;
    this.btnValue = false;
  }
  onEdit() {
    const formData = new FormData();
    if (this.profilePictures == undefined && this.organisationForm.value.organisationName != ''
      && this.organisationForm.value.email != '' && this.organisationForm.value.mobileNumber != '' && this.organisationForm.value.gstNumber != '' && this.organisationForm.value.aadhaarNumber != '' && this.organisationForm.value.address != ''
    ) {
      this.profilePicTouch = 1;
    }
    formData.append('organisationId', this.organisationId);
    formData.append("organisationName", this.organisationForm.value.organisationName);
    formData.append("email", this.organisationForm.value.email);
    formData.append("password", this.organisationForm.value.password);
    formData.append("mobileNumber", this.organisationForm.value.mobileNumber);
    formData.append("gstNumber", this.organisationForm.value.gstNumber);
    formData.append("aadhaarNumber", this.organisationForm.value.aadhaarNumber);
    formData.append("address", this.organisationForm.value.address);
    formData.append('profilePicture', this.profileImgaes);

    if (this.organisationForm.valid) {
      this.httpService.editOrganisation(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getOrganisation(this.userId);
            this.interval = setInterval(() => {
              window.location.reload();

            }, 800)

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