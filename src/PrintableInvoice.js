import React from 'react';
import MKBox from "components/MKBox";
import MKTypography from "components/MKTypography";
import { Divider } from '@mui/material';

const PrintableInvoice = React.forwardRef(({ invoice }, ref) => {
  if (!invoice) return null;

  const { customer, items, totalAmount, invoiceId } = invoice;

  return (
    <MKBox ref={ref} sx={{ p: 3, border: '1px solid #eee', my: 3 }}>
      <MKTypography variant="h4" textAlign="center">INVOICE</MKTypography>
      <MKTypography variant="body2" color="text" textAlign="center">S.S. Power Tools, Kochi</MKTypography>
      <Divider sx={{ my: 2 }} />
      <MKBox display="flex" justifyContent="space-between">
        <MKBox>
          <MKTypography variant="h6">Bill To:</MKTypography>
          <MKTypography variant="body1">{customer.name}</MKTypography>
          <MKTypography variant="body2">{customer.phone}</MKTypography>
          <MKTypography variant="body2">{customer.email}</MKTypography>
          <MKTypography variant="body2">{customer.address}</MKTypography>
        </MKBox>
        <MKBox textAlign="right">
          <MKTypography variant="h6">Invoice #{invoiceId}</MKTypography>
          <MKTypography variant="body2">Date: {new Date().toLocaleDateString('en-IN')}</MKTypography>
        </MKBox>
      </MKBox>
      <Divider sx={{ my: 2 }} />
      {/* Items Table */}
      <MKBox component="table" width="100%">
        <thead>
          <tr>
            <th align="left"><MKTypography variant="button" fontWeight="bold">Item</MKTypography></th>
            <th align="center"><MKTypography variant="button" fontWeight="bold">Qty</MKTypography></th>
            <th align="right"><MKTypography variant="button" fontWeight="bold">Subtotal</MKTypography></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item, index) => (
            <tr key={index}>
              <td><MKTypography variant="body2">{item.name}</MKTypography></td>
              <td align="center"><MKTypography variant="body2">{item.quantity}</MKTypography></td>
              <td align="right"><MKTypography variant="body2">₹{(item.quantity * item.price).toFixed(2)}</MKTypography></td>
            </tr>
          ))}
        </tbody>
      </MKBox>
      <Divider sx={{ mt: 1 }}/>
      <MKBox display="flex" justifyContent="flex-end" mt={1}>
        <MKTypography variant="h6">Total: ₹{totalAmount.toFixed(2)}</MKTypography>
      </MKBox>
    </MKBox>
  );
});

// Add display name for better debugging
PrintableInvoice.displayName = 'PrintableInvoice';

export default PrintableInvoice;