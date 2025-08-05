import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
// import { CategoryComponent } from './category/category.component';
import { SigninComponent } from './signin/signin.component';
import { LoginComponent } from './login/login.component';
import { userResetPasswordComponent } from './userResetPassword/userResetPassword.component';
import { ContactusComponent } from './shared/static/contactus/contactus.component';
import { AboutComponent } from './shared/static/about/about.component';
import { PrivacypolicyComponent } from './shared/static/privacypolicy/privacypolicy.component';
import { TermsAndConditionComponent } from './shared/static/terms-and-condition/terms-and-condition.component';
import { EditprofileComponent } from './admin/editprofile/editprofile.component';
import { ChangepasswordComponent } from './admin/changepassword/changepassword.component';
import { TermsComponent } from './admin/terms/terms.component';
import { PrivacyComponent } from './admin/privacy/privacy.component';
import { AboutUsComponent } from './admin/about-us/about-us.component';
import { NewsDashboardComponent } from './admin/news-dashboard/news-dashboard.component';
import { AuthGuardService } from './shared/auth-guard.service';
import { contactUsListComponent } from './contactUsList/contactUsList.component';
import { OurWorkComponent } from './our-work/our-work/our-work.component';
import { MemberDetailsComponent } from './member-details/member-details/member-details.component';
import { MemberListComponent } from './member-list/member-list/member-list.component';
import { FAQsComponent } from './FAQs/FAQs.component';
import { itemComponent } from './item/item.component';
import { UserQuestionsComponent } from './admin/user-questions/user-questions.component';
import { UserQuestionDetailsComponent } from './user-question-details/user-question-details.component';
import { ForgotPasswordComponent } from './forgot-password/forgot-password.component';
import { CustomerBillComponent } from './customer-bill/customer-bill.component';
import { RemittanceDetailsComponent } from './remittance-details/remittance-details.component';
import { PartydetailsComponent } from './admin/partydetails/partydetails.component';
import { OrganisationdetailsComponent } from './admin/organisationdetails/organisationdetails.component';
import { BagsDetailsComponent } from './admin/bags-details/bags-details.component';
import { ProductParameterComponent } from './admin/product-parameter/product-parameter.component';
import { RemitancestatementComponent } from './admin/remitancestatement/remitancestatement.component';
import { InvoiceDetailsComponent } from './invoice-details/invoice-details.component';


const routes: Routes = [
  {
    path: '',
    component: LoginComponent
  },
 
  {
    path: 'editProfile',
    // canActivate: [AuthGuardService],
    component: EditprofileComponent
  },
  {
    path: 'changePassword',
    // canActivate: [AuthGuardService],
    component: ChangepasswordComponent
  },
  {
    path: 'signin',
    component: SigninComponent
  },
  {
    path: 'login',
    component: LoginComponent
  },
  {
    path: 'userResetPassword',
    component: userResetPasswordComponent
  },
  {
    path: 'forgot-password',
    component: ForgotPasswordComponent
  },
  {
    path: 'contact-us',
    component: ContactusComponent
  },
  {
    path: 'about',
    component: AboutComponent
  },
  {
    path: 'privacy-policy',
    component: PrivacypolicyComponent
  },
  {
    path: 'termsAndCondition',
    component: TermsAndConditionComponent
  },
  {
    path: "terms",
    // canActivate: [AuthGuardService],
    component: TermsComponent
  },
  {
    path: "about-us",
    // canActivate: [AuthGuardService],
    component: AboutUsComponent
  },
  {
    path: "privacy",
    // canActivate: [AuthGuardService],
    component: PrivacyComponent
  },
  {
    path: "news-dashboard",
    // canActivate: [AuthGuardService],
    component: NewsDashboardComponent
  },
  {
    path: 'contactUsList',
    component: contactUsListComponent
  },
  
  {
    path: 'ourWork',
    // canActivate: [AuthGuardService],
    component: OurWorkComponent
  },
  {
    path: 'InvoiceDetails',
    // canActivate: [AuthGuardService],
    component: InvoiceDetailsComponent
  },
  {
    path: 'remittance-details',
    // canActivate: [AuthGuardService],
    component: RemittanceDetailsComponent
  },
  {
    path: 'MemberDetails',
    // canActivate: [AuthGuardService],
    component: MemberDetailsComponent
  },
  
  {
    path: 'memberList',
    component: MemberListComponent
  },
  {
    path: 'customer-bill',
    // canActivate: [AuthGuardService],
    component: CustomerBillComponent
  },
  {
    path: 'FAQs',
    component: FAQsComponent
  },
  {
    path: 'user-question',
    component: UserQuestionsComponent
  },
  {
    path: 'question-answer',
    component: UserQuestionDetailsComponent
  },
  {
    path: 'party-details',
    component: PartydetailsComponent
  },
  {
    path: 'organization-details',
    component: OrganisationdetailsComponent
  },
  {
    path: 'product',
    // canActivate: [AuthGuardService],
    component: itemComponent
  },
  {
    path: 'bag-details',
    // canActivate: [AuthGuardService],
    component: BagsDetailsComponent
  },
  {
    path: 'product-parameter',
    // canActivate: [AuthGuardService],
    component: ProductParameterComponent
  },
  {
    path: 'remittance-report',
    component: RemitancestatementComponent
  },
  
];

@NgModule({
  imports: [RouterModule.forRoot(routes, {
    initialNavigation: 'enabledBlocking'
  })],
  exports: [RouterModule]
})
export class AppRoutingModule {

}
