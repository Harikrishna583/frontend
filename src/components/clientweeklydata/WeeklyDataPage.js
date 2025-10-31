// WeeklyDataPage.js
import React from 'react';
import { Routes, Route, Link, useSearchParams } from 'react-router-dom';
import BodyMeasurementPage from './BodyMeasurementPage';
import BodyPicturesPage from './BodyPicturesPage';
import BodyCompositionPage from './BodyCompositionPage';

const WeeklyDataPage = () => {
  const [searchParams] = useSearchParams();
  const day = searchParams.get("dop") || "1";
  const date = searchParams.get("dopdate") || new Date().toISOString().split('T')[0];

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
          <Link 
            to="measurement" 
            className="nav-tab"
          >
            Body Measurement
          </Link>
          <Link 
            to="pictures" 
            className="nav-tab"
          >
            Body Pictures
          </Link>
          <Link 
            to="composition" 
            className="nav-tab"
          >
            Body Composition
          </Link>
        </div>

        {/* Routes for each section */}
        <Routes>
          <Route path="measurement" element={<BodyMeasurementPage />} />
          <Route path="pictures" element={<BodyPicturesPage />} />
          <Route path="composition" element={<BodyCompositionPage />} />
          <Route path="*" element={<BodyMeasurementPage />} /> {/* Default to measurement */}
        </Routes>
      </div>
    </div>
  );
};

export default WeeklyDataPage;