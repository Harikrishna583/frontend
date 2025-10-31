import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './CardHeaderFooter.css'; // Import the CSS

const CardHeaderFooter = () => {
  const REACT_APP_API_URL = process.env.REACT_APP_API_URL;
  const REACT_APP_USER_PROGRAM = process.env.REACT_APP_USER_PROGRAM;



  const [daysData, setDaysData] = useState([]);


  const user = JSON.parse(localStorage.getItem("user"));
  useEffect(() => {
    const fetchProgramDays = async () => {
      try {
        const response = await axios.post(`${REACT_APP_API_URL}/userProgram`, {

          Cust_ID: user?.Cust_ID || 0,
          useremail: user?.email || 0,
        });
console.log("response.data.programDays",response.data.programDays);
        setDaysData(response.data.programDays);
      } catch (error) {
        console.error('Error fetching program days:', error);
      }
    };

    fetchProgramDays();
  }, []);

  

  const today = new Date().toISOString().split('T')[0];

  return (
    <div className="mb-40">
      <div className="row gy-4">
        <div className="col-xxl-12 col-sm-12">
          <div className="custom-card radius-12 h-100">
            <div className="custom-header">
              <h2 className="text-xxl text-center mb-0">Daily Data</h2>
            </div>

            <div className="custom-body">
              <div className="row gy-4 justify-content-start">
                {daysData.map((item, index) => {
                  const isFutureDate = item.date > today;

                  return (
                    <div
                      className="col-xxl-2 col-xl-2 col-md-4 col-sm-6 fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                      key={index}
                    >
                      <div
                        className={`custom-day-card ${isFutureDate ? 'disabled' : 'enabled'}`}
                      >
                        <div className="card-body" style={{ padding: '10px' }}>
                          <p className="mb-0">Day {item.day}</p>
                          <p className="mb-0">{item.date}</p>
                          <Link
                            to={`/healthdata?dop=${item.day}&dopdate=${item.date}`}
                            className={`btn mt-2 ${isFutureDate ? 'btn-disabled' : 'btn-active'}`}
                            style={{ pointerEvents: isFutureDate ? 'none' : 'auto' }}
                          >
                            {isFutureDate ? 'Unavailable' : 'Click to Fill'}
                          </Link>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="custom-footer">
              <Link to="#" className="text-primary-600">
                View All
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CardHeaderFooter;
