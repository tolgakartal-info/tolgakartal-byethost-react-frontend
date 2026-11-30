import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div className="container-fluid">
      {/* Karşılama Banner */}
      <div className="p-4 p-md-5 mb-4 rounded-3 bg-dark text-white shadow-sm">
        <div className="col-lg-8">
          <h1 className="display-6 fw-bold">Hoş Geldiniz</h1>
          <p className="lead my-3 text-light opacity-75">
            Ders içeriklerine, haftalık ders notlarına, güncel sınıf duyurularına ve yardımcı yazılımlara sol menü üzerinden ulaşabilirsiniz.
          </p>
          <Link to="/indirmeler" className="btn btn-info fw-semibold px-4">
            <i className="bi bi-download me-2"></i>İndirme Merkezi
          </Link>
        </div>
      </div>

      {/* Hızlı Özet Kartları */}
      <div className="row g-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-info bg-opacity-10 text-info p-3 rounded">
                  <i className="bi bi-mortarboard fs-4"></i>
                </div>
                <h5 className="card-title mb-0">Sınıflar & Müfredat</h5>
              </div>
              <p className="card-text text-muted small">
                Sınıf bazlı ders içerikleri, kazanımlar ve haftalık konu dağılımlarını inceleyin.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-warning bg-opacity-10 text-warning p-3 rounded">
                  <i className="bi bi-journal-text fs-4"></i>
                </div>
                <h5 className="card-title mb-0">Ders Notları</h5>
              </div>
              <p className="card-text text-muted small">
                Derslerde işlenen konuların özet dokümanlarına ve sunumlarına erişin.
              </p>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex align-items-center gap-3 mb-3">
                <div className="bg-danger bg-opacity-10 text-danger p-3 rounded">
                  <i className="bi bi-megaphone fs-4"></i>
                </div>
                <h5 className="card-title mb-0">Duyurular</h5>
              </div>
              <p className="card-text text-muted small">
                Sınav tarihleri, proje teslimleri ve ders içi bilgilendirmeleri takip edin.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;