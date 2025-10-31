import React, { useState, useEffect } from "react";
import { useSearchParams, Link } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

import breakfast from "../../assets/images/breakfast.jpg";
import lunch from "../../assets/images/lunch.jpg";
import dinner from "../../assets/images/dinner.jpg";

const defaultImages = {
  breakFast: breakfast,
  lunch: lunch,
  dinner: dinner,
};

const UnitCountSeven = () => {
  const REACT_APP_API_URL = process.env.REACT_APP_API_URL;



  const [searchParams] = useSearchParams();
  const user = JSON.parse(localStorage.getItem("user")) || {};

  const [formData, setFormData] = useState({
    weight: "",
    steps: "",
    waterintake: "",
    focusAction: "Action",
    Cust_ID: user?.Cust_ID,
    dop: searchParams.get("dop"),
    dopdate: searchParams.get("dopdate"),
    dboperation: "UPDATE",
  });

  const [snacksData, setSnacksData] = useState([]);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      dop: searchParams.get("dop") || "1",
      dopdate: searchParams.get("dopdate") || "2023-04-11",
    }));
  }, [searchParams]);

  useEffect(() => {
    const fetchSnackOptions = async () => {
      try {
        const response = await axios.post(`${REACT_APP_API_URL}/snack_options`, {
          Cust_ID: user?.Cust_ID,
          useremail: user?.email,
        });
        console.log("Snack API Response:", response.data);
        setSnacksData(response.data);
      } catch (error) {
        console.error("Error fetching snack options:", error);
      }
    };

    fetchSnackOptions();
  }, [user?.Cust_ID, user?.email]);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submission data:", formData);

    const submitFormData = async () => {
      try {
        const response = await axios.post(`${REACT_APP_API_URL}/updateHealthSnacksData`, {
          ...formData,
          Cust_ID: user?.Cust_ID,
          useremail: user?.email,
        });
        console.log("Server Response:", response.data);
        
        // Show success message with SweetAlert
        if (response.data.message === "Snacks data updated.") {
          Swal.fire({
            title: "Success!",
            text: "Snacks data updated successfully.",
            icon: "success",
            confirmButtonColor: "#3085d6",
            confirmButtonText: "OK"
          });
        }
      } catch (error) {
        console.error("Error submitting form data:", error);
        // Show error message with SweetAlert
        Swal.fire({
          title: "Error!",
          text: "Failed to update snacks data. Please try again.",
          icon: "error",
          confirmButtonColor: "#d33",
          confirmButtonText: "OK"
        });
      }
    };

    submitFormData();
  };





  useEffect(() => {
    const fetchHealthData = async () => {
      try {
        const payload = {
          Cust_ID: user?.Cust_ID,
          dop: searchParams.get("dop"),
          dopdate: searchParams.get("dopdate"),
        };
  
        console.log("payload=",payload);
  
        if (!user.Cust_ID) return;
  
        const response = await fetch(`${REACT_APP_API_URL}/HealthFormDataFetched`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(payload)
        });
  
        if (!response.ok) {
          throw new Error("Failed to fetch health data");
        }
  
        const data = await response.json();
        console.log("Health data received:", data);
        
        if (data.success && data.data.length > 0) {
          const healthData = data.data[0];
         
          setFormData(prev => ({
            ...prev,
            snack1: healthData.snack1 || "",
            snack2: healthData.snack2 || "",
            snack3: healthData.snack3 || "",
            snack4: healthData.snack3 || "",
            snack5: healthData.snack3 || "",
            snack6: healthData.snack3 || "",
            snack7: healthData.snack3 || "",
            snack8: healthData.snack3 || "",
            snack9: healthData.snack3 || "",
            snack10: healthData.snack10 || "",
          }));
        }
      } catch (error) {
        console.error("Error fetching health data:", error);
      }
    };
  
    fetchHealthData();
  }, [user.Cust_ID]);



  return (
    <div className="col-12">
      <div className="card radius-12">
        <div className="card-body p-16">
          <div className="row gy-4">
            <h6 className="text-center">
              Daily Data - Day of {formData.dop} {formData.dopdate}
            </h6>

            {/* Navigation Tabs */}
            <div className="col-12">
              <div className="btn-group mb-4 mt-2" role="group">
                <input type="radio" className="btn-check" name="btnradio" id="btnradio1" defaultChecked={false} />
                <label className="btn btn-outline-primary-600 px-20 py-11 radius-8" htmlFor="btnradio1">
                  <Link
                    to={`/healthdata?dop=${encodeURIComponent(formData.dop)}&dopdate=${encodeURIComponent(formData.dopdate)}`}
                    className="text-decoration-none"
                  >
                    HEALTH DATA
                  </Link>
                </label>

                <input type="radio" className="btn-check" name="btnradio" id="btnradio2" defaultChecked={true} />
                <label className="btn btn-outline-primary-600 px-20 py-11" htmlFor="btnradio2">
                  <Link
                    to={`/snacks?dop=${encodeURIComponent(formData.dop)}&dopdate=${encodeURIComponent(formData.dopdate)}`}
                    className="text-decoration-none"
                  >
                    SNACKS
                  </Link>
                </label>

                <input type="radio" className="btn-check" name="btnradio" id="btnradio3" defaultChecked={false} />
                <label className="btn btn-outline-primary-600 px-20 py-11 radius-8" htmlFor="btnradio3">
                  <Link
                    to={`/dietpics?dop=${encodeURIComponent(formData.dop)}&dopdate=${encodeURIComponent(formData.dopdate)}`}
                    className="text-decoration-none"
                  >
                    DIET PICS
                  </Link>
                </label>
              </div>
            </div>

            {/* Snack Form */}
            <div className="container" style={{ width: "95%" }}>
              <div className="col-12" style={{ padding: "20px" }}>
                <form className="row g-3" onSubmit={handleSubmit}>
                  {snacksData.length > 0 &&
                    snacksData.map((snack, index) => {
                      const snackNum = index + 1;
                      const fieldName = `snack${snackNum}`;
                      return (
                        <div key={fieldName} className="col-md-3">
                          <label htmlFor={fieldName} className="form-label">
                            Snack {snackNum}
                          </label>
                          <select
                            id={fieldName}
                            name={fieldName}
                            className="form-select btn btn-outline-primary-600"
                            value={formData[fieldName] || "Choose"}
                            onChange={handleInputChange}
                          >
                            <option value="Choose">Choose</option>
                            {snack.snack_options.map((option, idx) => (
                              <option key={idx} value={option}>
                                {option}
                              </option>
                            ))}
                          </select>
                        </div>
                      );
                    })}

                  <hr className="my-4" />

                  {/* Hidden Inputs */}
                  <input type="hidden" name="Cust_ID" value={formData.Cust_ID} />
                  <input type="hidden" name="dop" value={formData.dop} />
                  <input type="hidden" name="dopdate" value={formData.dopdate} />
                  <input type="hidden" name="dboperation" value="UPDATE" />

                  {/* Submit */}
                  <div className="col-12 mt-4 text-center">
                    <button type="submit" className="btn btn-primary px-5">
                      SAVE
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UnitCountSeven;