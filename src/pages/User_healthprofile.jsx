import React from "react";
import MasterLayout from "../masterLayout/MasterLayout";
import Breadcrumb from "../components/Breadcrumb";
import TableDataLayer from "../components/TableDataLayer";
import DashBoardLayerTen from "../components/DashBoardLayerTen";

const TableDataPage = () => {
  return (
    <>

      {/* MasterLayout */}
      <MasterLayout>

        {/* Breadcrumb */}
        <Breadcrumb title="Basic Table" />

        <div className="card basic-data-table">
            <div className="card-header">
                <h5 className="card-title mb-0">user Name</h5>
            </div>
        <DashBoardLayerTen />

        </div>

      </MasterLayout>

    </>
  );
};

export default TableDataPage; 