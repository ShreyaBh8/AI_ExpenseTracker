import { SideNav } from "../components/SideNav";
import { NavBar } from "../components/NavBar";
import { useEffect,useState } from "react";
import { Outlet } from "react-router-dom";
import axios from "axios";
import { useUser } from "@clerk/clerk-react";

export default function Dashboard() {
  const { user } = useUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  const [transaction, setTransaction] = useState([]);
  const fetchTransactionData = async () => {
    try {
      const URL = `${import.meta.env.VITE_APP_BACKEND_URL}/api/auth/getTransactionData`;
      const res = await axios.post(URL, { email });
      if (res.data.success) setTransaction(res?.data?.data);
    } catch (error) {
      console.log(error);
    }
  };
 useEffect(() => {
  if (email) {
    fetchTransactionData();
  }
}, [email]);

   console.log(transaction);
  const [isMobileView, setIsMobileView] = useState(window.innerWidth <= 1024);
  useEffect(() => {
    const handleResize = () => {
      setIsMobileView(window.innerWidth <= 1024);
    };
    window.addEventListener("resize", handleResize);
    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <>
    <NavBar/>
    <div className="dashboard">
      <div className="home-container">
      {isMobileView ? (
        <Outlet context={{ transaction }} />
      ) : (
        <div className="desktop-layout">
          <SideNav />
          <Outlet context={{ transaction }} />
        </div>
      )}
    </div>
    </div>
    </>
  )
}
