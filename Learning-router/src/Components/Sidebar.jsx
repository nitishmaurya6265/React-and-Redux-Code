import React from "react";
import {Link} from 'react-router-dom'
export default function Sidebar() {
  // take as a prop {clickhandler ,selectedtabs}
  // onClick={()=>clickhandler('Home')}
  // ${selectedtabs === 'Create Posts' && 'active'}` } onClick={()=>clickhandler('Create Posts')}
  return (
    <>
      <div
        className="d-flex flex-column flex-shrink-0 p-3 text-bg-dark sidebar"
        style={{width: "280px"}}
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
        <hr/>
          <ul className="nav nav-pills flex-column mb-auto">    
            <li>
              <Link to="/" className="nav-link text-white " >
                <svg className="bi pe-none me-2" width="16" height="16">
                  <use xlinkHref="#table"></use>
                </svg>
                Home
              </Link>
            </li>
            <li>
              <Link to="/create-post" className="nav-link text-white ">
                <svg className="bi pe-none me-2" width="16" height="16">
                  <use xlinkHref="#grid"></use>
                </svg>
                Create Posts
              </Link>
            </li>
           
          </ul>
        <hr/>
      </div>
    </>
  );
}
