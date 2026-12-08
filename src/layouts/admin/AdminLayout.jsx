import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';

const AdminLayout = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem('admin_token');
    navigate('/admin/login');
  };

  return (
    <div className="d-flex">
      {/* Admin Sol Menü */}
      <aside
        className={`bg-dark text-white d-flex flex-column p-3 sidebar-wrapper ${
          sidebarOpen ? 'show' : ''
        }`}
      >
        <div className="d-flex align-items-center justify-content-between mb-3 pb-3 border-bottom border-secondary">
          <Link to="/admin" className="text-white text-decoration-none d-flex align-items-center gap-2">
            <i className="bi bi-shield-lock-fill fs-4 text-warning"></i>
            <div>
              <span className="fs-6 fw-bold d-block lh-1">Admin Panel</span>
              <small className="text-secondary" style={{ fontSize: '0.72rem' }}>
                api-tolgakartal
              </small>
            </div>
          </Link>
          <button
            className="btn btn-sm btn-outline-secondary d-lg-none"
            onClick={() => setSidebarOpen(false)}
          >
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        <ul className="nav nav-pills flex-column mb-auto gap-1">
          <li className="nav-item">
            <NavLink
              to="/admin"
              end
              className={({ isActive }) =>
                `nav-link text-white d-flex align-items-center gap-2 ${
                  isActive ? 'active bg-warning text-dark fw-semibold' : ''
                }`
              }
            >
              <i className="bi bi-speedometer2"></i>
              <span>Yönetim Özeti</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/admin/siniflar"
              className={({ isActive }) =>
                `nav-link text-white d-flex align-items-center gap-2 ${
                  isActive ? 'active bg-primary' : ''
                }`
              }
            >
              <i className="bi bi-building"></i>
              <span>Sınıflar</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/admin/dersler"
              className={({ isActive }) =>
                `nav-link text-white d-flex align-items-center gap-2 ${
                  isActive ? 'active bg-primary' : ''
                }`
              }
            >
              <i className="bi bi-mortarboard"></i>
              <span>Dersler</span>
            </NavLink>
          </li>
  
          <li className="nav-item">
            <NavLink
              to="/admin/notlar"
              className={({ isActive }) =>
                `nav-link text-white d-flex align-items-center gap-2 ${
                  isActive ? 'active bg-warning text-dark fw-semibold' : ''
                }`
              }
            >
              <i className="bi bi-journal-text"></i>
              <span>Ders Notları</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/admin/duyurular"
              className={({ isActive }) =>
                `nav-link text-white d-flex align-items-center gap-2 ${
                  isActive ? 'active bg-danger' : ''
                }`
              }
            >
              <i className="bi bi-megaphone"></i>
              <span>Duyurular</span>
            </NavLink>
          </li>

          <li className="nav-item">
            <NavLink
              to="/admin/indirmeler"
              className={({ isActive }) =>
                `nav-link text-white d-flex align-items-center gap-2 ${
                  isActive ? 'active bg-success' : ''
                }`
              }
            >
              <i className="bi bi-cloud-arrow-down"></i>
              <span>İndirmeler</span>
            </NavLink>
          </li>
        </ul>

        <div className="pt-3 border-top border-secondary d-flex flex-column gap-2">
          <Link to="/" className="btn btn-outline-light btn-sm text-start">
            <i className="bi bi-box-arrow-up-right me-2"></i>Public Siteye Git
          </Link>
          <button onClick={handleLogout} className="btn btn-outline-danger btn-sm text-start">
            <i className="bi bi-box-arrow-left me-2"></i>Çıkış Yap
          </button>
        </div>
      </aside>

      {/* Mobil Karartma */}
      {sidebarOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-lg-none"
          style={{ zIndex: 1035 }}
          onClick={() => setSidebarOpen(false)}
        ></div>
      )}

      {/* Sağ İçerik Alanı */}
      <div className="main-content-wrapper w-100">
        <header className="bg-white shadow-sm px-3 py-2 d-flex align-items-center justify-content-between d-lg-none">
          <button
            className="btn btn-outline-dark btn-sm"
            onClick={() => setSidebarOpen(true)}
          >
            <i className="bi bi-list fs-5"></i>
          </button>
          <span className="fw-bold">Admin Panel</span>
        </header>

        <main className="p-4 flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AdminLayout;