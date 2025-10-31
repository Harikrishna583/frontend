import React, { useEffect, useState } from "react";
import ReactApexChart from "react-apexcharts";
import axios from "axios";

const EarningStatistic = () => {

    const REACT_APP_API_URL = process.env.REACT_APP_API_URL;
    // const REACT_APP_GRAPH = process.env.REACT_APP_GRAPH;


  const [weightData, setWeightData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState("month");

  const userData = JSON.parse(localStorage.getItem("user"));
  const customerId = userData?.Cust_ID;

  // ✅ Filtering logic
  const filterData = () => {
    const now = new Date();
    let result = weightData;

    if (filter === "month") {
      result = weightData.filter((d) => {
        const dx = new Date(d.x);
        return (
          dx.getMonth() === now.getMonth() &&
          dx.getFullYear() === now.getFullYear()
        );
      });
    } else if (filter === "year") {
      result = weightData.filter(
        (d) => new Date(d.x).getFullYear() === now.getFullYear()
      );
    } else if (filter === "week") {
      const weekAgo = new Date();
      weekAgo.setDate(now.getDate() - 7);
      result = weightData.filter((d) => new Date(d.x) >= weekAgo);
    }

    console.log("Filtered Data:", result);
    return result.length > 0 ? result : weightData;
  };

  // Static data for empty state
  const staticSeries = [
    {
      name: "Weight Progress",
      data: [
        { x: new Date().getTime() - 6 * 86400000, y: 70 },
        { x: new Date().getTime() - 5 * 86400000, y: 72 },
        { x: new Date().getTime() - 4 * 86400000, y: 71 },
        { x: new Date().getTime() - 3 * 86400000, y: 69 },
        { x: new Date().getTime() - 2 * 86400000, y: 68 },
        { x: new Date().getTime() - 1 * 86400000, y: 70 },
        { x: new Date().getTime(), y: 69 }
      ],
    },
  ];

  const chartOptions = {
    legend: { show: false },
    chart: {
      type: "area",
      width: "100%",
      height: 270,
      toolbar: {
        show: true,
        tools: { zoom: true, pan: true, reset: true },
      },
      zoom: { enabled: true, type: "x", autoScaleYaxis: true },
      parentHeightOffset: 0,
      fontFamily: "inherit",
    },
    dataLabels: { enabled: false },
    stroke: {
      curve: "smooth",
      width: 3,
      colors: ["#487FFF"],
      lineCap: "round",
    },
    grid: {
      show: true,
      borderColor: "#D1D5DB",
      strokeDashArray: 1,
      padding: { left: 0, right: 2, top: 0, bottom: 10 },
      xaxis: { lines: { show: false } },
      yaxis: { lines: { show: true } },
    },
    fill: {
      type: "gradient",
      colors: ["#487FFF"],
      gradient: {
        shade: "light",
        type: "vertical",
        opacityFrom: 0.4,
        opacityTo: 0.2,
        stops: [0, 100],
      },
    },
    markers: {
      colors: ["#487FFF"],
      strokeWidth: 3,
      size: 0,
      hover: { size: 8 },
    },
    xaxis: {
      type: "datetime",
      tickPlacement: "on",
      labels: {
        format: "MMM dd",
        rotate: -45,
        style: { colors: "#6B7280", fontSize: "12px" },
      },
      tooltip: { enabled: false },
    },
    yaxis: {
      labels: {
        formatter: (val) => (isNaN(val) ? "" : `${val.toFixed(1)}`),
        style: { fontSize: "12px"},
      },
      title: {
        text: "Weight (kg)",
        style: { color: "#6B7280", fontSize: "14px" },
      },
      forceNiceScale: true,
    },
    tooltip: {
      x: { format: "MMM dd, yyyy" },
      y: { formatter: (val) => (isNaN(val) ? "" : `${val.toFixed(1)} kg`) },
    },
  };

  // ✅ Fetch data
  const fetchWeightData = async () => {
    if (!customerId) {
      setError("User not logged in or invalid customer ID.");
      return;
    }

    setLoading(true);
    setError("");
    try {
      const response = await axios.post(`${REACT_APP_API_URL}/graph`, {
        custid: customerId,
      });

      if (response.data.success && Array.isArray(response.data.data)) {
        const filteredData = response.data.data.filter(
          (item) => item.weight !== null
        );

        const formattedData = filteredData.map((item) => ({
          x: new Date(item.date).getTime(),
          y: Number(item.weight),
        }));

        console.log("Formatted Data:", formattedData);
        setWeightData(formattedData);
      } else {
        setWeightData([]);
        setError("No data available.");
      }
    } catch (err) {
      console.error("Error fetching data:", err);
      setError("Failed to fetch weight data.");
      setWeightData([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchWeightData();
  }, [customerId]);

  return (
    <div className="col-xxl-12">
      <div className="card h-100">
        <div className="card-header">
          <div className="d-flex align-items-center flex-wrap gap-2 justify-content-between">
            <h6 className="mb-2 fw-bold text-lg mb-0">Progress</h6>
            <select
              className="form-select form-select-sm w-auto bg-base border-0 text-secondary-light"
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
            >
              <option value="month">This Month</option>
              <option value="week">This Week</option>
              <option value="year">This Year</option>
            </select>
          </div>
        </div>

        {loading && <p className="text-center">Loading...</p>}
        
        <div className="card-body p-24">
          <div id="enrollmentChart" className="apexcharts-tooltip-style-1">
            {!loading && !error && weightData.length > 0 ? (
              <ReactApexChart
                options={chartOptions}
                series={[{
                  name: "Weight Progress",
                  data: filterData()
                }]}
                type="area"
                height={260}
                width="100%"
              />
            ) : (
              <div className="position-relative">
                <ReactApexChart
                  options={{
                    ...chartOptions,
                    tooltip: { enabled: false },
                    states: {
                      active: { filter: { type: 'none' } },
                      hover: { filter: { type: 'none' } }
                    }
                  }}
                  series={staticSeries}
                  type="area"
                  height={260}
                  width="100%"
                />
                <div className="position-absolute top-50 start-50 translate-middle text-center">
                  <div className="bg-light p-3 rounded">
                    <p className="text-muted mb-1">No weight data available</p>
                    <small className="text-muted">Start tracking to see your progress</small>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EarningStatistic;