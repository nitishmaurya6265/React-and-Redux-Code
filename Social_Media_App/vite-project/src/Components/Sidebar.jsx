import React from "react";

export default function Sidebar({ clickhandler, selectedtabs }) {
  return (
    <>
      <div
        className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark sidebar"
        style={{ width: "280px" }}
      >
        <a
          href="/"
          className="d-flex align-items-center mb-3 mb-md-0 me-md-auto text-white text-decoration-none"
        >
          <svg className="bi pe-none me-2" width="40" height="32">
            <use xlinkHref="#bootstrap"></use>
          </svg>
          <span className="fs-4">Sidebar</span>
        </a>
        <hr />
        <ul className="nav nav-pills flex-column mb-auto">
          <li>
            <a
              href="#"
              className={`nav-link text-white ${
                selectedtabs === "Home" && "active"
              }`}
              onClick={() => clickhandler("Home")}
            >
              <svg className="bi pe-none me-2" width="16" height="16">
                <use xlinkHref="#table"></use>
              </svg>
              Home
            </a>
          </li>
          <li>
            <a
              href="#"
              className={`nav-link text-white ${
                selectedtabs === "Create Posts" && "active"
              }`}
              onClick={() => clickhandler("Create Posts")}
            >
              <svg className="bi pe-none me-2" width="16" height="16">
                <use xlinkHref="#grid"></use>
              </svg>
              Create Posts
            </a>
          </li>
        </ul>
        <hr />
      </div>
    </>
  );
}
