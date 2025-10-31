import React from "react";
import MasterLayout from "../../masterLayout/MasterLayout";
import Breadcrumb from "../../components/Breadcrumb";
import ClientweeklydataFormComponents from "../../components/clientweeklydata/ClientweeklydataFormComponents";


const CardPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>

        {/* Breadcrumb */}
        <Breadcrumb title="Components / Card" />

        {/* CardLayer */}
        <ClientweeklydataFormComponents />


      </MasterLayout>
    </>
  );
};

export default CardPage;