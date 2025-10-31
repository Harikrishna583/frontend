import React from "react";
import MasterLayout from "../../masterLayout/MasterLayout";
import Breadcrumb from "../../components/Breadcrumb";
import SnacksComponents from "../../components/dailydataComponents/SnacksComponents";


const CardPage = () => {
  return (
    <>
      {/* MasterLayout */}
      <MasterLayout>

        {/* Breadcrumb */}
        <Breadcrumb title="Components / Card" />

        {/* CardLayer */}
        <SnacksComponents />


      </MasterLayout>
    </>
  );
};

export default CardPage;