import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../auth/AuthContext';
import { REPORTS } from '../constants';
import { Patient, Report } from '../types';

const generateReportHTML = (report: Report, patient: Patient) => {
    const isAbnormal = (flag: string) => flag === 'Low' || flag === 'High';
    const flagIndicator = (flag: string) => {
        if (flag === 'Low') return ' (L)';
        if (flag === 'High') return ' (H)';
        return '';
    };

    return `
      <!DOCTYPE html>
      <html lang="en">
      <head>
        <meta charset="UTF-8">
        <title>Report: ${report.testName}</title>
        <style>
          body { font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; margin: 0; padding: 1rem; color: #1a202c; background-color: #f9fafb; font-size: 10px; }
          .container { max-width: 800px; margin: auto; background-color: white; border: 1px solid #e2e8f0; padding: 2rem; box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
          .header { display: flex; align-items: flex-start; justify-content: space-between; border-bottom: 3px solid #0057b8; padding-bottom: 1rem; }
          .header .logo-container { display: flex; align-items: center; }
          .header .logo { width: 40px; height: 40px; margin-right: 12px; }
          .header h1 { color: #0057b8; font-size: 1.8rem; margin: 0; line-height: 1; }
          .header .lab-info { text-align: right; font-size: 0.9rem; color: #4a5568; }
          .patient-info { font-size: 1rem; margin-top: 1.5rem; border: 1px solid #cbd5e0; border-radius: 0.375rem; }
          .patient-info-header { background-color: #edf2f7; padding: 0.5rem 1rem; font-weight: bold; border-bottom: 1px solid #cbd5e0; }
          .patient-info table { width: 100%; border-collapse: collapse; }
          .patient-info td { padding: 0.5rem 1rem; }
          .results h2 { font-size: 1.5rem; color: #0057b8; margin-top: 2rem; border-bottom: 2px solid #e2e8f0; padding-bottom: 0.5rem; }
          .results-table { width: 100%; margin-top: 1rem; border-collapse: collapse; font-size: 1rem; }
          .results-table th, .results-table td { border: 1px solid #e2e8f0; padding: 0.75rem; text-align: left; }
          .results-table thead { background-color: #edf2f7; font-weight: bold; }
          .abnormal-result { font-weight: bold; color: #c53030; }
          .end-of-report { text-align: center; margin: 2rem 0; font-style: italic; color: #718096; }
          .signature-section { display: flex; justify-content: flex-end; margin-top: 3rem; }
          .signature-box { text-align: center; }
          .signature-box img { width: 150px; }
          .signature-box p { margin: 0; font-weight: bold; }
          .footer { display: flex; justify-content: space-between; align-items: center; margin-top: 3rem; border-top: 1px solid #cbd5e0; padding-top: 1rem; font-size: 0.8rem; color: #718096; }
          .qr-code { width: 60px; height: 60px; }
          @media print {
            body { padding: 0; background-color: white; }
            .container { box-shadow: none; border: none; }
            .print-button { display: none; }
          }
        </style>
      </head>
      <body>
        <div class="container">
          <div class="header">
            <div class="logo-container">
              <svg class="logo" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2ZM12 4C16.4183 4 20 7.58172 20 12C20 16.4183 16.4183 20 12 20C7.58172 20 4 16.4183 4 12C4 7.58172 7.58172 4 12 4Z" fill="#0057b8"/><path d="M12 6C9.23858 6 7 8.23858 7 11C7 13.7614 9.23858 16 12 16C12.5523 16 13 15.5523 13 15C13 14.4477 12.5523 14 12 14C10.3431 14 9 12.6569 9 11C9 9.34315 10.3431 8 12 8C13.6569 8 15 9.34315 15 11C15 11.5523 15.4477 12 16 12C16.5523 12 17 11.5523 17 11C17 8.23858 14.7614 6 12 6Z" fill="#0057b8"/></svg>
              <h1>Blue Pearl Labs</h1>
            </div>
            <div class="lab-info">
              <p>123 Health St, Kothrud, Pune, 411038</p>
              <p>Phone: +91 98765 43210 | Email: info@bluepearllabs.com</p>
            </div>
          </div>

          <div class="patient-info">
            <div class="patient-info-header">Patient Details</div>
            <table>
              <tr>
                <td><strong>Patient ID:</strong> ${patient.id}</td>
                <td><strong>Collected:</strong> ${report.collectedDate}</td>
              </tr>
              <tr>
                <td><strong>Patient Name:</strong> ${patient.name}</td>
                <td><strong>Reported:</strong> ${report.reportedDate}</td>
              </tr>
              <tr>
                <td><strong>Age/Sex:</strong> ${patient.age} / ${patient.sex}</td>
                <td><strong>Referring Doctor:</strong> Dr. Self</td>
              </tr>
            </table>
          </div>

          <div class="results">
            <h2>Report of ${report.testName}</h2>
            ${report.results ? `
            <table class="results-table">
              <thead>
                <tr>
                  <th>Test/Parameter</th>
                  <th>Result</th>
                  <th>Unit</th>
                  <th>Reference Range</th>
                </tr>
              </thead>
              <tbody>
                ${report.results.map(res => `
                  <tr>
                    <td>${res.parameter}</td>
                    <td class="${isAbnormal(res.flag) ? 'abnormal-result' : ''}">${res.result}${flagIndicator(res.flag)}</td>
                    <td>${res.unit}</td>
                    <td>${res.range}</td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
            ` : `<p>Results are pending.</p>`}
          </div>

          <div class="end-of-report">
            --- End of Report ---
          </div>
          
          <div class="signature-section">
            <div class="signature-box">
              <img src="https://i.ibb.co/bJCv9vM/signature.png" alt="Signature">
              <p>Dr. Anjali Mehta</p>
              <p style="font-size: 0.9rem; color: #718096;">Chief Pathologist</p>
            </div>
          </div>

          <div class="footer">
            <div>
              <img class="qr-code" src="https://i.ibb.co/mG5b0zS/qr-code.png" alt="QR Code">
              <p>Scan to verify report</p>
            </div>
            <p>Page 1 of 1</p>
            <button class="print-button" onclick="window.print()">Print Report</button>
          </div>
        </div>
      </body>
      </html>
    `;
};


const DashboardPage: React.FC = () => {
    const { loggedInPatient, logout } = useAuth();
    const navigate = useNavigate();

    if (!loggedInPatient) {
        // This is a fallback, ProtectedRoute should handle redirection
        navigate('/login');
        return null;
    }

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const userReports = REPORTS.filter(report => loggedInPatient.reportIds.includes(report.id));

    const handleDownload = (report: Report) => {
        const reportHtml = generateReportHTML(report, loggedInPatient);
        const reportWindow = window.open('', '_blank');
        reportWindow?.document.write(reportHtml);
        reportWindow?.document.close();
    };

    return (
        <div>
            <div className="bg-brand-blue-light py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <h1 className="text-4xl font-extrabold text-brand-blue sm:text-5xl">Patient Dashboard</h1>
                    <p className="mt-4 text-xl text-gray-600">Welcome back, {loggedInPatient.name}.</p>
                </div>
            </div>

            <div className="max-w-4xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="bg-white p-8 rounded-lg shadow-xl w-full">
                    <div className="flex justify-between items-center mb-6">
                        <div>
                            <h2 className="text-2xl font-bold text-brand-blue">Your Reports</h2>
                        </div>
                        <button onClick={handleLogout} className="text-sm font-medium text-brand-blue hover:underline">Logout</button>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead>
                                <tr className="bg-gray-100">
                                    <th className="p-3 font-semibold">Test Name</th>
                                    <th className="p-3 font-semibold">Date</th>
                                    <th className="p-3 font-semibold">Status</th>
                                    <th className="p-3 font-semibold text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {userReports.map(report => (
                                    <tr key={report.id} className="border-b">
                                        <td className="p-3">{report.testName}</td>
                                        <td className="p-3">{report.reportedDate.split(' ')[0]}</td>
                                        <td className="p-3">
                                            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${report.status === 'Released' ? 'bg-green-100 text-green-800' : 'bg-yellow-100 text-yellow-800'}`}>
                                                {report.status}
                                            </span>
                                        </td>
                                        <td className="p-3 text-right">
                                            <button
                                                onClick={() => handleDownload(report)}
                                                disabled={report.status !== 'Released'}
                                                className="bg-brand-secondary text-white text-sm font-bold py-1 px-3 rounded-full hover:bg-opacity-90 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
                                            >
                                                Download PDF
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DashboardPage;
