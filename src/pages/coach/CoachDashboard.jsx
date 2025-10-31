import React from "react";
import CoachLayout from "../../masterLayout/CoachLayout";
import Breadcrumb from "../../components/Breadcrumb";
import CoachDashBoard from "../../components/coachComponents/CoachDashBoard";

const HomePageEight = () => {
  return (
    <>
      {/* MasterLayout */}
      <CoachLayout>
        {/* Breadcrumb */}
        <Breadcrumb title='' />

        {/* DashBoardLayerEight */}
        <CoachDashBoard />
      </CoachLayout>
    </>
  );
};

export default HomePageEight;
