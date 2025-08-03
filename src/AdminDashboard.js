import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// --- Import Material Kit & MUI Components ---
import MKBox from "components/MKBox";
import MKButton from "components/MKButton";
import MKTypography from "components/MKTypography";
import { Container, Divider, Tabs, Tab, Card } from "@mui/material";

import BillingForm from './BillingForm';
import CustomerTable from './CustomerTable'; // <-- Import the new component

function AdminDashboard() {
  const navigate = useNavigate();
  const [tabIndex, setTabIndex] = useState(0);
  const [refreshKey, setRefreshKey] = useState(0);

  const handleTabChange = (event, newValue) => {
    setTabIndex(newValue);
  };

  const handleBillCreated = () => {
    setRefreshKey(prevKey => prevKey + 1); // Changing the key will force a re-mount of the CustomerTable
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/pages/authentication/sign-in');
  };

  return (
    <Container>
      <MKBox py={5}>
        <MKBox display="flex" justifyContent="space-between" alignItems="center">
          <MKTypography variant="h3">Admin Dashboard</MKTypography>
          <MKButton variant="gradient" color="dark" onClick={handleLogout}>
            Logout
          </MKButton>
        </MKBox>
        
        <Divider sx={{ my: 4 }} />
        
        <Card>
          <MKBox>
            <Tabs value={tabIndex} onChange={handleTabChange} sx={{ borderBottom: 1, borderColor: 'divider' }}>
              <Tab label="Create Bill" />
              <Tab label="View Customers" />
            </Tabs>
          </MKBox>
          <MKBox p={3}>
            {tabIndex === 0 && <BillingForm onBillCreated={handleBillCreated} />}
            {tabIndex === 1 && <CustomerTable key={refreshKey} />}
          </MKBox>
        </Card>
      </MKBox>
    </Container>
  );
};

export default AdminDashboard;