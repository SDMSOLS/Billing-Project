import { Injectable } from '@angular/core';
import * as constants_url from "./apiUrls/const";
import { HttpClient, HttpHeaders, HttpParams } from "@angular/common/http"
import { Observable, timer } from "rxjs";
import { debounceTime, map } from "rxjs/operators";
import { FormBuilder, FormGroup } from '@angular/forms';
@Injectable({
  providedIn: 'root'
})
export class NgoService {

  myForm: FormGroup | any;
  constructor(public http: HttpClient, private fb: FormBuilder) { }
  public extractData(res: Response) {
    let body = res;
    return body || {};
  }

  userLogin(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/userLogin`, data, {
        headers: new HttpHeaders({
        })
      })
  }
  userForgotPass(forgotPassword: any): Observable<any> {
    return this.http.post(`${constants_url.BASE_API_URL}/user/userForgotPass`, forgotPassword, {
      headers: new HttpHeaders({
      })
    })
  }
  userGetOtpTime(data: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/userGetOtpTime?id=` + data, {
        headers: new HttpHeaders({
        })
      })
  }
  userVerifyOtp(reqOb: any): Observable<any> {
    return this.http.post(`${constants_url.BASE_API_URL}/user/userVerifyOtp`, reqOb, {
      headers: new HttpHeaders({
      })
    })
  }
  userResetPassword(data: any): Observable<any> {
    return this.http.post(`${constants_url.BASE_API_URL}/user/userResetPassword`, data, {
      headers: new HttpHeaders({
      })
    })
  }


  getGalleryDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/getGalleryDetails`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addCategory(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/category`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  addSubCategory(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/subCategory`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  getSubCategory(data: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/sub-category?categoryId=` + data.categoryId, {
        headers: new HttpHeaders({
        })
      })
  }
  userContactUs(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/contact_us`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  updateaboutUs(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/staticContent`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  updateAdminTerms(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/staticContent`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  updateAdminPrivacy(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/staticContent`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getAdminPrivacy(token: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/content?type=privacy`, {
        headers: new HttpHeaders({

        })
      })
  }
  getAboutus(data: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/content?type=aboutUs`, {
        headers: new HttpHeaders({

        })
      })
  }
  getAdminTerm(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/content?type=term`, {
        headers: new HttpHeaders({

        })
      })
  }
  addStory(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/story`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  updateStory(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/story`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  getVolunteer(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/getVolunteer`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }

  getAllNewsStory(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/getAllNewsStory`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getWorkDetailst(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/getWorkDetailst`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  userUpdateProfile(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/user/userUpdateProfile`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getSubCategoryList(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/subCategory`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  changePassword(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/changePassword`, data, {
        headers: new HttpHeaders({
        })
      })
  }
  editSubCategory(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/subCategory`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  addStoryComment(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/storyComment`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));5r
  }
  editCategory(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/category`, data, {
        headers: new HttpHeaders({

        })
      })
  }


  deleteStory(data: any): Observable<any> {
    return this.http
      .delete(`${constants_url.BASE_API_URL}/admin/story/` + data.id, {
        headers: new HttpHeaders({

        })
      })
  }
  getContactUsList(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/getContactUsList`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  getItem(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/item`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addItem(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/item`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editItem(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/item`, data, {
        headers: new HttpHeaders({

        })
      })
  }

  getOurWork(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/OurWork`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addOurWork(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/OurWork`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editOurWork(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/OurWork`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getVideo(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/video`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addVideo(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/video`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editVideo(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/video`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getEmployeeDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/EmployeeDetails`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addInvoiceDetails(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/InvoiceDetails`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editEmployeeDetails(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/EmployeeDetails`, data, {
        headers: new HttpHeaders({

        })
      })
  }

  getMemberDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/MemberDetails`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addMemberDetails(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/MemberDetails`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editMemberDetails(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/MemberDetails`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getPartyDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/party-details`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addPartyDetails(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/party-details`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editPartyDetails(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/party-details`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getVideoDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/getVideoDetails`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  getVisionMission(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/VisionMission`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  getAboutVisionMission(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/user/mission-vision`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addVisionMission(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/VisionMission`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editVisionMission(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/VisionMission`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getReview(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/Comment`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addReview(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/Comment`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editReview(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/Comment`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getFaq(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/FAQs`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addFaq(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/FAQs`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editFaq(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/FAQs`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getAllFaq(data: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/faq`, {
        headers: new HttpHeaders({
        }),
        params: new HttpParams().set('userType', data.userType)
      })
  }
  getUserDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/getUserDetails`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addUserQuestion(data): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/user-question`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  getUserQuestionList(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/user-question`, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  userQuestion(data): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/user-question`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }

  forgotPass(data): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/user/forgotPass`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  addSeller(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/seller`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editSeller(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/seller`, data, {
        headers: new HttpHeaders({

        })
      })
  }

  getSellerDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/seller`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }

  country(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/country`)
  }
  getState(countryId: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/states?countryId=` + countryId)
  }
  getCity(stateId: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/city?stateId=` + stateId)
  }
  addOrganisation(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/organisation`, data, {
        headers: new HttpHeaders({
        })
      })
  }
  editOrganisation(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/organisation`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getOrganisation(organizationId): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/organisation?organizationId=` + organizationId, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }


  addBags(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/bags`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  getBags(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/bags`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  editBags(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/bags`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  addParameter(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/product-parameter`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  getProductParameter(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/product-parameter`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }

  getPurchaseDetails(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/purchase-details`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  addPurchaseDetails(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/purchase-details`, data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  editPurchaseDetails(data: any): Observable<any> {
    return this.http
      .put(`${constants_url.BASE_API_URL}/admin/purchase-details`, data, {
        headers: new HttpHeaders({

        })
      })
  }
  getPurchaseDetailsFilter(details: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/purchase-details-filter?status=` + details.status + '&partId=' + details.partId, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }

  remitanceReportDownload(data: any): Observable<any> {
    return this.http
      .post(`${constants_url.BASE_API_URL}/admin/remitance-report-download?data=` + data, {
        headers: new HttpHeaders({
          // "Content-Type": "application/json",
        }),
      })
    // .pipe(map(this.extractData));
  }
  getProductParameterFFADetailsById(productDetails: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/product-parameter-ffa-details?productId=` + productDetails.productId + '&ffaResult=' + productDetails.ffaResult, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
  getProductParameterOILDetailsById(productDetails: any): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/product-parameter-oil-details?productId=` + productDetails.productId + '&oilResult=' + productDetails.oilResult, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
   deleteInvoice(data: any): Observable<any> {
    return this.http
      .delete(`${constants_url.BASE_API_URL}/admin/delete-invoice?labId=` + data.labId+ '&purchaseId=' + data.purchaseId, {
        headers: new HttpHeaders({

        })
      })
  }
  whatsappSendSms(): Observable<any> {
    return this.http
      .get(`${constants_url.BASE_API_URL}/admin/whatsappSendSms`, {
        headers: new HttpHeaders({
          "Content-Type": "application/json",

        })
      })
    // .pipe(map(this.extractData));
  }
}
