import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const response = await axiosClient.post('/auth/login', formData);
      const token = response.data?.token || response.data?.access_token;

      if (token) {
        localStorage.setItem('admin_token', token);
        navigate('/admin');
      } else {
        setError('API yanıtında erişim anahtarı (token) bulunamadı.');
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          'Giriş başarısız. API bağlantısını veya kullanıcı bilgilerini kontrol edin.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-dark p-3">
      <div className="card border-0 shadow-lg" style={{ maxWidth: '420px', width: '100%' }}>
        <div className="card-body p-4 p-md-5">
          <div className="text-center mb-4">
            <div className="bg-warning bg-opacity-10 text-warning rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: '64px', height: '64px' }}>
              <i className="bi bi-shield-lock-fill fs-2"></i>
            </div>
            <h4 className="fw-bold mb-1">Yönetici Girişi</h4>
            <p className="text-muted small mb-0">api-tolgakartal.byethost7.com</p>
          </div>

          {error && (
            <div className="alert alert-danger small py-2" role="alert">
              <i className="bi bi-exclamation-triangle-fill me-2"></i>
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">E-posta veya Kullanıcı Adı</label>
              <input
                type="text"
                name="email"
                className="form-control"
                placeholder="admin@tolgakartal.com"
                value={formData.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">Şifre</label>
              <input
                type="password"
                name="password"
                className="form-control"
                placeholder="••••••••"
                value={formData.password}
                onChange={handleChange}
                required
              />
            </div>

            <button
              type="submit"
              className="btn btn-warning w-100 fw-semibold py-2"
              disabled={loading}
            >
              {loading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Giriş Yapılıyor...
                </>
              ) : (
                'Giriş Yap'
              )}
            </button>
          </form>

          <div className="text-center mt-4 pt-3 border-top">
            <Link to="/" className="text-decoration-none small text-muted">
              <i className="bi bi-arrow-left me-1"></i>Public Sayfaya Dön
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;