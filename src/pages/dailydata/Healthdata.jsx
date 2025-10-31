import React from "react";
import MasterLayout from "../../masterLayout/MasterLayout";
import Breadcrumb from "../../components/Breadcrumb";
import HealthComponent from "../../components/dailydataComponents/HealthdataComponent";


const CardPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>

        {/* Breadcrumb */}
        <Breadcrumb title="Components / Card" />

        {/* CardLayer */}
        <HealthComponent />


      </MasterLayout>
    </>
  );
};

export default CardPage;