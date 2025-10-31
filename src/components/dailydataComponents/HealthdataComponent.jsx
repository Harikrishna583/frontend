import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { Link } from "react-router-dom";
import "./HealthdataComponent.css";
import Swal from "sweetalert2";



//   const user = JSON.parse(localStorage.getItem("user"));
// const initialFormData = {
//   weight: "",
//   steps: "",
//   waterintake: "",
//   custid: user?user.Cust_ID || null,
//   dop: user.dop,
//   dopdate: user.dopdate,
//   dboperation: "UPDATE",
// };

const storedUser = localStorage.getItem("user");
let user = null;

try {
  user = storedUser ? JSON.parse(storedUser) : null;
} catch (error) {
  console.error("Invalid JSON in localStorage:", error);
}

const initialFormData = {
  weight: "",
  steps: "",
  waterintake: "",
  custid: user?.Cust_ID ?? null,
  dop: user?.dop ?? "",
  dopdate: user?.dopdate ?? "",
  dboperation: "UPDATE",
};

console.log(initialFormData);


console.log("initialFormData",initialFormData);

const UnitCountSeven = () => {
   const REACT_APP_API_URL = process.env.REACT_APP_API_URL;



  const [formData, setFormData] = useState(initialFormData);
  const [supplements, setSupplements] = useState([]);
  const [checkboxes, setCheckboxes] = useState({});
  const [selectAll, setSelectAll] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [HealthFormDataFetched, setHealthFormDataFetched] = useState({});

  const [searchParams] = useSearchParams();
  const dop = searchParams.get("dop") || formData.dop;
  const dopdate = searchParams.get("dopdate") || formData.dopdate;


  const supplementMapping = [
  { valuePrefix: "p", name: "Protein" },
  { valuePrefix: "mv", name: "Multivitamin" },
  { valuePrefix: "omega3", name: "Omega 3" },
  { valuePrefix: "cal", name: "Calcium" },
  { valuePrefix: "vb", name: "Vitamin B" },
  { valuePrefix: "vc", name: "Vitamin C" },
  { valuePrefix: "fiber", name: "Fiber" },
  { valuePrefix: "triphala", name: "Triphala" },
  { valuePrefix: "o1", name: "Other 1" },
  { valuePrefix: "o2", name: "Other 2" },
  { valuePrefix: "o3", name: "Other 3" },
];

useEffect(() => {
  const Cust_ID = JSON.parse(localStorage.getItem("user")).Cust_ID;

  const xhr = new XMLHttpRequest();
  xhr.open("POST", `${REACT_APP_API_URL}/clientdailyDateInserting`, true);
  xhr.setRequestHeader("Content-Type", "application/json");

  xhr.onreadystatechange = () => {
    if (xhr.readyState === 4) { // Ensure response is fully received
      try {
        const response = JSON.parse(xhr.responseText);
        if (xhr.status === 200 || xhr.status === 201) {
          // alert(response.message);
          console.log("Success:", response);
        } else {
          // alert(response.message || "Something went wrong.");
          console.error("Error:", response);
        }
      } catch (e) {
        console.error("Failed to parse JSON:", xhr.responseText);
        alert("Invalid JSON response from server.");
      }
    }
  };

  const body = JSON.stringify({ Cust_ID, dop, dopdate });
  xhr.send(body);
}, []);


  useEffect(() => {
    setFormData((prev) => ({ ...prev, dop, dopdate }));

  }, [dop, dopdate]);

  useEffect(() => {
    const fetchSupplements = async () => {
      setLoading(true);
      try {
        const response = await fetch(`${REACT_APP_API_URL}/supplementFields`, {
          method: "POST",
        });
        if (!response.ok) throw new Error("Network response was not ok.");
        const data = await response.json();
        setSupplements(data);
      } catch (error) {
        setError("Error fetching supplements: " + error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchSupplements();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  // const handleCheckboxChange = (value) => {
  //   setCheckboxes((prev) => ({ ...prev, [value]: !prev[value] }));
  // };

  const handleSelectAll = () => {
    const newSelectAll = !selectAll;
    setSelectAll(newSelectAll);
    const newCheckboxes = {};
    supplements.forEach((s) => {
      ["m", "a", "e"].forEach((time) => {
        newCheckboxes[`${s.valuePrefix}_${time}`] = newSelectAll;
      });
    });
    setCheckboxes(newCheckboxes);
  };

const handleSubmit = async (e) => {
  e.preventDefault();

  // Collect selected supplements
  const selectedSupplements = Object.keys(checkboxes).filter((key) => checkboxes[key]);

  // Prepare submission data
  const submissionData = {
    ...formData,
    supplements: selectedSupplements,
  };

  try {
    setLoading(true); // Set loading state to true
    setError(null); // Clear any previous errors

    // Send data to the backend
    const response = await fetch(`${REACT_APP_API_URL}/updateHealthData`, {
      method: "POST", // or "PUT" depending on your backend API
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(submissionData),
    });

    if (!response.ok) {
      throw new Error(`Failed to update data: ${response.statusText}`);
    }

    const result = await response.json();
    console.log("Data updated successfully:", result);

    // Optionally reset form or show success message
    // setFormData(initialFormData); // Reset form
    // setCheckboxes({}); // Reset checkboxes
    // setSelectAll(false); // Reset select all
    Swal.fire({
          title: "Success!",
          text: "Health data updated successfully.",
          icon: "success",
          confirmButtonColor: "#3085d6",
          confirmButtonText: "OK"
        });
  } catch (error) {
    Swal.fire({
        title: "Error!",
        text: "Failed to update health data. Please try again.",
        icon: "error",
        confirmButtonColor: "#d33",
        confirmButtonText: "OK"
      });
    console.error("Error updating data:", error);
    setError("Failed to update data: " + error.message);
  } finally {
    setLoading(false); // Reset loading state
  }
};

   

useEffect(() => {
  const fetchHealthData = async () => {
    try {
      const payload = {
        Cust_ID: user.Cust_ID,
        dop: dop, // Use the dop from state/URL params
        dopdate: dopdate // Use the dopdate from state/URL params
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
        setHealthFormDataFetched(healthData);
        
        // Pre-fill form with existing data
        setFormData(prev => ({
          ...prev,
          weight: healthData.weight || "",
          steps: healthData.steps || "",
          waterintake: healthData.waterintake || ""
        }));

        // Pre-populate checkboxes based on health data
        const newCheckboxes = {};
        supplementMapping.forEach(supplement => {
          ["m", "a", "e"].forEach(time => {
            const fieldName = `${supplement.valuePrefix}_${time}`;
            // Check if the field exists and has value 1
            newCheckboxes[fieldName] = healthData[fieldName] === 1;
          });
        });
        
        console.log("Setting checkboxes:", newCheckboxes);
        setCheckboxes(newCheckboxes);

        // Check if all checkboxes should be selected
        const allSelected = supplementMapping.every((supplement) =>
          ["m", "a", "e"].every((time) => 
            newCheckboxes[`${supplement.valuePrefix}_${time}`] === true
          )
        );
        
        setSelectAll(allSelected);
      }
    } catch (error) {
      console.error("Error fetching health data:", error);
    }
  };

  fetchHealthData();
}, [user.Cust_ID, dop, dopdate]); 


    const handleCheckboxChange = (value) => {
  setCheckboxes((prev) => {
    const updated = { ...prev, [value]: !prev[value] };

    // Check if all are selected
    const allSelected = supplements.every((s) =>
      ["m", "a", "e"].every((time) => updated[`${s.valuePrefix}_${time}`])
    );

    setSelectAll(allSelected);

    return updated;
  });
};



  return (
    <div className="col-12">
      <div className="card radius-12">
        <div className="card-body p-16">
          <div className="row gy-4">
            <h4 className="text-center fade-in-slide mb-4 mt-5">
              Daily Data - Day of {dop} &nbsp;&nbsp; {dopdate}
            </h4>

            <div className="container fade-in-slide mb-5 mt-5" style={{ width: "95%" }}>
              <div className="col-12">
                {/* <div className="btn-group mb-4 mt-2" role="group">
                  <input type="radio" className="btn-check" name="btnradio" id="btnradio1" defaultChecked />
                  <label className="btn btn-outline-primary-600 px-20 py-11 radius-8" htmlFor="btnradio1">
                    <Link to="/healthdata">HEALTH DATA</Link>
                    to={`/healthdata?dop=${item.day}&dopdate=${item.date}`}
                  </label>
                  <input type="radio" className="btn-check" name="btnradio" id="btnradio2" />
                  <label className="btn btn-outline-primary-600 px-20 py-11" htmlFor="btnradio2">
                    <Link to="/snacks">SNACKS</Link>
                    to={`/snacks?dop=${item.day}&dopdate=${item.date}`}
                  </label>
                  <input type="radio" className="btn-check" name="btnradio" id="btnradio3" />
                  <label className="btn btn-outline-primary-600 px-20 py-11 radius-8" htmlFor="btnradio3">
                    <Link to="/dietpics">DIET PICS</Link>
                    to={`/dietpics?dop=${item.day}&dopdate=${item.date}`}
                  </label>
                </div> */}

          <div className="btn-group mb-4 mt-2" role="group">
            <input type="radio" className="btn-check" name="btnradio" id="btnradio1" defaultChecked />
            <label className="btn btn-outline-primary-600 px-20 py-11 radius-8" htmlFor="btnradio1">
              <Link
                to={`/healthdata?dop=${encodeURIComponent(dop)}&dopdate=${encodeURIComponent(dopdate)}`}
                className="text-decoration-none"
              >
                HEALTH DATA
              </Link>
            </label>

            <input type="radio" className="btn-check" name="btnradio" id="btnradio2" />
            <label className="btn btn-outline-primary-600 px-20 py-11" htmlFor="btnradio2">
              <Link
                to={`/snacks?dop=${encodeURIComponent(dop)}&dopdate=${encodeURIComponent(dopdate)}`}
                className="text-decoration-none"
              >
                SNACKS
              </Link>
            </label>

            <input type="radio" className="btn-check" name="btnradio" id="btnradio3" />
            <label className="btn btn-outline-primary-600 px-20 py-11 radius-8" htmlFor="btnradio3">
              <Link
                to={`/dietpics?dop=${encodeURIComponent(dop)}&dopdate=${encodeURIComponent(dopdate)}`}
                className="text-decoration-none"
              >
                DIET PICS
              </Link>
            </label>
          </div>
        



                <form className="row g-3 mt-4 mb-4" onSubmit={handleSubmit}>
                  <div className="col-md-4 my-4 mt-5">
                    <label htmlFor="weight" className="form-label">Weight (in KG)</label>
                    <input
                      type="number"
                      className="form-control"
                      id="weight"
                      name="weight"
                      min="10"
                      max="250"
                      step="any"
                      value={formData.weight}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-4 my-4">
                    <label htmlFor="steps" className="form-label">Steps</label>
                    <input
                      type="number"
                      className="form-control"
                      id="steps"
                      name="steps"
                      min="10"
                      max="200000"
                      value={formData.steps}
                      onChange={handleInputChange}
                      required
                    />
                  </div>
                  <div className="col-md-4 my-4">
                    <label htmlFor="waterintake" className="form-label">Water Intake (in Litres)</label>
                    <input
                      type="number"
                      className="form-control"
                      id="waterintake"
                      name="waterintake"
                      min="1"
                      max="20"
                      step="any"
                      value={formData.waterintake}
                      onChange={handleInputChange}
                      required
                    />
                  </div>

                  <div className="col-lg-6 my-4 mt-5">
                    <div className="row align-items-center mb-3 mt-4 fade-in-slide">
                      <div className="col-md-6">
                        <h4 className="mb-0">Supplements</h4>
                      </div>
                      <div className="col-md-6 text-end">
                        <div className="form-check d-flex">
                          <input
                            className="form-check-input mt-2"
                            type="checkbox"
                            id="selectAll"
                            checked={selectAll}
                            onChange={handleSelectAll}
                          />
                          <label className="form-check-label" htmlFor="selectAll">Select All</label>
                        </div>
                      </div>
                    </div>

                    <div className="row align-items-center mb-2 text-center">
                      <div className="col-md-4"></div>
                      <div className="col-md-2"><label className="form-label">Morning</label></div>
                      <div className="col-md-2"><label className="form-label">Afternoon</label></div>
                      <div className="col-md-2"><label className="form-label">Evening</label></div>
                    </div>

                    {loading ? (
                      <div className="spinner"></div>
                    ) : (
                      supplements.map((supplement, index) => (
                        <div
                          key={supplement.valuePrefix}
                          className="row align-items-center supplement-item fade-in"
                          style={{ animationDelay: `${index * 100}ms` }}
                        >
                          <div className="col-md-4 fw-bold">{supplement.name}</div>
                          {["m", "a", "e"].map((time) => (
                            <div key={time} className="col-md-2 text-center">
                              <input
                                className="form-check-input"
                                type="checkbox"
                                id={`${supplement.valuePrefix}_${time}`}
                                name="cbGroup1[]"
                                value={`${supplement.valuePrefix}_${time}`}
                                checked={checkboxes[`${supplement.valuePrefix}_${time}`] || false}
                                onChange={() => handleCheckboxChange(`${supplement.valuePrefix}_${time}`)}
                              />
                            </div>
                          ))}
                        </div>
                      ))
                    )}
                    { error ? <p className="text-danger">{error}</p> : ""} 
                  </div>

                  {/* Hidden inputs */}
                  <input type="hidden" name="custid" value={formData.custid} />
                  <input type="hidden" name="dop" value={formData.dop} />
                  <input type="hidden" name="dopdate" value={formData.dopdate} />
                  <input type="hidden" name="dboperation" value={formData.dboperation} />

                  <div className="col-12 mt-4 mb-4">
                    <button type="submit" className="btn btn-primary px-5">UPDATE</button>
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
