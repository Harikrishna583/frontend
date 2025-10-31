import React from "react";
import CoachLayout from "../../masterLayout/CoachLayout";
import Breadcrumb from "../../components/Breadcrumb";
import CoachTotalUsers from "../../components/coachComponents/CoachTotalUsers";

const TableDataPage = () => {
  return (
    <>

      {/* MasterLayout */}
      <CoachLayout>

        {/* Breadcrumb */}
        <Breadcrumb title="Basic Table" />

        {/* TableDataLayer */}
        <CoachTotalUsers/>

      </CoachLayout>

    </>
  );
};

export default TableDataPage; 
