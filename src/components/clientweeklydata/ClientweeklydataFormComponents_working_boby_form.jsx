import React, { useState } from 'react';
import body_measuring from "../../assets/images/body_measuring.jpg";
import './WeeklyDataForm.css';
import { useSearchParams } from 'react-router-dom';
import Swal from 'sweetalert2';

const WeeklyDataForm = () => {
    const [searchParams] = useSearchParams();
    const day = searchParams.get("dop") || "1";
    const date = searchParams.get("dopdate") || new Date().toISOString().split('T')[0];
    const customer = JSON.parse(localStorage.getItem("user"));
    const customerId = customer ? customer.Cust_ID : null;

    const [measurements, setMeasurements] = useState({
        neck: '',
        chest: '',
        leftarm: '',
        rightarm: '',
        waist: '',
        hips: '',
        leftthigh: '',
        rightthigh: '',
        leftcalf: '',
        rightcalf: ''
    });

    const handleMeasurementChange = (e) => {
        const { name, value } = e.target;
        setMeasurements(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        
        if (!customerId) {
            Swal.fire('Error', 'Customer ID not found. Please login again.', 'error');
            return;
        }

        try {
            const response = await fetch('http://localhost:5000/Client_weekly_body_mesurements_update', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    custid: customerId,
                    dop: day,
                    dopdate: date,
                    dboperation: 'INSERT',
                    ...measurements
                })
            });

            const data = await response.json();

            if (response.ok) {
                Swal.fire('Success', data.message, 'success');
            } else {
                Swal.fire('Error', data.message || 'Failed to save measurements', 'error');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            Swal.fire('Error', 'Failed to connect to server', 'error');
        }
    };

    return (
        <div className="card weekly-data-card">
            <div className="card-body">
                <div className="col-12 text-center">
                    <center>
                        <h6 className="section-title animate-charcter" style={{margin:"auto"}}>
                            Weekly Data - Day of {day} &nbsp;&nbsp;&nbsp; {date}
                        </h6>
                    </center>
                </div>

                {/* Body Measurement Section */}
                <div className="section-container active">
                    <div className="row row-cols-1 row-cols-md-1 row-cols-lg-1 row-cols-xl-1">
                        <div className="col">
                            <div className="card slide-in">
                                <div className="row g-0">
                                    <div className="col-md-4">
                                        <img
                                            src={body_measuring}
                                            alt="body measurement"
                                            className="card-img scale-on-hover"
                                        />
                                    </div>
                                    <div className="col-md-8">
                                        <div className="card-body">
                                            <div className="row">
                                                <div className="col-xl-12 mx-auto">
                                                    <div className="card-body">
                                                        <form
                                                            className="row g-3"
                                                            onSubmit={handleSubmit}
                                                        >
                                                            {[
                                                                { id: 'neck', label: 'Neck (cm)' },
                                                                { id: 'chest', label: 'Chest (cm)' },
                                                                { id: 'leftarm', label: 'Left Arm (cm)' },
                                                                { id: 'rightarm', label: 'Right Arm (cm)' },
                                                                { id: 'waist', label: 'Waist (cm)' },
                                                                { id: 'hips', label: 'Hips (cm)' },
                                                                { id: 'leftthigh', label: 'Left Thigh (cm)' },
                                                                { id: 'rightthigh', label: 'Right Thigh (cm)' },
                                                                { id: 'leftcalf', label: 'Left Calf (cm)' },
                                                                { id: 'rightcalf', label: 'Right Calf (cm)' },
                                                            ].map((field) => (
                                                                <div className="col-md-3" key={field.id}>
                                                                    <label htmlFor={field.id} className="form-label floating-label">
                                                                        {field.label}
                                                                    </label>
                                                                    <input
                                                                        type="number"
                                                                        className="form-control input-glow"
                                                                        id={field.id}
                                                                        name={field.id}
                                                                        value={measurements[field.id]}
                                                                        onChange={handleMeasurementChange}
                                                                        step="0.1"
                                                                        placeholder="in cm"
                                                                        required
                                                                    />
                                                                </div>
                                                            ))}

                                                            <div className="col-md-12">
                                                                <input type="hidden" id="custid" value={customerId} />
                                                                <input type="hidden" id="dop" value={day} />
                                                                <input type="hidden" id="dopdate" value={date} />
                                                                <center>
                                                                    <button 
                                                                        type="submit" 
                                                                        className="btn btn-primary px-5 pulse-button"
                                                                    >
                                                                        SAVE MEASUREMENTS
                                                                    </button>
                                                                </center>
                                                            </div>
                                                        </form>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default WeeklyDataForm;