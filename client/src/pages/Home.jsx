import { NavLink } from "react-router-dom";
import { SignedOut, useUser } from "@clerk/clerk-react";
import { useEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { TbArrowBadgeRightFilled } from "react-icons/tb";
import { NavBar } from "../components/NavBar";
gsap.registerPlugin(ScrollTrigger);

export const Home = () => {
  const homeRef = useRef(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const { isSignedIn, user } = useUser();

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const username = user?.firstName || "Login";

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".landingImage", { x: -300, opacity: 0, duration: 1.5 });
      gsap.from(".frontContent", { y: 150, opacity: 0, duration: 1.5, delay: 0.3 });
     }, homeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={homeRef}>
      <NavBar/>
      <div className="homeContainer">
        <div className="landingImage">
          <img src="https://cdni.iconscout.com/illustration/premium/thumb/financial-management-5155970-4309053.png" alt="Finance Illustration" />
        </div>
        <div className="frontContent">
          <h1>Manage Your <span>Money</span> Smartly</h1>
          <p style={{ marginBottom: '30px' }}>
            FinanceTrack helps you monitor income, expenses, savings goals, and more — all in one place.
          </p>
        </div>
      </div>

      <div className="ctaBottom">
        <h2>Ready to take control of your finances?</h2>
        <NavLink to="/signUp" className="getstarted">Create an Account</NavLink>
      </div>

      {/* --- Working Section --- */}
      <div className="working">
        <div className="workingExplain">
  <h1>How it <span>Works?</span></h1>
  <p className="para">
    FinanceTrack offers an intuitive process to help you stay in control of your money without any complexity.
  </p>

  {[
    { title: "Add Your Income", desc: "Log your salary, freelance gigs, or side hustles with ease. Income entries support notes and categories." },
    { title: "Track Expenses", desc: "Instantly categorize spending from groceries to subscriptions. Attach receipts or notes for reference." },
    { title: "Visualize Trends", desc: "Interactive graphs show monthly comparisons, cash flow health, and budgeting goals." },
    { title: "Set Smart Budgets", desc: "Create monthly or custom budgets and get alerts when you’re nearing limits." }
  ].map((step, index) => (
    <div className="workingStep" key={index}>
      <h4><TbArrowBadgeRightFilled fontSize={28} /> {step.title}</h4>
      <p>{step.desc}</p>
    </div>
  ))}
</div>


        <div className="workingImage">
          <img src="https://img.freepik.com/free-vector/money-management-concept-illustration_114360-1551.jpg" alt="Working Process" />
        </div>
      </div>

      {/* --- Benefits Section --- */}
      <div className="benefits">
        <div className="benefitImage">
          <img src="https://img.freepik.com/premium-photo/business-data-financial-graph-graph-financial-statistics-concept_50039-1800.jpg" className="img1" />
          <img src="/125.jpg" className="img2" />
        </div>
        <div className="benefitContent">
          <h1><span>Benefits</span> of FinanceTrack</h1>

          <div>
            <h4><TbArrowBadgeRightFilled fontSize={28} /> Better Financial Planning</h4>
            <p>Gain a clear picture of your income, expenses, and goals through personalized dashboards and insights.</p>
          </div>

          <div>
            <h4><TbArrowBadgeRightFilled fontSize={28} /> Secure & Private</h4>
            <p>We use advanced encryption, secure Clerk authentication, and never share your financial data.</p>
          </div>

          <div>
            <h4><TbArrowBadgeRightFilled fontSize={28} /> AI-Based Monthly Insights</h4>
            <p>Get personalized financial insights every month — including spending patterns, saving tips, and budget health — powered by AI.</p>
          </div>

          <div>
            <h4><TbArrowBadgeRightFilled fontSize={28} /> Download Excel Reports</h4>
            <p>Export your income and expense data in Excel format for sharing, archiving, or offline analysis.</p>
          </div>

      </div>

      </div>

      <div className="trustedSection">
      <h2>Trusted by <span>10,000+</span> people to manage their finances</h2>
      <div className="stats">
        <div>
          <h3>20K+</h3>
          <p>Transactions Tracked</p>
        </div>
        <div>
          <h3>5K+</h3>
          <p>Budgets Created</p>
        </div>
        <div>
          <h3>98%</h3>
          <p>User Satisfaction</p>
        </div>
      </div>
    </div>
    
    
      {/* --- Footer --- */}
      <footer>
        <div className="footer-container">
          <div className="footer-brand">
            <h2>FinanceTrack</h2>
            <p>Your smart personal finance dashboard.</p>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#features">Features</a></li>
              <li><a href="/dashboard">Dashboard</a></li>
              <li><a href="/signUp">Sign Up</a></li>
            </ul>
          </div>
          <div className="footer-contact">
            <h4>Contact Us</h4>
            <p>Email: support@financetrack.com</p>
            <p>Phone: +91 98765 43210</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2025 FinanceTrack. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};
