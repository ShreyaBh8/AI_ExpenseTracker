import { SignIn } from "@clerk/clerk-react";

export default function SignInPage() {  
  return (
    <div className="authContainer">
      <div className="auth">
        <div className="auth-side">
          <img
            src="https://img.freepik.com/free-vector/audit-service-assistance-financial-report-bookkeeping-analysis-company-finances-management-financier-making-corporate-expenses-assessment_335657-752.jpg?ga=GA1.1.387626544.1741170510&semt=ais_hybrid&w=740"
            alt=""
          />
        </div>
         <div className="signUp">
          <SignIn path="/signIn" signUpUrl="/signUp" routing="path" redirectUrl="/dashboard" />
         </div>
        
      </div>
    </div>
  );
}
