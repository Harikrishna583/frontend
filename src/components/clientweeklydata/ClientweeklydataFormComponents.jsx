import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import Swal from "sweetalert2";
import BodyMeasurementPage from "./BodyMeasurementPage";
import BodyCompositionPage from "./BodyCompositionPage";
import BodyPicturesPage from "./BodyPicturesPage";
import './WeeklyDataForm.css';

const WeeklyDataForm = () => {
  const [searchParams] = useSearchParams();
  const day = searchParams.get("dop") || "1";
  const date = searchParams.get("dopdate") || new Date().toISOString().split('T')[0];
  const [activeSection, setActiveSection] = useState('measurement');
  const customer = JSON.parse(localStorage.getItem("user"));
  const customerId = customer ? customer.Cust_ID : null;

  useEffect(() => {
    if (!customerId) return;

    const xhr = new XMLHttpRequest();
    xhr.open("POST", "http://localhost:5000/ClientWeeklydataDateInserting", true);
    xhr.setRequestHeader("Content-Type", "application/json");

    xhr.onreadystatechange = () => {
      if (xhr.readyState === 4) {
        try {
          const response = JSON.parse(xhr.responseText);
          if (xhr.status === 200 || xhr.status === 201) {
            console.log("Success:", response);
          } else {
            console.error("Error:", response);
          }
        } catch (e) {
          console.error("Failed to parse JSON:", xhr.responseText);
        }
      }
    };

    const body = JSON.stringify({ Cust_ID: customerId, dop: day, dopdate: date });
    xhr.send(body);
  }, [customerId, day, date]);

  const onFileSelected = (event, id) => {
    const input = event.target;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = function (e) {
        const imgElement = document.getElementById(`myimage${id}`);
        if (imgElement) {
          imgElement.src = e.target.result;
          imgElement.classList.add('fade-in');
          setTimeout(() => imgElement.classList.remove('fade-in'), 500);
        }
      };
      reader.readAsDataURL(input.files[0]);
    }
  };

  return (
    <div className="card weekly-data-card">
      <div className="card-body">
        <div className="col-12 text-center">
          <center>
            <h6 className="section-title animate-charcter" style={{margin:"auto"}}>
              Weekly Data - Day of {day} &nbsp;&nbsp;&nbsp; {date}
            </h6>
          </center>
        </div>

        {/* Navigation Tabs */}
        <div className="nav-tabs-wrapper mt-3">
          <button 
            className={`nav-tab ${activeSection === 'measurement' ? 'active' : ''}`}
            onClick={() => setActiveSection('measurement')}
          >
            Body Measurement
          </button>
          <button 
            className={`nav-tab ${activeSection === 'pictures' ? 'active' : ''}`}
            onClick={() => setActiveSection('pictures')}
          >
            Body Pictures
          </button>
          <button 
            className={`nav-tab ${activeSection === 'composition' ? 'active' : ''}`}
            onClick={() => setActiveSection('composition')}
          >
            Body Composition
          </button>
        </div>

        {/* Conditionally render sections based on activeSection */}
        {activeSection === 'measurement' && (
          <BodyMeasurementPage 
            customerId={customerId}
            day={day}
            date={date}
          />
        )}
        
        {activeSection === 'pictures' && (
          <BodyPicturesPage 
            customerId={customerId}
            day={day}
            date={date}
            onFileSelected={onFileSelected}
          />
        )}
        
        {activeSection === 'composition' && (
          <BodyCompositionPage 
            customerId={customerId}
            day={day}
            date={date}
          />
        )}
      </div>
    </div>
  );
};

export default WeeklyDataForm;