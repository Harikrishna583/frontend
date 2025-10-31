import React, { useState, useEffect } from "react";
import { useSearchParams, Link, useLocation } from "react-router-dom";
import Swal from "sweetalert2";

import breakfast from "../../assets/images/breakfast.jpg";
import lunch from "../../assets/images/lunch.jpg";
import dinner from "../../assets/images/dinner.jpg";

// Placeholder images (replace with actual paths or URLs)
const defaultImages = {
  breakFast: breakfast,
  lunch: lunch,
  dinner: dinner,
};

const UnitCountSeven = () => {
 const REACT_APP_API_URL = process.env.REACT_APP_API_URL;
 const REACT_APP_HEALTH_FORM_DATA_FETCHED = process.env.REACT_APP_HEALTH_FORM_DATA_FETCHED;


  const [searchParams] = useSearchParams();
  const user = JSON.parse(localStorage.getItem("user")) || {};
  const location = useLocation();
  const currentPath = location.pathname;
  
  // State for form inputs and image previews
  const [formData, setFormData] = useState({
    custid: user?.Cust_ID || 0,
    dop: searchParams.get("dop") || "1",
    dopdate: searchParams.get("dopdate") || "2023-04-11",
    dboperation: "INSERT",
  });

  // State for image previews
  const [imagePreviews, setImagePreviews] = useState({
    breakFast: defaultImages.breakFast,
    lunch: defaultImages.lunch,
    dinner: defaultImages.dinner,
  });

  // State for selected files
  const [files, setFiles] = useState({
    breakFast: null,
    lunch: null,
    dinner: null,
  });

  // Handle URL search parameters
  const dop = searchParams.get("dop") || formData.dop;
  const dopdate = searchParams.get("dopdate") || formData.dopdate;

  // Update formData with search parameters
  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      dop,
      dopdate,
    }));
  }, [dop, dopdate]);

  // Handle file selection and preview
  const onFileSelected = (event, type) => {
    const file = event.target.files[0];
    if (file) {
      setFiles((prev) => ({ ...prev, [type]: file }));
      setImagePreviews((prev) => ({
        ...prev,
        [type]: URL.createObjectURL(file),
      }));
    }
  };

  // Handle form submission
  const handleSubmit = (e, type) => {
    e.preventDefault();
    const file = files[type];
    if (!file) {
      Swal.fire({
        title: "No File Selected",
        text: `Please select an image for ${type} before saving.`,
        icon: "warning",
        confirmButtonColor: "#3085d6",
        confirmButtonText: "OK"
      });
      return;
    }

    const formDataToSend = new FormData();
    formDataToSend.append("formFileLg", file);
    formDataToSend.append("custId", formData.custid);
    formDataToSend.append("imgType", type);
    formDataToSend.append("dop", formData.dop);
    formDataToSend.append("dopdate", formData.dopdate);
    formDataToSend.append("dboperation", formData.dboperation);

    const xhr = new XMLHttpRequest();
    xhr.open("POST", `${REACT_APP_API_URL}/dailyDietpics`, true);

    // Show loading alert
    Swal.fire({
      title: "Uploading...",
      text: "Please wait while we upload your image.",
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      }
    });

    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        const response = JSON.parse(xhr.responseText);
        console.log(`Upload success for ${type}:`, response);
        
        // Show success message
        Swal.fire({
          title: "Success!",
          text: `${type.charAt(0).toUpperCase() + type.slice(1)} image uploaded successfully.`,
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "OK"
        });
      } else {
        console.error(`Upload failed for ${type}:`, xhr.responseText);
        
        // Show error message
        Swal.fire({
          title: "Upload Failed!",
          text: "There was an error uploading your image. Please try again.",
          icon: "error",
          confirmButtonColor: "#d33",
          confirmButtonText: "OK"
        });
      }
    };

    xhr.onerror = function () {
      console.error(`XHR error during upload for ${type}`);
      
      // Show error message
      Swal.fire({
        title: "Network Error!",
        text: "There was a network error. Please check your connection and try again.",
        icon: "error",
        confirmButtonColor: "#d33",
        confirmButtonText: "OK"
      });
    };

    xhr.send(formDataToSend);
  };

                                                
                                                
                                                
useEffect(() => {
  const fetchHealthData = async () => {
    try {
      const payload = {
        Cust_ID: user?.Cust_ID,
        dop: searchParams.get("dop"),
        dopdate: searchParams.get("dopdate"),
      };

      if (!user?.Cust_ID) return;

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
      console.log("Full API response:", data);
      
      if (data.success && data.data.length > 0) {
        const healthData = data.data[0];
        
        console.log("Image paths from API:", {
          breakfast: healthData.breakfast_pic,
          lunch: healthData.lunch_pic,
          dinner: healthData.dinner_pic
        });

        // Update formData
        setFormData(prev => ({
          ...prev,
          breakFast: healthData.breakfast_pic,
          lunch: healthData.lunch_pic,
          dinner: healthData.dinner_pic,
        }));

        // Update image previews
        const newImagePreviews = {
          breakFast: formatImageUrl(healthData.breakfast_pic, 'breakFast'),
          lunch: formatImageUrl(healthData.lunch_pic, 'lunch'),
          dinner: formatImageUrl(healthData.dinner_pic, 'dinner'),
        };
        
        setImagePreviews(newImagePreviews);
        
        // Test if images are accessible
        setTimeout(() => {
          testImageLoad(newImagePreviews.breakFast, 'breakFast');
          testImageLoad(newImagePreviews.lunch, 'lunch');
          testImageLoad(newImagePreviews.dinner, 'dinner');
        }, 100);


        // Update image previews
          setImagePreviews({
            breakFast: healthData.breakfast_pic
              ? `http://localhost:5000${healthData.breakfast_pic}`
              : defaultImages.breakFast,
            lunch: healthData.lunch_pic
              ? `http://localhost:5000${healthData.lunch_pic}`
              : defaultImages.lunch,
            dinner: healthData.dinner_pic
              ? `http://localhost:5000${healthData.dinner_pic}`
              : defaultImages.dinner,
          });

          
      }
    } catch (error) {
      console.error("Error fetching health data:", error);
      Swal.fire({
        title: "Error!",
        text: "Failed to fetch health data. Please try again.",
        icon: "error",
        confirmButtonColor: "#d33",
        confirmButtonText: "OK"
      });
    }
  };

  // Helper function to format image URLs correctly
  const formatImageUrl = (imagePath, type) => {
    if (!imagePath) {
      console.log(`No image path for ${type}, using default`);
      return defaultImages[type];
    }

    // If it's already a full URL, return as is
    if (imagePath.startsWith('http://') || imagePath.startsWith('https://')) {
      console.log(`${type} image is already a full URL: ${imagePath}`);
      return imagePath;
    }

    // If it starts with /, add domain
    if (imagePath.startsWith('/')) {
      const fullUrl = `https://thinkfitsolutions.in${imagePath}`;
      console.log(`${type} image formatted with domain: ${fullUrl}`);
      return fullUrl;
    }

    // Use default if no valid path
    console.log(`${type} image path doesn't look valid: ${imagePath}, using default`);
    return defaultImages[type];
  };

  // Function to test if image can be loaded
  const testImageLoad = (url, type) => {
    if (!url || url === defaultImages[type]) {
      console.log(`${type}: Using default image or no URL`);
      return;
    }
    
    console.log(`Testing ${type} image: ${url}`);
    
    const testImg = new Image();
    testImg.onload = () => {
      console.log(`✅ ${type} image loaded successfully: ${url}`);
    };
    testImg.onerror = () => {
      console.error(`❌ ${type} image failed to load: ${url}`);
      
      // Check if image exists by making a HEAD request
      fetch(url, { method: 'HEAD' })
        .then(response => {
          if (response.ok) {
            console.log(`✅ ${type} image exists on server (HEAD request succeeded)`);
            console.log(`Content-Type: ${response.headers.get('Content-Type')}`);
            console.log(`Content-Length: ${response.headers.get('Content-Length')}`);
          } else {
            console.error(`❌ ${type} image does not exist on server (HTTP ${response.status})`);
          }
        })
        .catch(error => {
          console.error(`❌ Error checking ${type} image:`, error);
        });
    };
    testImg.src = url;
  };

  fetchHealthData();
}, [user?.Cust_ID, searchParams]);
        
        
        
  return (
    <div className="col-12">
      <div className="card radius-12">
        <div className="card-body p-16">
          <div className="row gy-4">
            {/* Header */}
            <h6 className="text-center">
              Daily Data - Day of {dop} &nbsp; {dopdate}
            </h6>

            {/* Navigation Buttons */}
            <div className="col-12">
              <div className="btn-group mb-4 mt-2" role="group" aria-label="Navigation radio group">
                <input
                  type="radio"
                  className="btn-check"
                  name="btnradio"
                  id="btnradio1"
                  checked={currentPath === "/healthdata"}
                  readOnly
                />
                <label className="btn btn-outline-primary-600 px-20 py-11 radius-8" htmlFor="btnradio1">
                  <Link
                    to={`/healthdata?dop=${encodeURIComponent(formData.dop)}&dopdate=${encodeURIComponent(formData.dopdate)}`}
                    className="text-decoration-none"
                  >
                    HEALTH DATA
                  </Link>
                </label>

                <input
                  type="radio"
                  className="btn-check"
                  name="btnradio"
                  id="btnradio2"
                  checked={currentPath === "/snacks"}
                  readOnly
                />
                <label className="btn btn-outline-primary-600 px-20 py-11" htmlFor="btnradio2">
                  <Link
                    to={`/snacks?dop=${encodeURIComponent(formData.dop)}&dopdate=${encodeURIComponent(formData.dopdate)}`}
                    className="text-decoration-none"
                  >
                    SNACKS
                  </Link>
                </label>

                <input
                  type="radio"
                  className="btn-check"
                  name="btnradio"
                  id="btnradio3"
                  checked={currentPath === "/dietpics"}
                  readOnly
                />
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

            {/* Form Section */}
            <div className="container">
              <div className="col-12">
                <div className="row g-0">
                  {/* Breakfast Form */}
                  <div className="col-md-4" style={{ padding: "5px" }}>
                    <form
                      id="fileData1"
                      onSubmit={(e) => handleSubmit(e, "breakFast")}
                      encType="multipart/form-data"
                    >
                      <img
                        id="myimage1"
                        src={imagePreviews.breakFast}
                        alt="Breakfast"
                        className="card-img"
                        style={{ width: "100%", height: "auto" }}
                      />
                      <label htmlFor="formFileLg1" className="form-label">
                        Break Fast Pic
                      </label>
                      <input
                        type="hidden"
                        id="custId"
                        name="custId"
                        value={formData.custid}
                      />
                      <input
                        type="hidden"
                        id="imgType"
                        name="imgType"
                        value="breakFast"
                      />
                      <input
                        type="hidden"
                        id="dop"
                        name="dop"
                        value={formData.dop}
                      />
                      <input
                        type="hidden"
                        id="dopdate"
                        name="dopdate"
                        value={formData.dopdate}
                      />
                      <input
                        type="hidden"
                        id="dboperation"
                        name="dboperation"
                        value={formData.dboperation}
                      />
                      <input
                        className="form-control form-control-lg"
                        id="formFileLg1"
                        name="formFileLg"
                        type="file"
                        accept="image/*"
                        onChange={(e) => onFileSelected(e, "breakFast")}
                      />
                      <br />
                      <div className="col-12 text-center">
                        <button
                          type="submit"
                          id="submit_btn1"
                          className="btn btn-primary px-5"
                        >
                          SAVE
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Lunch Form */}
                  <div className="col-md-4" style={{ padding: "5px" }}>
                    <form
                      id="fileData2"
                      onSubmit={(e) => handleSubmit(e, "lunch")}
                      encType="multipart/form-data"
                    >
                      <img
                        id="myimage2"
                        src={imagePreviews.lunch}
                        alt="Lunch"
                        className="card-img"
                        style={{ width: "100%", height: "auto" }}
                      />
                      <label htmlFor="formFileLg2" className="form-label">
                        Lunch Pic
                      </label>
                      <input
                        type="hidden"
                        id="custId"
                        name="custId"
                        value={formData.custid}
                      />
                      <input
                        type="hidden"
                        id="imgType"
                        name="imgType"
                        value="lunch"
                      />
                      <input
                        type="hidden"
                        id="dop"
                        name="dop"
                        value={formData.dop}
                      />
                      <input
                        type="hidden"
                        id="dopdate"
                        name="dopdate"
                        value={formData.dopdate}
                      />
                      <input
                        type="hidden"
                        id="dboperation"
                        name="dboperation"
                        value={formData.dboperation}
                      />
                      <input
                        className="form-control form-control-lg"
                        id="formFileLg2"
                        name="formFileLg"
                        type="file"
                        accept="image/*"
                        onChange={(e) => onFileSelected(e, "lunch")}
                      />
                      <br />
                      <div className="col-12 text-center">
                        <button
                          type="submit"
                          id="submit_btn2"
                          className="btn btn-primary px-5"
                        >
                          SAVE
                        </button>
                      </div>
                    </form>
                  </div>

                  {/* Dinner Form */}
                  <div className="col-md-4" style={{ padding: "5px" }}>
                    <form
                      id="fileData3"
                      onSubmit={(e) => handleSubmit(e, "dinner")}
                      encType="multipart/form-data"
                    >
                      <img
                        id="myimage3"
                        src={imagePreviews.dinner}
                        alt="Dinner"
                        className="card-img"
                        style={{ width: "100%", height: "auto" }}
                      />
                      <label htmlFor="formFileLg3" className="form-label">
                        Dinner Pic
                      </label>
                      <input
                        type="hidden"
                        id="custId"
                        name="custId"
                        value={formData.custid}
                      />
                      <input
                        type="hidden"
                        id="imgType"
                        name="imgType"
                        value="dinner"
                      />
                      <input
                        type="hidden"
                        id="dop"
                        name="dop"
                        value={formData.dop}
                      />
                      <input
                        type="hidden"
                        id="dopdate"
                        name="dopdate"
                        value={formData.dopdate}
                      />
                      <input
                        type="hidden"
                        id="dboperation"
                        name="dboperation"
                        value={formData.dboperation}
                      />
                      <input
                        className="form-control form-control-lg"
                        id="formFileLg3"
                        name="formFileLg"
                        type="file"
                        accept="image/*"
                        onChange={(e) => onFileSelected(e, "dinner")}
                      />
                      <br />
                      <div className="col-12 text-center">
                        <button
                          type="submit"
                          id="submit_btn3"
                          className="btn btn-primary px-5"
                        >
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
      </div>
    </div>
  );
};

export default UnitCountSeven;