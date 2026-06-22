import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const Main = () => {
  return (
    <div className="max-w-500 mx-auto ">
      <Navbar></Navbar>
      <Outlet></Outlet>
    </div>
  );
};

export default Main;
