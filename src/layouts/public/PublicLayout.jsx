import React, { useState } from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../../components/public/SideBar';

const PublicLayout = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <div className="d-flex">
      {/* Sol Menü */}
      <Sidebar isOpen={sidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Mobil karartma perdesi */}
      {sidebarOpen && (
        <div
          className="position-fixed top-0 start-0 w-100 h-100 bg-dark bg-opacity-50 d-lg-none"
          style={{ zIndex: 1035 }}
          onClick={toggleSidebar}
        ></div>
      )}

      {/* Sağ İçerik Alanı */}
      <div className="main-content-wrapper w-100">
        {/* Mobil Üst Bar */}
        <header className="bg-white shadow-sm px-3 py-2 d-flex align-items-center justify-content-between d-lg-none">
          <button className="btn btn-outline-dark btn-sm" onClick={toggleSidebar}>
            <i className="bi bi-list fs-5"></i>
          </button>
          <span className="fw-bold">Tolga Kartal</span>
        </header>

        {/* Dinamik Sayfa İçeriği */}
        <main className="p-4 flex-grow-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default PublicLayout;