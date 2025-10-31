import React, { useEffect, useState } from "react";
import $ from "jquery";
import "datatables.net-dt/js/dataTables.dataTables.js";
import { Icon } from "@iconify/react/dist/iconify.js";
import { Link } from "react-router-dom";
// import Logout from "./Logout";
import axios from "axios";

const TableDataLayer = () => {
 const REACT_APP_API_URL = process.env.REACT_APP_API_URL;

  const [userTableApiData, setUserTableApiData] = useState([]);
  const [devices, setDevices] = useState([]);
  const [IsAuthenticated, setIsAuthenticated] = useState(true);


  useEffect(() => {
    axios.get(`${REACT_APP_API_URL}/api/sessions`, { withCredentials: true })
      .then(res => setDevices(res.data))
      .catch(() => setIsAuthenticated(false));
  }, []);

  const handleLogoutAll = async () => {
    await axios.post(`${REACT_APP_API_URL}/api/logout-all`, {}, { withCredentials: true });
    setIsAuthenticated(false);
  };

  const handleSingleLogout = async (token) => {
    await axios.post(`${REACT_APP_API_URL}/api/logout-one`, { token }, { withCredentials: true });
    setDevices(prev => prev.filter(d => d.session_token !== token));
  };






  useEffect(() => {
    // Ensure that table initialization happens only after data is available
    if (userTableApiData.length > 0) {
      const table = $("#dataTable").DataTable({
        pageLength: 10,
      });

      return () => {
        table.destroy(true);
      };
    }
  }, [userTableApiData]); // Re-run effect when userTableApiData changes



  const user = JSON.parse(localStorage.getItem("user"));
  console.log("user--------------------",user)

  useEffect(() => {
    const body = {
      email: user.email,
      user_id: user.Cust_ID,
    };

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${REACT_APP_API_URL}/api/userTableData/`, true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onload = () => {
      if (xhr.status === 200 || xhr.status === 201) {
        try {
          const apiData = JSON.parse(xhr.responseText);
          // console.log("UserTableApiData------", apiData);
          setUserTableApiData(apiData.userTableApiData); // Set data after successful API call
        } catch (error) {
          console.error("Error parsing response:", error);
        }
      } else {
        console.error("Request failed with status:", xhr.status);
      }
    };

    xhr.onerror = () => {
      console.error("Network error occurred");
    };

    xhr.send(JSON.stringify(body));

    return () => {
      xhr.abort();
    };
  }, []);

  return (
    <div className="card basic-data-table">
      <div className="card-header">
        <h5 className="card-title mb-0">Login Devices</h5>
        <button onClick={handleLogoutAll}>Logout from All Devices</button>
      </div>
      <div className="card-body" >
        <table
          className="table bordered-table mb-0 text-center"
          id="dataTable"
          data-page-length={10}
        >
          <thead>
            <tr>
              <th scope="col text-center" >
                <div className="form-check style-check d-flex align-items-center">
                  <input className="form-check-input" type="checkbox" />
                  <label className="form-check-label text-center">S.L</label>
                </div>
              </th>
              <th scope="col" className="text-center">ip address</th>
              {/* <th scope="col" className="text-center">Name</th> */}
              
              <th scope="col" className="dt-orderable-asc dt-orderable-desc text-center">
                Device
              </th>
              <th scope="col" className="text-center">Status</th>
              <th scope="col" className="text-center">Date</th>
              <th scope="col" className="text-center">Action</th>
            </tr>
          </thead>
          <tbody>
            {userTableApiData.map((item, index) => (
              <tr key={index}>
                {console.log("item", item)}
                <td>
                  <div className="form-check style-check d-flex align-items-center">
                    <input className="form-check-input" type="checkbox" />
                    <label className="form-check-label text-center">{index + 1}</label>
                  </div>
                </td>
                <td>
                  <Link to="#" className="text-primary-600">
                    {item.ip_address}
                  </Link>
                </td>
                {/* <td>
                  <div className="d-flex align-items-center">
                    
                    <h6 className="text-md mb-0 fw-medium flex-grow-1">
                      {item.username}
                    </h6>
                  </div>
                </td> */}
                <td title={item.device_info}>{item.device_info?.slice(0, 12)}....</td>


                <td>
                  <span className="bg-success-focus text-success-main px-24 py-4 rounded-pill fw-medium text-sm">
                  {item.status}
                  </span>
                </td>
                <td>{item.created_at}</td>
                
                <td>
                  
                  <Link
                    to="#"
                    className="w-32-px h-32-px me-8 bg-success-focus text-success-main rounded-circle d-inline-flex align-items-center justify-content-center"
                  >
                    <Icon icon="majesticons:logout-line" />
                  </Link>
                  <Link
                    to="#"
                    className="w-32-px h-32-px me-8 bg-danger-focus text-danger-main rounded-circle d-inline-flex align-items-center justify-content-center"
                  >
                    <Icon icon="mingcute:delete-2-line" onClick={() => handleSingleLogout(item.session_token)}/>
                  </Link>
                </td>

                
              </tr>
            ))}
          </tbody>
        </table>
      </div>


    </div>
  );
};

export default TableDataLayer;
