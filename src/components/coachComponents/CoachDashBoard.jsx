import React from "react";
import DashboardCard from "../child/coachChild/DashboardCard";
import EarningStatistic from "../child/EarningStatistic";


const CoachDashBoard = () => {
  return (
    <>
      <div className='row gy-4'>
        <div className='col-xxxl-10'>
          <div className='row gy-4'>
            {/* <h1>This is an Coach Dashboard page....</h1> */}
            <DashboardCard />
            
            {/* <EarningStatistic /> */}

           
          </div>
        </div>
      
      </div>
    </>
  );
};

export default CoachDashBoard;
