import React, { useState, useEffect } from "react";
import { FaHeartbeat, FaUsers, FaRunning, FaMoon, FaHamburger } from "react-icons/fa";
import { RiStackLine, RiCalendarLine, RiGenderlessLine, RiArrowUpLine, RiScalesLine, RiScalesFill, RiRunLine } from "react-icons/ri";

const UnitCountSeven = () => {

  const REACT_APP_API_URL = process.env.REACT_APP_API_URL;
    const REACT_APP_GRAPH = process.env.REACT_APP_GRAPH;


  const [healthProfileCardData, setHealthProfileCardData] = useState({
    personal_health: "",
    family_health: "",
    lifestyle: "",
    other_concern: "",
    food_choices: ""
  });

  const [healthProfileData, setHealthProfileData] = useState({
    programs: "N/A",
    age: "N/A",
    gender: "N/A",
    height: "N/A",
    weight: "N/A",
    targetweight: "N/A",
    active_type: "N/A"
  });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const user = JSON.parse(localStorage.getItem("user")) || {};
  console.log("user=============", user);

  useEffect(() => {
    const Cust_ID = user.Cust_ID;
    const useremail = user.email;

    if (!Cust_ID || !useremail) {
      setLoading(false);
      return;
    }

    fetch(`${REACT_APP_API_URL}/healthProfile`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ Cust_ID, useremail })
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.healthProfileTableData && data.healthProfileTableData[0]) {
          setHealthProfileData({
            programs: data.healthProfileTableData[0].programs || "N/A",
            age: data.healthProfileTableData[0].age || "N/A",
            gender: data.healthProfileTableData[0].gender || "N/A",
            height: data.healthProfileTableData[0].height || "N/A",
            weight: data.healthProfileTableData[0].weight || "N/A",
            targetweight: data.healthProfileTableData[0].targetweight || "N/A",
            active_type: data.healthProfileTableData[0].active_type || "N/A"
          });
        }
        
        if (data.healthProfileCardData && data.healthProfileCardData[0]) {
          setHealthProfileCardData({
            personal_health: data.healthProfileCardData[0].personal_health || "No data",
            family_health: data.healthProfileCardData[0].family_health || "No data",
            lifestyle: data.healthProfileCardData[0].lifestyle || "No data",
            other_concern: data.healthProfileCardData[0].other_concern || "No data",
            food_choices: data.healthProfileCardData[0].food_choices || "No data"
          });
        }
      })
      .catch((err) => {
        console.error("API fetch error:", err);
        setError("Failed to fetch health profile data");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <div className="profile-container">
        <div className="cover-photo position-relative" style={{
          height: "350px",
          backgroundImage: "url('https://t3.ftcdn.net/jpg/03/66/91/86/360_F_366918668_xfApw3C0jFb4zv4cMXd61PiUOYbbLNj8.jpg')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          borderRadius: "0 0 12px 12px",
          overflow: "hidden",
          boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
        }}>
          <div className="position-absolute w-100 h-100 d-flex align-items-center justify-content-center text-white">
            <div className="text-center">
              <div className="profile-avatar mb-3" style={{
                width: "120px",
                height: "120px",
                borderRadius: "50%",
                background: "#fff",
                margin: "0 auto",
                border: "4px solid #fff",
                boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
                overflow: "hidden"
              }}>
                <img
                  src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                  alt="Profile"
                  style={{ width: "100%", height: "100%", objectFit: "cover" }}
                />
              </div>
              <h2 className="mb-1">{user.first_name || "User"} &nbsp; {user.last_name || ""}</h2>
              <p className="mb-0">Health & Wellness Profile</p>
            </div>
          </div>
          <div className="position-absolute w-100 h-100" style={{
            background: "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.5))",
            top: 0, left: 0
          }}></div>
        </div>

        <div className="container mt-5 px-4 mb-5">
          <div className="card shadow-sm border-0 mb-5 rounded-lg overflow-hidden">
            <div className="card-header py-3 border-0">
              <h5 className="mb-0 d-flex align-items-center">
                <img
                  src="https://cdn-icons-png.flaticon.com/512/2103/2103633.png"
                  alt="Info Icon"
                  className="me-2"
                  style={{ width: "24px", height: "24px" }}
                />
                <span className="font-weight-bold">Loading Health Information...</span>
              </h5>
            </div>
            <div className="card-body p-4">
              <div className="row g-4">
                {[1, 2, 3, 4, 5, 6, 7].map((item) => (
                  <div key={item} className="col-md-4 col-6">
                    <div className="d-flex align-items-center p-3 rounded-lg h-100 shadow-sm" style={{ backgroundColor: "#f8f9fa" }}>
                      <div className="icon-container me-3" style={{
                        width: "40px", height: "40px", borderRadius: "50%",
                        backgroundColor: "rgba(0,0,0,0.1)", display: "flex",
                        alignItems: "center", justifyContent: "center"
                      }}>
                        <div className="spinner-border spinner-border-sm text-primary" role="status">
                          <span className="visually-hidden">Loading...</span>
                        </div>
                      </div>
                      <div>
                        <small className="text-muted d-block">Loading...</small>
                        <strong className="text-dark">...</strong>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container">
      {/* Cover Photo */}
      <div className="cover-photo position-relative" style={{
        height: "350px",
        backgroundImage: "url('https://t3.ftcdn.net/jpg/03/66/91/86/360_F_366918668_xfApw3C0jFb4zv4cMXd61PiUOYbbLNj8.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderRadius: "0 0 12px 12px",
        overflow: "hidden",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)"
      }}>
        <div className="position-absolute w-100 h-100 d-flex align-items-center justify-content-center text-white">
          <div className="text-center">
            <div className="profile-avatar mb-3" style={{
              width: "120px",
              height: "120px",
              borderRadius: "50%",
              background: "#fff",
              margin: "0 auto",
              border: "4px solid #fff",
              boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
              overflow: "hidden"
            }}>
              <img
                src="https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
                alt="Profile"
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </div>
            <h2 className="mb-1">{user.first_name || "User"} &nbsp; {user.last_name || ""}</h2>
            <p className="mb-0">Health & Wellness Profile</p>
          </div>
        </div>
        <div className="position-absolute w-100 h-100" style={{
          background: "linear-gradient(to bottom, rgba(0,0,0,0.2), rgba(0,0,0,0.5))",
          top: 0, left: 0
        }}></div>
      </div>

      {/* Basic Info Section */}
      <div className="container mt-5 px-4 mb-5">
        {error && (
          <div className="alert alert-warning mb-4" role="alert">
            {error}
          </div>
        )}
        
        <div className="card shadow-sm border-0 mb-5 rounded-lg overflow-hidden">
          <div className="card-header py-3 border-0">
            <h5 className="mb-0 d-flex align-items-center">
              <img
                src="https://cdn-icons-png.flaticon.com/512/2103/2103633.png"
                alt="Info Icon"
                className="me-2"
                style={{ width: "24px", height: "24px" }}
              />
              <span className="font-weight-bold">Basic Information</span>
            </h5>
          </div>
          <div className="card-body p-4">
            <div className="row g-4">
              {[
                { label: "Programs", value: healthProfileData.programs, icon: <RiStackLine className="text-primary" />, bg: "#e3f2fd" },
                { label: "Age", value: healthProfileData.age, icon: <RiCalendarLine className="text-warning" />, bg: "#fff8e1" },
                { label: "Gender", value: healthProfileData.gender, icon: <RiGenderlessLine className="text-danger" />, bg: "#ffebee" },
                { label: "Height", value: healthProfileData.height, icon: <RiArrowUpLine className="text-success" />, bg: "#e8f5e9" },
                { label: "Weight", value: healthProfileData.weight, icon: <RiScalesLine className="text-info" />, bg: "#e0f7fa" },
                { label: "Target Weight", value: healthProfileData.targetweight, icon: <RiScalesFill className="text-primary" />, bg: "#e3f2fd" },
                { label: "Activity Level", value: healthProfileData.active_type, icon: <RiRunLine className="text-warning" />, bg: "#fff8e1" },
              ].map((item, index) => (
                <div key={index} className="col-md-4 col-6">
                  <div className="d-flex align-items-center p-3 rounded-lg h-100 shadow-sm" style={{ backgroundColor: item.bg }}>
                    <div className="icon-container me-3" style={{
                      width: "40px", height: "40px", borderRadius: "50%",
                      backgroundColor: "rgba(255,255,255,0.8)", display: "flex",
                      alignItems: "center", justifyContent: "center"
                    }}>
                      {item.icon}
                    </div>
                    <div>
                      <small className="text-muted d-block">{item.label}</small>
                      <strong className="text-dark">{item.value}</strong>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Health Cards Section */}
        <div className="row g-4">
          {[
            {
              title: "Personal Health",
              icon: <FaHeartbeat className="text-danger fs-5" />,
              badge: { text: "Asthma", icon: <FaHeartbeat className="me-1" />, bg: "bg-danger" },
              data: healthProfileCardData.personal_health,
              note: "Regular checkups recommended",
              bg: "rgba(255,107,107,0.1)",
              img: "https://images.unsplash.com/photo-1585435557343-3b092031a831?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
            },
            {
              title: "Family Health",
              icon: <FaUsers className="text-primary fs-5" />,
              badge: { text: "History", icon: <FaUsers className="me-1" />, bg: "bg-primary" },
              data: healthProfileCardData.family_health,
              note: "Last updated: 2 months ago",
              bg: "rgba(54,162,235,0.1)",
              img: "https://images.unsplash.com/photo-1527529482837-4698179dc6ce?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
            },
            {
              title: "Lifestyle",
              icon: <FaRunning className="text-warning fs-5" />,
              badge: { text: "Activity", icon: <FaRunning className="me-1" />, bg: "bg-warning" },
              data: healthProfileCardData.lifestyle,
              note: "Try standing desk or short walks",
              bg: "rgba(255,159,64,0.1)",
              img: "https://images.unsplash.com/photo-1546410531-bb4caa6b424d?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
            },
            {
              title: "Other Concerns",
              icon: <FaMoon className="text-purple fs-5" />,
              badge: { text: "Sleep", icon: <FaMoon className="me-1" />, bg: "bg-purple" },
              data: healthProfileCardData.other_concern,
              note: "Consider sleep hygiene practices",
              bg: "rgba(153,102,255,0.1)",
              img: "https://images.unsplash.com/photo-1516589091380-5d60177edf39?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
            },
            {
              title: "Food Choices",
              icon: <FaHamburger className="text-teal fs-5" />,
              badge: { text: "Diet", icon: <FaHamburger className="me-1" />, bg: "bg-teal" },
              data: healthProfileCardData.food_choices,
              note: "Try adding more vegetables",
              bg: "rgba(75,192,192,0.1)",
              img: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?ixlib=rb-1.2.1&auto=format&fit=crop&w=1350&q=80"
            }
          ].map((card, index) => (
            <div key={index} className="col-lg-6">
              <div className="card border-0 shadow-sm h-100 rounded-lg overflow-hidden">
                <div className="card-header d-flex align-items-center border-0" style={{ backgroundColor: card.bg }}>
                  <div className="icon-container me-3" style={{
                    width: "40px", height: "40px", borderRadius: "50%",
                    backgroundColor: "rgba(255,255,255,0.3)", display: "flex",
                    alignItems: "center", justifyContent: "center"
                  }}>
                    {card.icon}
                  </div>
                  <h5 className="mb-0 font-weight-bold text-dark">{card.title}</h5>
                </div>
                <div className="card-body position-relative" style={{
                  backgroundImage: `url('${card.img}')`,
                  backgroundSize: "cover", backgroundPosition: "center", minHeight: "200px"
                }}>
                  <div className="p-4 rounded-lg" style={{
                    backgroundColor: "rgba(255,255,255,0.9)",
                    border: "1px solid rgba(0,0,0,0.05)",
                    boxShadow: "0 2px 8px rgba(0,0,0,0.1)"
                  }}>
                    <p className="mb-2 d-flex align-items-center">
                      <span className={`badge ${card.badge.bg} text-white me-2 d-flex align-items-center`}>
                        {card.badge.icon} {card.badge.text}
                      </span>
                      <span className="text-dark font-weight-bold">{card.data}</span>
                    </p>
                    <small className="d-flex align-items-center text-muted">
                      <RiCalendarLine className="me-1" /> {card.note}
                    </small>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* CSS (same as before) */}
      <style jsx>{`
        .profile-container { min-height: 100vh; }
        .cover-photo { box-shadow: 0 8px 20px rgba(0,0,0,0.2); }
        .profile-avatar { transition: transform 0.3s ease; }
        .profile-avatar:hover { transform: scale(1.1); }
        .card { transition: transform 0.3s ease, box-shadow 0.3s ease; border-radius: 12px; }
        .card:hover { transform: translateY(-5px); box-shadow: 0 12px 24px rgba(0,0,0,0.15) !important; }
        .bg-purple { background-color: #9966ff; }
        .text-purple { color: #9966ff; }
        .bg-teal { background-color: #4bc0c0; }
        .text-teal { color: #4bc0c0; }
        .font-weight-bold { font-weight: 700; }
        .rounded-lg { border-radius: 12px; }
        .icon-container { transition: transform 0.3s ease; }
        .card:hover .icon-container { transform: scale(1.1); }
        .text-dark { color: #1a1a1a !important; text-shadow: 0 1px 2px rgba(255,255,255,0.8); }
        .text-muted { color: #6c757d !important; }
        .badge { font-size: 0.85rem; padding: 0.5em 1em; font-weight: 600; border-radius: 8px; box-shadow: 0 2px 4px rgba(0,0,0,0.1); }
        small { font-size: 0.8rem; font-weight: 500; }
        .card-body { padding: 1.5rem; }
      `}</style>
    </div>
  );
};

export default UnitCountSeven;