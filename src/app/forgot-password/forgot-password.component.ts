import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ToastrService } from 'ngx-toastr';
import { NgoService } from '../ngo.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-forgot-password',
  templateUrl: './forgot-password.component.html',
  styleUrls: ['./forgot-password.component.scss']
})
export class ForgotPasswordComponent implements OnInit {
  userQuestionForm:FormGroup | any;
   fullName: any;
   userId: any;
   userQuestionDetails: any = [];
   userQuestionList: any;
   searchData: any = '';
   selectedQuestions: any[] = [];
   userQuestionAnswerList: any;
   emailId: any;
 
   constructor(private route:Router,private fb: FormBuilder, private httpService: NgoService, private toastr: ToastrService) {}
 
   ngOnInit(): void {
     this.userId = localStorage.getItem('userId'); 
     this.userQuestionForm = this.fb.group({
      emailId: ['', Validators.required],
       // instructorName: ['', Validators.required],
     });
     this.getUserQuestionList();
   }
   getUserQuestionList() {
 
     var reqOb = {
       "searchKey": this.searchData
     }
     this.httpService.getUserQuestionList(/* reqOb */).subscribe((res) => {
       if (res.responseCode === 200) {
         this.userQuestionList = res.result;
         this.selectedQuestions = this.shuffleArray(this.userQuestionList).slice(0, 3);
 
       }
     })
   }
   shuffleArray(array: string[]): string[] {
     for (let i = array.length - 1; i > 0; i--) {
       const j = Math.floor(Math.random() * (i + 1));
       [array[i], array[j]] = [array[j], array[i]]; // Swap
     }
     return array;
   }
   forgotPass(): any {
     if (this.userQuestionForm.valid) {
       const formdata = new FormData();
       this.userQuestionAnswerList = localStorage.getItem("userQuestionDetails")
       formdata.append("userQuestionDetails", this.userQuestionAnswerList);
       formdata.append("emailId", this.userQuestionForm.value.emailId);
       // formdata.append("instructorName", this.instructorForm.value.instructorName);
       // formdata.append("photo", this.fileData);
       this.httpService
         .forgotPass(formdata)
         .subscribe((res) => {
           if (res.result == 3) {
             // alert(res.responseMessage);
             this.toastr.success("", res.responseMessage, {
               timeOut: 5000,
               progressBar: true,
               positionClass: "toast-top-center"
             });
            
             this.route.navigate(['/userResetPassword'])
           }else{
            this.toastr.error("", "Tray Again.", {
              timeOut: 5000,
              progressBar: true,
              positionClass: "toast-top-center"
            });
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
   putTheAns(data: any, event: any) {
     let productExists = false;
     for (let i in this.userQuestionDetails) {
       if (this.userQuestionDetails[i].question === data._id) {
         this.userQuestionDetails[i].answere = event.target.value;
         //     const filtered = this.cartDataList.filter((item: { _id: any; }) => item._id != cartdata._id);
         // localStorage.setItem("addToCartList", JSON.stringify(filtered));
         productExists = true
 
         break;
       }
     }
     if (!productExists) {
       var userQuestionDetails = {
         "question": data._id,
         "answere": event.target.value
       }
       this.userQuestionDetails.push(userQuestionDetails)
       localStorage.setItem("userQuestionDetails", JSON.stringify(this.userQuestionDetails));
 
     } else {
       localStorage.setItem("userQuestionDetails", JSON.stringify(this.userQuestionDetails));
 
     }
 
   }
   
 }
 