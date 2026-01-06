
import { Outlet } from "react-router";
import Navbar from "../Components/Navbar";

const GuestLayout = () => {
  return (
    <>
      <Navbar/>
      <Outlet />
    </>
  );
};

export default GuestLayout;
