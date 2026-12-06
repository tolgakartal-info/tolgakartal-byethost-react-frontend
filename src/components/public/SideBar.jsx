import React, { useState, useEffect } from 'react';
import { NavLink, Link } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const Sidebar = ({ isOpen, toggleSidebar }) => {
  // API bağlanana kadar menüyü görebilmen için örnek ders listesi
  const [lessons, setLessons] = useState([
    { id: 1, name: '5. Sınıf - Bilişim Teknolojileri', slug: '5-sinif-bilisim' },
    { id: 2, name: '6. Sınıf - Bilişim Teknolojileri', slug: '6-sinif-bilisim' },
    { id: 3, name: 'Web Tasarım ve Programlama', slug: 'web-tasarim' },
  ]);

  // Açılır menülerin durumunu tutan state
  const [openMenus, setOpenMenus] = useState({
    siniflar: true,
    notlar: false,
    duyurular: false,
  });

  useEffect(() => {
    // API hazır olduğunda dersleri dinamik çeker
    const fetchLessons = async () => {
      try {
        const response = await axiosClient.get('/grade');
        if (response.data.data && Array.isArray(response.data.data)) {
          setLessons(response.data.data);
        }
      } catch (error) {
        // API henüz aktif değilse mevcut örnek verilerle devam et
        console.warn('API bağlantısı bekleniyor, varsayılan menü yüklendi.');
      }
    };
    fetchLessons();
  }, []);

  const toggleSubMenu = (menuKey) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuKey]: !prev[menuKey],
    }));
  };

  return (
    <aside className={`bg-dark text-white d-flex flex-column p-3 sidebar-wrapper ${isOpen ? 'show' : ''}`}>
      {/* Üst Logo / İsim Alanı */}
      <div className="d-flex align-items-center justify-content-between mb-3 pb-3 border-bottom border-secondary">
        <Link to="/" className="text-white text-decoration-none d-flex align-items-center gap-2">
          <i className="bi bi-terminal-fill fs-4 text-info"></i>
          <div>
            <span className="fs-5 fw-bold d-block lh-1">Tolga Kartal</span>
            <small className="text-secondary" style={{ fontSize: '0.75rem' }}>Eğitim & Yazılım Portalı</small>
          </div>
        </Link>
        <button className="btn btn-sm btn-outline-secondary d-lg-none" onClick={toggleSidebar}>
          <i className="bi bi-x-lg"></i>
        </button>
      </div>

      {/* Menü Listesi */}
      <ul className="nav nav-pills flex-column mb-auto gap-1">
        {/* Ana Sayfa */}
        <li className="nav-item">
          <NavLink to="/" end className={({ isActive }) => `nav-link text-white d-flex align-items-center gap-2 ${isActive ? 'active bg-primary' : ''}`}>
            <i className="bi bi-house-door"></i>
            <span>Ana Sayfa</span>
          </NavLink>
        </li>

        {/* 1. SINIFLAR (Alt Menülü) */}
        <li className="nav-item">
          <button
            onClick={() => toggleSubMenu('siniflar')}
            className="btn nav-link text-white w-100 d-flex align-items-center justify-content-between text-start"
          >
            <span className="d-flex align-items-center gap-2">
              <i className="bi bi-mortarboard text-info"></i>
              <span>Sınıflar</span>
            </span>
            <i className={`bi bi-chevron-${openMenus.siniflar ? 'down' : 'right'} small`}></i>
          </button>
          {openMenus.siniflar && (
            <ul className="nav flex-column ms-3 ps-2 border-start border-secondary gap-1 mt-1">
              {lessons.map((lesson) => (
                <li key={`sinif-${lesson.id}`}>
                  <NavLink
                    to={`/siniflar/${lesson.id}`}
                    className={({ isActive }) =>
                      `nav-link py-1 px-2 small rounded ${isActive ? 'bg-info text-dark fw-semibold' : 'text-light opacity-75'}`
                    }
                  >
                    <i className="bi bi-dot me-1"></i>
                    {lesson.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </li>

        {/* 2. NOTLAR (Alt Menülü) */}
        <li className="nav-item">
          <button
            onClick={() => toggleSubMenu('notlar')}
            className="btn nav-link text-white w-100 d-flex align-items-center justify-content-between text-start"
          >
            <span className="d-flex align-items-center gap-2">
              <i className="bi bi-journal-text text-warning"></i>
              <span>Notlar</span>
            </span>
            <i className={`bi bi-chevron-${openMenus.notlar ? 'down' : 'right'} small`}></i>
          </button>
          {openMenus.notlar && (
            <ul className="nav flex-column ms-3 ps-2 border-start border-secondary gap-1 mt-1">
              {lessons.map((lesson) => (
                <li key={`not-${lesson.id}`}>
                  <NavLink
                    to={`/notlar/${lesson.id}`}
                    className={({ isActive }) =>
                      `nav-link py-1 px-2 small rounded ${isActive ? 'bg-warning text-dark fw-semibold' : 'text-light opacity-75'}`
                    }
                  >
                    <i className="bi bi-dot me-1"></i>
                    {lesson.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </li>

        {/* 3. DUYURULAR (Alt Menülü) */}
        <li className="nav-item">
          <button
            onClick={() => toggleSubMenu('duyurular')}
            className="btn nav-link text-white w-100 d-flex align-items-center justify-content-between text-start"
          >
            <span className="d-flex align-items-center gap-2">
              <i className="bi bi-megaphone text-danger"></i>
              <span>Duyurular</span>
            </span>
            <i className={`bi bi-chevron-${openMenus.duyurular ? 'down' : 'right'} small`}></i>
          </button>
          {openMenus.duyurular && (
            <ul className="nav flex-column ms-3 ps-2 border-start border-secondary gap-1 mt-1">
              {lessons.map((lesson) => (
                <li key={`duyuru-${lesson.id}`}>
                  <NavLink
                    to={`/duyurular/${lesson.id}`}
                    className={({ isActive }) =>
                      `nav-link py-1 px-2 small rounded ${isActive ? 'bg-danger text-white fw-semibold' : 'text-light opacity-75'}`
                    }
                  >
                    <i className="bi bi-dot me-1"></i>
                    {lesson.name}
                  </NavLink>
                </li>
              ))}
            </ul>
          )}
        </li>

        {/* 4. İNDİRMELER (Tekil Menü) */}
        <li className="nav-item">
          <NavLink
            to="/indirmeler"
            className={({ isActive }) => `nav-link text-white d-flex align-items-center gap-2 ${isActive ? 'active bg-success' : ''}`}
          >
            <i className="bi bi-cloud-arrow-down text-success"></i>
            <span>İndirmeler</span>
          </NavLink>
        </li>
      </ul>

      {/* Alt Bilgi & Admin Geçiş Linki */}
      <div className="pt-3 border-top border-secondary d-flex justify-content-between align-items-center small text-secondary">
        <span>© 2026 Tolga Kartal</span>
        <Link to="/admin/login" className="text-secondary text-decoration-none" title="Yönetim Paneli">
          <i className="bi bi-shield-lock"></i>
        </Link>
      </div>
    </aside>
  );
};

export default Sidebar;