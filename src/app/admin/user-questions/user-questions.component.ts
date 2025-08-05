import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from 'src/app/ngo.service';
/* import { CountryISO, SearchCountryField, TooltipLabel } from 'ngx-intl-tel-input'; */
@Component({
  selector: 'app-user-questions',
  templateUrl: './user-questions.component.html',
  styleUrls: ['./user-questions.component.scss']
})
export class UserQuestionsComponent implements OnInit {
  studentQuestionForm: FormGroup | any;
  searchData: any = '';
  userQuestionList:any;
  studentQuestionId: any;
  question: any;
  answer: any;
  btnValue: boolean = true;
  saveBtn: any;
  constructor(private fb: FormBuilder, private httpService: NgoService, private toastr: ToastrService) {
   /*  this.httpService.initializeForm(); */
  }

  ngOnInit(): void {
    this.studentQuestionForm = this.fb.group({
      question: ['', Validators.required],
      answer: ['', Validators.required],
    });
    this.getUserQuestionList();
  }
  onClick(): any {
    if (this.studentQuestionForm.valid) {
      const formdata = new FormData();
      formdata.append("question", this.studentQuestionForm.value.question);
      formdata.append("answer", this.studentQuestionForm.value.answer);
      this.httpService.addUserQuestion(formdata).subscribe((res) => {
        if (res.responseCode === 200) {
          // alert(res.responseMessage);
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
  getUserQuestionList() {

    var reqOb = {
      "searchKey": this.searchData
    }
    this.httpService.getUserQuestionList(/* reqOb */).subscribe((res) => {
      if (res.responseCode === 200) {
        this.userQuestionList = res.result;

      }
    })
  }

  
}