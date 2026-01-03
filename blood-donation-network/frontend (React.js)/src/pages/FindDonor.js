import React, { useState, useEffect } from 'react';

const FindDonor = () => {
  const [filters, setFilters] = useState({
    bloodGroup: '',
    district: '',
    upazila: ''
  });
  
  const [donors, setDonors] = useState([]);
  const [loading, setLoading] = useState(false);

  const searchDonors = async () => {
    setLoading(true);
    try {
      const queryParams = new URLSearchParams(filters).toString();
      const response = await fetch(`http://localhost:5000/api/donors/search?${queryParams}`);
      const data = await response.json();
      setDonors(data);
    } catch (error) {
      console.error('Error:', error);
    }
    setLoading(false);
  };

  const handleFilterChange = (e) => {
    setFilters({
      ...filters,
      [e.target.name]: e.target.value
    });
  };

  useEffect(() => {
    searchDonors();
  }, []);

  return (
    <div>
      <h2 className="mb-4">রক্তদাতা খুঁজুন</h2>
      
      <div className="card mb-4">
        <div className="card-body">
          <div className="row">
            <div className="col-md-4">
              <select
                className="form-select"
                name="bloodGroup"
                value={filters.bloodGroup}
                onChange={handleFilterChange}
              >
                <option value="">সব রক্তের গ্রুপ</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>
            
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="জেলা"
                name="district"
                value={filters.district}
                onChange={handleFilterChange}
              />
            </div>
            
            <div className="col-md-4">
              <input
                type="text"
                className="form-control"
                placeholder="উপজেলা"
                name="upazila"
                value={filters.upazila}
                onChange={handleFilterChange}
              />
            </div>
          </div>
          
          <button 
            className="btn btn-danger mt-3"
            onClick={searchDonors}
            disabled={loading}
          >
            {loading ? 'খুঁজছি...' : 'খুঁজুন'}
          </button>
        </div>
      </div>

      <div className="donors-list">
        {donors.length === 0 ? (
          <div className="alert alert-info">কোন রক্তদাতা পাওয়া যায়নি</div>
        ) : (
          donors.map(donor => (
            <div key={donor._id} className="card mb-3">
              <div className="card-body">
                <div className="row">
                  <div className="col-md-8">
                    <h5>{donor.name}</h5>
                    <p className="mb-1">
                      <strong>রক্তের গ্রুপ:</strong> {donor.bloodGroup}
                    </p>
                    <p className="mb-1">
                      <strong>অবস্থান:</strong> {donor.district}, {donor.upazila}
                    </p>
                    <p className="mb-0">
                      <strong>মোবাইল:</strong> {donor.phone}
                    </p>
                  </div>
                  <div className="col-md-4 text-end">
                    <button className="btn btn-outline-danger">
                      Contact
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default FindDonor;