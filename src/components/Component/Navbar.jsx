
import React from "react";
import { FiSearch } from "react-icons/fi";
import { AiOutlineBell } from "react-icons/ai";
import { CgProfile } from "react-icons/cg";
import { FcSms } from "react-icons/fc";
const Navbar = () => {
  return (
    <div className="navbar navbar-expand-lg bg-body-tertiary" style={{ backgroundColor: "" }}>
      <div className="container-fluid">

        {/* Company Logo & Search */}
        <div className="d-flex align-items-center gap-5">
          <div className="navbar-brand">
            Company Logo
          </div>

          {/* Search Bar */}
          <div
            className="position-relative"
            style={{ cursor: "pointer", width: "250px" }}
          >
            <FiSearch
              className="position-absolute top-50 start-0 translate-middle-y ms-3"
            />

            <input
              type="text"
              placeholder="Search"
              className="form-control ps-5"
              style={{ cursor: "pointer",width:"50Vh", radius:"10px" }} 
              
            />
          </div>
        </div>

        {/* Mobile Toggle */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNavAltMarkup"
          aria-controls="navbarNavAltMarkup"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div
          className="collapse navbar-collapse"
          id="navbarNavAltMarkup"
        >
          <div className="d-flex align-items-center justify-content-start ms-auto gap-4">

            {/* Profile */}
            <div className="nav-link" style={{ cursor: "pointer" }}>
              <CgProfile size={22} />
            </div>

            {/* Features */}
            <div className="nav-link" style={{ cursor: "pointer" }}>
              Features
            </div>
            {/* Message Box
            <div className="nav-link" style={{ cursor: "pointer" }}>
              <FcSms size={22} />
            </div> */}

            {/* Notification */}
            <div
              className="nav-link"
              style={{ cursor: "pointer" }}
            >
              <AiOutlineBell size={22} />
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};

export default Navbar;

