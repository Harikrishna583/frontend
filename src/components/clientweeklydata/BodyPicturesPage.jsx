import React from 'react';
import axios from 'axios';
import front_side_profile from "../../assets/images/front_side_profile.jpg";

const BodyPicturesPage = ({ customerId, day, date, onFileSelected }) => {

  const handleFormSubmit = async (e, picId, imgType) => {
    e.preventDefault();

    const form = e.target;
    const formData = new FormData();

    formData.append('custId', customerId);
    formData.append('dop', day);
    formData.append('dopdate', date);
    formData.append('imgType', imgType);
    formData.append('dboperation', 'INSERT');

    const fileInput = form.querySelector(`#formFileSm${picId}`);

    if (!fileInput || !fileInput.files || fileInput.files.length === 0) {
      alert('Please select a file before submitting.');
      return;
    }

    const uploadedFile = fileInput.files[0]; // Save file reference

    formData.append('formFileSm', uploadedFile);

    try {
      const response = await axios.post(
        'http://localhost:5000/Client_weekly_body_pictures_update',
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data'
          }
        }
      );

      if (response.data.success) {
        alert('Picture uploaded successfully!');
        // Update the preview
        const imgPreview = document.getElementById(`myimage${picId}`);
        if (imgPreview && uploadedFile) {
          imgPreview.src = URL.createObjectURL(uploadedFile);
        }
        // Clear the file input after updating preview
        fileInput.value = '';
      } else {
        alert('Upload failed: ' + response.data.message);
      }
    } catch (error) {
      console.error('Upload error:', error);
      alert('An error occurred while uploading: ' + (error.response?.data?.message || error.message));
    }
  };

  return (
    <div className="section-container active">
      <div className="row row-cols-1 row-cols-md-1 row-cols-lg-1 row-cols-xl-1">
        <div className="col">
          <div className="card slide-in">
            <div className="row g-0">
              <div className="col-md-3">
                <div className="reference-image-container">
                  <img
                    src={front_side_profile}
                    alt="body angles reference"
                    className="card-img scale-on-hover"
                  />
                  <p className="instruction-text">
                    Please take &amp; upload the pictures as per the angles shown above
                  </p>
                </div>
              </div>
              <div className="col-md-9">
                <div className="row g-0">
                  {[
                    { id: 1, label: 'Picture 1', imgType: 'side' },
                    { id: 2, label: 'Picture 2', imgType: 'sideangle' },
                    { id: 3, label: 'Picture 3', imgType: 'front' },
                    { id: 4, label: 'Picture 4', imgType: 'back' },
                  ].map((pic) => (
                    <div className="col-md-3 picture-upload-container" key={pic.id}>
                      <form
                        onSubmit={(e) => handleFormSubmit(e, pic.id, pic.imgType)}
                        encType="multipart/form-data"
                      >
                        <div className="image-preview-container">
                          <img
                            id={`myimage${pic.id}`}
                            src=""
                            alt={`upload preview ${pic.id}`}
                            className="card-img preview-image"
                          />
                        </div>
                        <label htmlFor={`formFileSm${pic.id}`} className="form-label floating-label">
                          {pic.label}
                        </label>
                        <div className="file-input-wrapper">
                          <input
                            className="form-control form-control-sm input-glow"
                            id={`formFileSm${pic.id}`}
                            name="formFileSm"
                            type="file"
                            onChange={(e) => onFileSelected && onFileSelected(e, pic.id)}
                            accept="image/*"
                            required
                          />
                        </div>
                        <center>
                          <button type="submit" className="btn btn-primary px-5 pulse-button">
                            UPLOAD
                          </button>
                        </center>
                      </form>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BodyPicturesPage;
