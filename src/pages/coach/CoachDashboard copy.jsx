import React from "react";
import CoachLayout from "../../masterLayout/CoachLayout";
import Breadcrumb from "../../components/Breadcrumb";


const CoachDashboard = () => {
  return (
    <>
      {/* MasterLayout */}
      <CoachLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='' />

        {/* DashBoard */}
        Dash
      </CoachLayout>
    </>
  );
};

export default CoachDashboard;
