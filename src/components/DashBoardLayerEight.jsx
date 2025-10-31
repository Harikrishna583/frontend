import React from "react";
import UnitCountSix from "./child/UnitCountSix";
import EarningStatistic from "./child/EarningStatistic";


const DashBoardLayerEight = () => {
  return (
    <>
      <div className='row gy-4'>
        <div className='col-xxxl-10'>
          <div className='row gy-4'>
            
            <UnitCountSix />
            
            <EarningStatistic />

           
          </div>
        </div>
      
      </div>
    </>
  );
};

export default DashBoardLayerEight;
