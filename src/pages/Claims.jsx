import { useRef, useState } from 'react';
<<<<<<< HEAD
=======
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
>>>>>>> bb358884608813b113bafbc2fc0017a924ae7890

export default function Claims() {
  const formRef = useRef(null);
  const [fileName, setFileName] = useState('No file selected');
  const [success, setSuccess] = useState(false);
<<<<<<< HEAD
=======
  const { user, addClaim } = useAuth();
>>>>>>> bb358884608813b113bafbc2fc0017a924ae7890

  const handleFileChange = (e) => {
    const files = e.target.files;
    setFileName(files && files.length ? `Selected: ${files[0].name}` : 'No file selected');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
<<<<<<< HEAD
=======
    if (user) {
      const type = formRef.current?.type?.value || 'General';
      addClaim({ type });
    }
>>>>>>> bb358884608813b113bafbc2fc0017a924ae7890
    setSuccess(true);
    formRef.current?.reset();
    setFileName('No file selected');
  };

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <h1>File a Claim</h1>
          <p>Submit your claim request quickly and securely.</p>
<<<<<<< HEAD
=======
          <p>
            Not sure how much you can claim? <Link to="/policy-lookup">Check your policy details</Link> first.
          </p>
>>>>>>> bb358884608813b113bafbc2fc0017a924ae7890
        </div>
      </section>

      <section className="section">
        <div className="container">
          <form className="claim-form" ref={formRef} onSubmit={handleSubmit}>
            <div className="form-grid">
              <label>
                Full Name
                <input type="text" name="name" required />
              </label>
              <label>
                Policy Number
                <input type="text" name="policy" required minLength={6} />
              </label>
              <label>
                Email
                <input type="email" name="email" required />
              </label>
              <label>
                Phone
                <input type="tel" name="phone" required pattern="[0-9]{10}" />
              </label>
            </div>
            <label>
              Claim Type
              <select name="type" required defaultValue="">
                <option value="">Select</option>
                <option>Health</option>
                <option>Vehicle</option>
                <option>Life</option>
                <option>Travel</option>
                <option>Home</option>
              </select>
            </label>
            <label>
              Claim Details
              <textarea name="details" rows={5} required />
            </label>
            <label>
              Supporting Document
              <input type="file" name="document" onChange={handleFileChange} />
            </label>
            <p className="file-name">{fileName}</p>
            <button type="submit" className="btn">Submit Claim</button>
            {success && <p className="success">Claim submitted successfully.</p>}
          </form>
        </div>
      </section>
    </>
  );
}
