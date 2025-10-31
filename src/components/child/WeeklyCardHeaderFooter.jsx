import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import './CardHeaderFooter.css'; // Import the CSS

const CardHeaderFooter = () => {
  const [daysData, setDaysData] = useState([]);
  const [weeklyData, setWeeklyData] = useState([]);

  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    const fetchProgramDays = async () => {
      try {
        const response = await axios.post('http://localhost:5000/userProgram', {
          Cust_ID: user?.Cust_ID || 0,
          useremail: user?.email || 0,
        });
        const programDays = response.data.programDays;
        setDaysData(programDays);

        // Group days into weeks (7 days per week)
        const weeks = [];
        for (let i = 0; i < programDays.length; i += 7) {
          const weekSlice = programDays.slice(i, i + 7);
          if (weekSlice.length > 0) {
            const weekNumber = Math.floor(i / 7) + 1;
            const startDate = weekSlice[0].date;
            const endDate = weekSlice[weekSlice.length - 1].date;
            weeks.push({
              weekNumber,
              startDate,
              endDate,
              days: weekSlice,
            });
          }
        }
        setWeeklyData(weeks);
        console.log("WeeklyData", weeks);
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
              <h2 className="text-xxl text-center mb-0">Weekly Data</h2>
            </div>

            <div className="custom-body">
              <div className="row gy-4 justify-content-start">
                {weeklyData.map((week, index) => {
                  // Check if the week is in the future (based on endDate)
                  const isFutureWeek = week.endDate > today;

                  return (
                    <div
                      className="col-xxl-2 col-xl-2 col-md-4 col-sm-6 fade-in-up"
                      style={{ animationDelay: `${index * 0.1}s` }}
                      key={index}
                    >
                      <div
                        className={`custom-day-card ${isFutureWeek ? 'disabled' : 'enabled'}`}
                      >
                        <div className="card-body" style={{ padding: '10px' }}>
                          <p className="mb-0">Week {week.weekNumber}</p>
                          <p className="mb-0">
                            {week.startDate} to {week.endDate}
                          </p>
                          <Link
                            to={`/WeeklyForms?week=${week.weekNumber}&startDate=${week.startDate}&endDate=${week.endDate}`}
                            className={`btn mt-2 ${isFutureWeek ? 'btn-disabled' : 'btn-active'}`}
                            style={{ pointerEvents: isFutureWeek ? 'none' : 'auto' }}
                          >
                            {isFutureWeek ? 'Unavailable' : 'Click to Fill'}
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