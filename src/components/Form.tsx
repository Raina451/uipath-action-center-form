import { useState, useEffect, ChangeEvent, FormEvent, KeyboardEvent } from 'react';
import './Form.css';
import sdk, { initializeSdk } from '../uipath';

interface FormData {
  applicantName: string;
  loanAmount: string;
  creditScore: string;
  riskFactor: string;
  reviewerComments: string;
}

const Form = () => {
  const [formData, setFormData] = useState<FormData>({
    applicantName: '',
    loanAmount: '',
    creditScore: '',
    riskFactor: '',
    reviewerComments: ''
  });

  useEffect(() => {
    sdk.taskEvents.getTaskDetailsFromActionCenter((data) => {
      console.log('data from action center', data);
      if (data.data) {
        setFormData(data.data);
      }

      if (data.baseUrl && data.orgName && data.tenantName && data.token) {
        initializeSdk({
          baseUrl: data.baseUrl,
          orgName: data.orgName,
          tenantName: data.tenantName,
          token: data.token
        });
      }

      if (data.newToken) {
        sdk.updateToken(data.newToken);
      }
    });
    sdk.taskEvents.initializeInActionCenter();
  }, []);

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    const updatedData = {
      ...formData,
      [name]: value
    }
    setFormData(updatedData);
    sdk.taskEvents.dataChanged(updatedData);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    // Prevent decimal point (.) and 'e' from being entered in Risk Factor field
    if (e.currentTarget.name === 'riskFactor' && (e.key === '.' || e.key === 'e' || e.key === 'E')) {
      e.preventDefault();
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  };

  const handleAccept = () => {
    console.log('Form accepted:', formData);
    sdk.taskEvents.completeTask('Accept', formData);
  };

  const handleReject = () => {
    console.log('Form rejected:', formData);
    sdk.taskEvents.completeTask('Reject', formData);
  };

  // Check if required fields are filled
  const isFormValid = formData.riskFactor !== '';

  return (
    <form className="form-container" onSubmit={handleSubmit}>
      <div className="form-section">
        <div className="form-header">
          <div className="form-header-content">
            <div className="form-header-logo">
              <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2.5" fill="none"/>
                <path d="M15 24L21 30L33 18" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div className="form-header-title">
              <h1>Loan Application Review</h1>
              <p>Review and approve loan applications</p>
            </div>
          </div>
        </div>

        <h2>Application Details</h2>

        <div className="form-group">
          <label htmlFor="applicantName">Applicant Name</label>
          <input
            type="text"
            id="applicantName"
            name="applicantName"
            value={formData.applicantName}
            onChange={handleChange}
            placeholder="Enter applicant name"
          />
        </div>

        <div className="form-group">
          <label htmlFor="loanAmount">Loan Amount</label>
          <input
            type="number"
            id="loanAmount"
            name="loanAmount"
            value={formData.loanAmount}
            onChange={handleChange}
            placeholder="Enter loan amount"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="creditScore">Credit Score</label>
          <input
            type="number"
            id="creditScore"
            name="creditScore"
            value={formData.creditScore}
            onChange={handleChange}
            placeholder="Enter credit score"
            step="0.01"
          />
        </div>

        <div className="form-group">
          <label htmlFor="riskFactor">Risk Factor</label>
          <input
            type="number"
            id="riskFactor"
            name="riskFactor"
            value={formData.riskFactor}
            onChange={handleChange}
            onKeyDown={handleKeyDown}
            placeholder="Enter risk factor"
            step="1"
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="reviewerComments">Reviewer Comments</label>
          <textarea
            id="reviewerComments"
            name="reviewerComments"
            value={formData.reviewerComments}
            onChange={handleChange}
            placeholder="Enter reviewer comments"
            rows={4}
          />
        </div>

        <div className="form-buttons">
          <button type="button" className="accept-button" onClick={handleAccept} disabled={!isFormValid}>
            Accept
          </button>
          <button type="button" className="reject-button" onClick={handleReject} disabled={!isFormValid}>
            Reject
          </button>
        </div>
      </div>
    </form>
  );
};

export default Form;