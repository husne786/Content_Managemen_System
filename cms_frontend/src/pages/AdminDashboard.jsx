import React from "react";
import AdminPageNav from "../components/AdminPagenav";
import IndividualIntervalsExample from "../components/IndividualIntervalsExample";

const AdminDashboard = () => {
  return (
    <div className="admin-home-page">
      <AdminPageNav />
      <div className="home-carousel-wrapper">
        <IndividualIntervalsExample />
      </div>
    </div>
  );
};

export default AdminDashboard;