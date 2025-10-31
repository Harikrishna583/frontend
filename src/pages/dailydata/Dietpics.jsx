import React from "react";
import MasterLayout from "../../masterLayout/MasterLayout";
import Breadcrumb from "../../components/Breadcrumb";
import DietpicsComponents from "../../components/dailydataComponents/DietpicsComponents";


const CardPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>

        {/* Breadcrumb */}
        <Breadcrumb title="Components / Card" />

        {/* CardLayer */}
        <DietpicsComponents />


      </MasterLayout>
    </>
  );
};

export default CardPage;