import React, { useState, useEffect } from "react";
import axios from 'axios';

const DashboardCard = () => {
    // const [programStartDate, setProgramStartDate] = useState('');
    // const [totalSteps, setTotalSteps] = useState(0);
    // const [todaySteps, setTodaySteps] = useState(0);
    // const [totalWaterIntake, setTotalWaterIntake] = useState(0);
    // const [todayWaterIntake, setTodayWaterIntake] = useState(0);
    // const [totalProgramDays, setTotalProgramDays] = useState(0);
    // const [totalActDays, setTotalActDays] = useState(0);
    // const [loading, setLoading] = useState(true);
    // const [error, setError] = useState(null);

    // const user = JSON.parse(localStorage.getItem("user"));

    // useEffect(() => {
    //     const fetchProgramDays = async () => {
    //         try {
    //             const response = await axios.post('http://localhost:5000/userProgram', {
    //                 Cust_ID: user?.Cust_ID || 0,
    //                 useremail: user?.email || '',
    //             });
                
    //             console.log("response.data.programDays", response.data.programDays);
                
    //             if (response.data.programDays && response.data.programDays.length > 0) {
    //                 setProgramStartDate(response.data.programDays[0].date);
    //                 setTotalProgramDays(response.data.programDays.length);
    //             } else {
    //                 setProgramStartDate('N/A');
    //                 setTotalProgramDays(0);
    //             }
    //         } catch (error) {
    //             console.error('Error fetching program days:', error);
    //             setError('Failed to fetch program data');
    //             // Set default values on error
    //             setProgramStartDate('N/A');
    //             setTotalProgramDays(0);
    //         } finally {
    //             setLoading(false);
    //         }
    //     };

    //     if (user?.Cust_ID && user?.email) {
    //         fetchProgramDays();
    //     } else {
    //         setLoading(false);
    //         setProgramStartDate('N/A');
    //         setTotalProgramDays(0);
    //     }
    // }, [user]);

    // useEffect(() => {
    //     const fetchDashboardData = async () => {
    //         if (!user?.Cust_ID) {
    //             // Set default values if no user ID
    //             setTotalActDays(0);
    //             setTotalSteps(0);
    //             setTotalWaterIntake(0);
    //             setTodaySteps(0);
    //             setTodayWaterIntake(0);
    //             return;
    //         }

    //         try {
    //             const response = await fetch('http://localhost:5000/DashboardCard', {
    //                 method: 'POST',
    //                 headers: {
    //                     'Content-Type': 'application/json',
    //                 },
    //                 body: JSON.stringify({ Cust_ID: user.Cust_ID }),
    //             });

    //             if (!response.ok) {
    //                 throw new Error(`HTTP error! status: ${response.status}`);
    //             }

    //             const data = await response.json();
    //             console.log("Dashboard data response:", data);
                
    //             // Set the data correctly from the response structure, defaulting to 0 if undefined
    //             setTotalActDays(data.totals?.activeDays || 0);
    //             setTotalSteps(data.totals?.totalSteps || 0);
    //             setTotalWaterIntake(data.totals?.totalWaterIntake || 0);
    //             setTodaySteps(data.today?.steps || 0);
    //             setTodayWaterIntake(data.today?.waterIntake || 0);

    //         } catch (error) {
    //             console.error("Error fetching dashboard data:", error);
    //             setError('Failed to fetch dashboard data');
    //             // Set default values on error
    //             setTotalActDays(0);
    //             setTotalSteps(0);
    //             setTotalWaterIntake(0);
    //             setTodaySteps(0);
    //             setTodayWaterIntake(0);
    //         }
    //     };

    //     fetchDashboardData();
    // }, [user?.Cust_ID]);

    // if (loading) {
    //     return (
    //         <div className="col-12">
    //             <div className="card p-3 text-center">
    //                 <div className="card-body">
    //                     <p>Loading health data...</p>
    //                 </div>
    //             </div>
    //         </div>
    //     );
    // }

    return (
        <>
            {/* <div className='col-xxl-3 col-xl-3 col-sm-6'>
                <div className='card p-3 shadow-2 radius-8 h-100 bg-gradient-end-6'>
                    <div className='card-body p-0'>
                        <div className='d-flex flex-wrap align-items-center justify-content-between gap-1 mb-8'>
                            <div className='d-flex align-items-center gap-2'>
                                <span className='mb-0 w-48-px h-48-px bg-cyan-100 text-cyan-600 flex-shrink-0 text-white d-flex justify-content-center align-items-center rounded-circle h6 mb-0'>
                                    <i className='ri-calendar-fill' />
                                </span>
                                <div>
                                    <h6 className='fw-semibold mb-2'>programStartDate</h6>
                                    <span className='fw-medium text-secondary-light text-sm'>
                                        Program Start
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className='text-sm mb-0'>
                            <span className='text-cyan-600'>totalActDays</span> Days Active out of <span className='text-cyan-600'>totalProgramDays</span>
                        </p>
                    </div>
                </div>
            </div> */}
            
            <div className='col-xxl-3 col-xl-3 col-sm-6'>
                <div className='card p-3 shadow-2 radius-8 h-100 bg-gradient-end-4'>
                    <div className='card-body p-0'>
                        <div className='d-flex flex-wrap align-items-center justify-content-between gap-1 mb-8'>
                            <div className='d-flex align-items-center gap-2'>
                                <span className='mb-0 w-48-px h-48-px bg-lilac-100 text-lilac-600 flex-shrink-0 text-white d-flex justify-content-center align-items-center rounded-circle h6 mb-0'>
                                    <i className='ri-walk-fill' />
                                </span>
                                <div>
                                    <h6 className='fw-semibold mb-2'>100</h6>
                                    <span className='fw-medium text-secondary-light text-sm'>
                                        Today's Assing users
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className='text-sm mb-0'>
                            <span className='text-lilac-600'>9000</span>   Total Assing users
                        </p>
                    </div>
                </div>
            </div>
            <div className='col-xxl-3 col-xl-3 col-sm-6'>
                <div className='card p-3 shadow-2 radius-8 h-100 bg-gradient-end-4'>
                    <div className='card-body p-0'>
                        <div className='d-flex flex-wrap align-items-center justify-content-between gap-1 mb-8'>
                            <div className='d-flex align-items-center gap-2'>
                                <span className='mb-0 w-48-px h-48-px bg-lilac-100 text-lilac-600 flex-shrink-0 text-white d-flex justify-content-center align-items-center rounded-circle h6 mb-0'>
                                    <i className='ri-walk-fill' />
                                </span>
                                <div>
                                    <h6 className='fw-semibold mb-2'>200</h6>
                                    <span className='fw-medium text-secondary-light text-sm'>
                                        Today's Alive users
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className='text-sm mb-0'>
                            <span className='text-lilac-600'>8000</span> Total Alive users
                        </p>
                    </div>
                </div>
            </div>
            <div className='col-xxl-3 col-xl-3 col-sm-6'>
                <div className='card p-3 shadow-2 radius-8 h-100 bg-gradient-end-4'>
                    <div className='card-body p-0'>
                        <div className='d-flex flex-wrap align-items-center justify-content-between gap-1 mb-8'>
                            <div className='d-flex align-items-center gap-2'>
                                <span className='mb-0 w-48-px h-48-px bg-lilac-100 text-lilac-600 flex-shrink-0 text-white d-flex justify-content-center align-items-center rounded-circle h6 mb-0'>
                                    <i className='ri-walk-fill' />
                                </span>
                                <div>
                                    <h6 className='fw-semibold mb-2'>300</h6>
                                    <span className='fw-medium text-secondary-light text-sm'>
                                        Today's Block users
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className='text-sm mb-0'>
                            <span className='text-lilac-600'>700</span> Total Block users
                        </p>
                    </div>
                </div>
            </div>
            <div className='col-xxl-3 col-xl-3 col-sm-6'>
                <div className='card p-3 shadow-2 radius-8 h-100 bg-gradient-end-4'>
                    <div className='card-body p-0'>
                        <div className='d-flex flex-wrap align-items-center justify-content-between gap-1 mb-8'>
                            <div className='d-flex align-items-center gap-2'>
                                <span className='mb-0 w-48-px h-48-px bg-lilac-100 text-lilac-600 flex-shrink-0 text-white d-flex justify-content-center align-items-center rounded-circle h6 mb-0'>
                                    <i className='ri-walk-fill' />
                                </span>
                                <div>
                                    <h6 className='fw-semibold mb-2'>800</h6>
                                    <span className='fw-medium text-secondary-light text-sm'>
                                        Today's Total Assignment
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className='text-sm mb-0'>
                            <span className='text-lilac-600'>6000</span> Total Assignments
                        </p>
                    </div>
                </div>
            </div>
            
            <div className='col-xxl-3 col-xl-3 col-sm-6'>
                <div className='card p-3 shadow-2 radius-8 h-100 bg-gradient-end-1'>
                    <div className='card-body p-0'>
                        <div className='d-flex flex-wrap align-items-center justify-content-between gap-1 mb-8'>
                            <div className='d-flex align-items-center gap-2'>
                                <span className='mb-0 w-48-px h-48-px bg-primary-100 text-primary-600 flex-shrink-0 text-white d-flex justify-content-center align-items-center rounded-circle h6 mb-0'>
                                    <i className='ri-drop-fill' />
                                </span>
                                <div>
                                    <h6 className='fw-semibold mb-2'>200</h6>
                                    <span className='fw-medium text-secondary-light text-sm'>
                                        Today's Read Assignment
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className='text-sm mb-0'>
                            <span className='text-primary-600'>9000</span> Total Read Assignment
                        </p>
                    </div>
                </div>
            </div>
            
            <div className='col-xxl-3 col-xl-3 col-sm-6'>
                <div className='card p-3 shadow-2 radius-8 h-100 bg-gradient-end-2'>
                    <div className='card-body p-0'>
                        <div className='d-flex flex-wrap align-items-center justify-content-between gap-1 mb-8'>
                            <div className='d-flex align-items-center gap-2'>
                                <span className='mb-0 w-48-px h-48-px bg-success-100 text-success-600 flex-shrink-0 text-white d-flex justify-content-center align-items-center rounded-circle h6 mb-0'>
                                    <i className='ri-trophy-fill' />
                                </span>
                                <div>
                                    <h6 className='fw-semibold mb-2'>900</h6>
                                    <span className='fw-medium text-secondary-light text-sm'>
                                        UnRead Assignment
                                    </span>
                                </div>
                            </div>
                        </div>
                        <p className='text-sm mb-0'>
                            <span className='text-success-600'>880</span> UnRead Assignment
                        </p>
                    </div>
                </div>
            </div>
        </>
    );
};

export default DashboardCard;