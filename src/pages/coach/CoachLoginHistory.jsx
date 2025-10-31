import React from "react";
import CoachLayout from "../../masterLayout/CoachLayout";
import Breadcrumb from "../../components/Breadcrumb";
import CoachLoginHistoryTable from "../../components/coachComponents/CoachLoginHistoryTable";

const TableDataPage = () => {
  return (
    <>

      {/* MasterLayout */}
      <CoachLayout>

        {/* Breadcrumb */}
        <Breadcrumb title="Basic Table" />

        {/* TableDataLayer */}
        <CoachLoginHistoryTable/>

      </CoachLayout>

    </>
  );
};

export default TableDataPage; 
