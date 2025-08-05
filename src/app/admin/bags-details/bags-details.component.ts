import { Component, OnInit, TemplateRef } from '@angular/core';
import { Validators, FormGroup, FormControl, FormBuilder, Form } from "@angular/forms";
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';

// import { ToastrService } from 'ngx-toastr';
export const quillConfiguration = {
  toolbar: [
    ['bold', 'italic', 'underline', 'strike'],
    ['blockquote', 'code-block'],
    [{ list: 'ordered' }, { list: 'bullet' }],
    [{ header: [1, 2, 3, 4, 5, 6, false] }],
    [{ color: [] }, { background: [] }],
    ['link'],
    /* ['clean'], */
  ],
}

@Component({
  selector: 'app-bags-details',
  templateUrl: './bags-details.component.html',
  styleUrls: ['./bags-details.component.css']
})
export class BagsDetailsComponent implements OnInit {
  // public Editor = ClassicEditor;
  form: FormGroup | any;
  bagsList: any;
  saveBtn: any;
  bagsId: any;
  typeOfBags: any;
  bagWeight: any;
  description: any;
  btnValue: boolean;
  private _isDisabled!: boolean;
  interval: any;


  public get isDisabled(): boolean {
    return this._isDisabled;
  }
  constructor(private fb: FormBuilder,
    private httpService: NgoService,
    private toastr: ToastrService
    // private toastr: ToastrService
  ) { }

  ngOnInit(): void {
    this.saveBtn = 1

    this.form = this.fb.group({
      typeOfBags: ['', Validators.required],
      bagWeight: ['', Validators.required],
      description: ['', Validators.required],


    });
    this.getBags();
  }

  getBags() {
    this.httpService.getBags().subscribe((res) => {
      if (res.responseCode === 200) {
        this.bagsList = res.result;


      }
    })
  }

  onClick(): any {
    if (this.form.valid) {
      const formdata = new FormData();


      formdata.append("typeOfBags", this.form.value.typeOfBags);
      formdata.append("bagWeight", this.form.value.bagWeight);
      formdata.append("description", this.form.value.description);

      this.httpService.addBags(formdata).subscribe((res) => {
        if (res.responseCode === 200) {
          this.toastr.success('', res.responseMessage,
            { timeOut: 5000, progressBar: true })
 this.interval = setInterval(() => {
              window.location.reload();

            }, 800)          // this.modalRef1.hide();
        }
      });
    } else {
      this.toastr.error('', 'Please Fill valid data.',
        { timeOut: 5000, progressBar: true })
    }

  }
  public onClick2(data: any) {
    this.saveBtn = 0
    this.bagsId = data._id;
    this.typeOfBags = data.typeOfBags;
    this.bagWeight = data.bagWeight;
    this.description = data.description;

    this.btnValue = false;
  }


  onEdit() {
    const formData = new FormData();
    if (this.form.value.typeOfBags != ''
      && this.form.value.bagWeight != '' && this.form.value.description != '')
      formData.append("bagsId", this.bagsId);
      formData.append("typeOfBags", this.form.value.typeOfBags);
    formData.append("bagWeight", this.form.value.bagWeight);
    formData.append("description", this.form.value.description);
    if (this.form.valid) {
      this.httpService.editBags(formData)
        .subscribe((res) => {
          if (res.responseCode === 200) {
            // this.modalRef1.hide();
            this.toastr.success('', res.responseMessage,
              { timeOut: 5000, progressBar: true })
            this.getBags();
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

