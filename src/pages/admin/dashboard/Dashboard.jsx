import React from "react";
import AdminLayout from "../../../masterLayout/AdminLayout";
import Breadcrumb from "../../../components/Breadcrumb";
import AdminDashboardLayer from "../../../components/adminComponents/AdminDashboardLayer";

function AdminDashboard(){
    return(
        <>
        <AdminLayout>
            <Breadcrumb title='' /> 
            <AdminDashboardLayer/>
        </AdminLayout>        
        </>
    )
}
export default AdminDashboard;