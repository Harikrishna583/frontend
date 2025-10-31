import React from "react";
import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import WeeklyCardLayer from "../components/WeeklyCardLayer";


const CardPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>

        {/* Breadcrumb */}
        <Breadcrumb title="Components / Card" />

        {/* CardLayer */}
        <WeeklyCardLayer />


      </MasterLayout>
    </>
  );
};

export default CardPage;
