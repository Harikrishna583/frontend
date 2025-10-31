import React from "react";
import AdminDashboardCard from "../child/adminChild/AdminDashboardCard";

const AdminDashboard = ()=>{
    return(
        <>
         <div className='row gy-4'>
            <div className='col-xxxl-10'>
                <div className='row gy-4'>
                    {/* <h1>This is an Admin Dashboard page....</h1> */}
                    <AdminDashboardCard />
                    
                    {/* <EarningStatistic /> */}

            
                </div>
            </div>
        </div>
        
        </>
    )
}
export default AdminDashboard;