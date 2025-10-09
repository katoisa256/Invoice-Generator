import React from 'react';
import { format } from 'date-fns';
import BaseTemplate from './BaseTemplate';
import { formatCurrency } from '../../utils/formatCurrency';
import { useState, useEffect } from 'react';

const Template9 = ({ data }) => {
  const { billTo = {}, shipTo = {}, invoice = {}, yourCompany = {}, items = [], taxPercentage = 0, taxAmount = 0, subTotal = 0, grandTotal = 0, notes = '', selectedCurrency } = data || {};

  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('isAuthenticated') !== 'true') {
      // eslint-disable-next-line no-alert
      const input = window.prompt('Enter password to view this template:');
     
      if (input === import.meta.env.VITE_KEY) {
        setIsAuthenticated(true);
        localStorage.setItem('isAuthenticated', 'true');
      }
    }
  }, [isAuthenticated]);

  if (localStorage.getItem('isAuthenticated') !== 'true') {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-xl font-semibold text-red-600">
          Access Denied: restricted contact ...
        </div>
      </div>
    );
  }

  return (
    <BaseTemplate data={data}>
      <div className="bg-white p-8 max-w-4xl mx-auto">
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="flex items-center mb-2">
              <img
                src="/dh-technologies.png"
                alt="Company Logo"
                className="h-12 w-12 object-contain mr-3"
                style={{ maxWidth: 48, maxHeight: 48 }}
              />
              <div>
                <h1 className="text-3xl font-bold" style={{ color: "#1463a5" }}>Quotation</h1>
                <h2 className="text-xl font-bold">
                  {yourCompany.name || "Your Company Name"}
                </h2>
              </div>
            </div>
            <p>{yourCompany.address || "Company Address"}</p>
            <p>{yourCompany.phone || "Company Phone"}</p>
          </div>
          <div className="text-right">
            <p>
              <span className="font-semibold">Quotation#:</span>{" "}
              {invoice.number || "N/A"}
            </p>
            <p>
              <span className="font-semibold">Quotation Date:</span>{" "}
              {invoice.date
                ? format(new Date(invoice.date), "MMM dd, yyyy")
                : "N/A"}
            </p>
            <p>
              <span className="font-semibold">Due Date:</span>{" "}
              {invoice.paymentDate
                ? format(new Date(invoice.paymentDate), "MMM dd, yyyy")
                : "N/A"}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 mb-8">
          <div className="bg-[#1463a5] bg-opacity-5 p-4 rounded">
            <h3 className="text-lg font-semibold mb-2" style={{ color: "#1463a5" }}>
              Billed by
            </h3>
            <p>{yourCompany.name || "Your Company Name"}</p>
            <p>{yourCompany.address || "Your Company Address"}</p>
          </div>
          <div className="bg-[#1463a5] bg-opacity-5 p-4 rounded">
            <h3 className="text-lg font-semibold mb-2" style={{ color: "#1463a5" }}>
              Billed to
            </h3>
            <p>{billTo.name || "Client Name"}</p>
            <p>{billTo.address || "Client Address"}</p>
          </div>
        </div>

        <div className="w-full mb-8 overflow-hidden rounded-lg border" style={{ borderColor: "#1463a5", borderWidth: 1, borderStyle: "solid", borderOpacity: 0.05 }}>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead style={{ backgroundColor: "#1463a5", color: "#fff" }}>
                <tr>
                  <th className="p-2 text-left">Item #/Item description</th>
                  <th className="p-2 text-right">Qty.</th>
                  <th className="p-2 text-right">Rate</th>
                  <th className="p-2 text-right">Amount</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item, index) => (
                  <tr key={index} style={{ backgroundColor: "#eaf2f8" }}>
                    <td className="p-2">{item.name || "Item Name"}</td>
                    <td className="p-2 text-right">{item.quantity || 0}</td>
                    <td className="p-2 text-right">
                      {formatCurrency(item.amount || 0, selectedCurrency)}
                    </td>
                    <td className="p-2 text-right">
                      {formatCurrency(
                        (item.quantity || 0) * (item.amount || 0),
                        selectedCurrency
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="flex justify-end mb-8">
          <div className="w-1/2 p-3 rounded-lg" style={{ backgroundColor: "#eaf2f8" }}>
            <div className="flex justify-between mb-2">
              <span>Sub Total:</span>
              <span>{formatCurrency(subTotal, selectedCurrency)}</span>
            </div>
            {taxPercentage > 0 && (
              <div className="flex justify-between mb-2">
                <span>Tax ({taxPercentage}%):</span>
                <span>{formatCurrency(taxAmount, selectedCurrency)}</span>
              </div>
            )}
            <div className="flex justify-between font-bold text-lg mt-2" style={{ color: "#1463a5" }}>
              <span>Total:</span>
              <span style={{ color: "#1463a5" }}>
                {formatCurrency(grandTotal, selectedCurrency)}
              </span>
            </div>
          </div>
        </div>
        {notes && (
          <div className="mb-8">
            <h3 className="text-lg font-semibold mb-2" style={{ color: "#1463a5" }}>
              Remarks
            </h3>
            <p>{notes}</p>
          </div>
        )}
      </div>
    </BaseTemplate>
  );
};

export default Template9;
