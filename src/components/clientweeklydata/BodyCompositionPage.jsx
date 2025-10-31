import React, { useState } from 'react';
import Swal from 'sweetalert2';

const BodyCompositionPage = ({ customerId, day, date }) => {
  const [composition, setComposition] = useState({
    weight: '',
    BMI: '',
    bodyfat: '',
    fatfreeweight: '',
    subcutaneousfat: '',
    visceralfat: '',
    bodywater: '',
    skeletalmuscle: '',
    leanmuscle: '',
    bonemass: '',
    protein: '',
    BMR: '',
    metabolicage: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setComposition((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!customerId) {
      Swal.fire('Error', 'Customer ID not found. Please login again.', 'error');
      return;
    }

    try {
      const response = await fetch('http://localhost:5000/Client_weekly_body_composition_update', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          custid: customerId,
          dop: day,
          dopdate: date,
          dboperation: 'INSERT',
          bc_weight: composition.weight,
          bc_bmi: composition.BMI,
          bc_bodyfat_percentage: composition.bodyfat,
          bc_fatfreeweight: composition.fatfreeweight,
          bc_subcutaneousfat: composition.subcutaneousfat,
          bc_visceralfat_percentage: composition.visceralfat,
          bc_bodywater: composition.bodywater,
          bc_skeletalmuscle: composition.skeletalmuscle,
          bc_leanmuscle: composition.leanmuscle,
          bc_bonemass: composition.bonemass,
          bc_protein: composition.protein,
          bc_bmr: composition.BMR,
          bc_metabolicage: composition.metabolicage
        })
      });

      const data = await response.json();
      if (response.ok) {
        Swal.fire('Success', data.message, 'success');
      } else {
        Swal.fire('Error', data.message || 'Failed to save composition data', 'error');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
      Swal.fire('Error', 'Failed to connect to server', 'error');
    }
  };

  return (
    <div className="section-container active">
      <div className="row">
        <div className="col">
          <div className="card slide-in">
            <div className="card-body p-5">
              <form className="row g-3" onSubmit={handleSubmit}>
                {[
                  { id: 'weight', name: 'weight', label: 'Weight (in KG)' },
                  { id: 'BMI', name: 'BMI', label: 'BMI' },
                  { id: 'bodyfat', name: 'bodyfat', label: 'Body FAT%' },
                  { id: 'fatfreeweight', name: 'fatfreeweight', label: 'FAT Free Weight (in KG)' },
                  { id: 'subcutaneousfat', name: 'subcutaneousfat', label: 'Subcutaneous FAT' },
                  { id: 'visceralfat', name: 'visceralfat', label: 'Visceral FAT%' },
                  { id: 'bodywater', name: 'bodywater', label: 'Body Water (in Liters)' },
                  { id: 'skeletalmuscle', name: 'skeletalmuscle', label: 'Skeletal Muscle' },
                  { id: 'leanmuscle', name: 'leanmuscle', label: 'Lean Muscle' },
                  { id: 'bonemass', name: 'bonemass', label: 'Bone Mass' },
                  { id: 'protein', name: 'protein', label: 'Protein' },
                  { id: 'BMR', name: 'BMR', label: 'BMR' },
                  { id: 'metabolicage', name: 'metabolicage', label: 'Metabolic Age' }
                ].map((field) => (
                  <div className="col-md-3" key={field.id}>
                    <label htmlFor={field.id} className="form-label floating-label">
                      {field.label}
                    </label>
                    <input
                      type="number"
                      className="form-control input-glow"
                      id={field.id}
                      name={field.name}
                      value={composition[field.name]}
                      onChange={handleChange}
                      step="any"
                      required
                    />
                  </div>
                ))}

                <div className="col-md-12">
                  <input type="hidden" name="custid" value={customerId} />
                  <input type="hidden" name="dop" value={day} />
                  <input type="hidden" name="dopdate" value={date} />
                  <input type="hidden" name="dboperation" value="INSERT" />
                  <center>
                    <button type="submit" className="btn btn-primary px-5 pulse-button">
                      SAVE
                    </button>
                  </center>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BodyCompositionPage;
