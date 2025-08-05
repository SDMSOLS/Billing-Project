
// import { QuillModule } from 'ngx-quill';

import { CUSTOM_ELEMENTS_SCHEMA, NgModule } from "@angular/core";
import { HomeComponent } from "../home/home.component";
import { SigninComponent } from "../signin/signin.component";
import { LoginComponent } from "../login/login.component";
import { userResetPasswordComponent } from "../userResetPassword/userResetPassword.component";
import { HeaderComponent } from "../header/header.component";
import { FooterComponent } from "../footer/footer.component";
import { AdminHeaderComponent } from "../admin-header/admin-header.component";
import { ContactusComponent } from "./static/contactus/contactus.component";
import { PrivacypolicyComponent } from "./static/privacypolicy/privacypolicy.component";
import { TermsAndConditionComponent } from "./static/terms-and-condition/terms-and-condition.component";
import { AboutComponent } from "./static/about/about.component";
import { EditprofileComponent } from "../admin/editprofile/editprofile.component";
import { ChangepasswordComponent } from "../admin/changepassword/changepassword.component";
import { PrivacyComponent } from "../admin/privacy/privacy.component";
import { TermsComponent } from "../admin/terms/terms.component";
import { AboutUsComponent } from "../admin/about-us/about-us.component";
import { NewsDashboardComponent } from "../admin/news-dashboard/news-dashboard.component";
import { LeftAsideComponent } from "../left-aside/left-aside.component";
import { CommonModule } from "@angular/common";
import { FormsModule, ReactiveFormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { MaterialModule } from "./material.module";
import { ToastrModule } from "ngx-toastr";
import { QuillModule } from 'ngx-quill';
import { NgOtpInputModule } from 'ng-otp-input';
import { Ng2SearchPipeModule } from 'ng2-search-filter';
import { contactUsListComponent } from "../contactUsList/contactUsList.component";
import { OurWorkComponent } from "../our-work/our-work/our-work.component";
import { MemberDetailsComponent } from "../member-details/member-details/member-details.component";
import { NgxPaginationModule } from 'ngx-pagination';
import { MemberListComponent } from "../member-list/member-list/member-list.component";
import { FAQsComponent } from "../FAQs/FAQs.component";
import { itemComponent } from "../item/item.component";
import { UserQuestionsComponent } from "../admin/user-questions/user-questions.component";
import { UserQuestionDetailsComponent } from "../user-question-details/user-question-details.component";
import { ForgotPasswordComponent } from "../forgot-password/forgot-password.component";
import { CustomerBillComponent } from "../customer-bill/customer-bill.component";
import { RemittanceDetailsComponent } from "../remittance-details/remittance-details.component";
import { PartydetailsComponent } from "../admin/partydetails/partydetails.component";
import { OrganisationdetailsComponent } from "../admin/organisationdetails/organisationdetails.component";
import { BagsDetailsComponent } from "../admin/bags-details/bags-details.component";
import { ProductParameterComponent } from "../admin/product-parameter/product-parameter.component";
import { RemitancestatementComponent } from "../admin/remitancestatement/remitancestatement.component";
import { InvoiceDetailsComponent } from "../invoice-details/invoice-details.component";


@NgModule({
  declarations: [
    // HomepageComponent,
    HomeComponent,
    SigninComponent,
    LoginComponent,
    userResetPasswordComponent,
    ForgotPasswordComponent,
    HeaderComponent,
    FooterComponent,
    AdminHeaderComponent,
    ContactusComponent,
    PrivacypolicyComponent,
    TermsAndConditionComponent,
    AboutComponent,
    EditprofileComponent,
    ChangepasswordComponent,
    PrivacyComponent,
    TermsComponent,
    AboutUsComponent,
    NewsDashboardComponent,
    LeftAsideComponent,
    contactUsListComponent,
    OurWorkComponent,
    MemberDetailsComponent,
    MemberListComponent,
    CustomerBillComponent,
    FAQsComponent,
    InvoiceDetailsComponent,
    UserQuestionsComponent,
    UserQuestionDetailsComponent,
    RemittanceDetailsComponent,
    PartydetailsComponent,
    itemComponent,
    OrganisationdetailsComponent,
    BagsDetailsComponent,
    ProductParameterComponent,
    RemitancestatementComponent
    // OrderComponent

  ],
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    NgOtpInputModule,
    RouterModule,
    MaterialModule,
    Ng2SearchPipeModule,
    NgxPaginationModule,
    QuillModule.forRoot(),
    ToastrModule.forRoot(),
    // QuillModule.forRoot(),
    
  
   
    // OrderModule
    // ToastrModule.forRoot(), // ToastrModule added
    // BrowserAnimationsModule,
  
  ],
  schemas: [
    CUSTOM_ELEMENTS_SCHEMA
  ],
})
export class SharedModule {

  constructor() {
   
  }
}
