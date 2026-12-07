import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const FALLBACK_TOPICS = [
  { id: 1, week: 1, topic: 'Bilişim Teknolojilerinin Günlük Hayattaki Önemi', status: 'Tamamlandı' },
  { id: 2, week: 2, topic: 'Bilgisayar Sistemleri ve Donanım Birimleri', status: 'Tamamlandı' },
  { id: 3, week: 3, topic: 'İşletim Sistemleri ve Dosya Yönetimi', status: 'İşleniyor' },
  { id: 4, week: 4, topic: 'Algoritma ve Akış Şemalarına Giriş', status: 'Gelecek Hafta' },
];

const ClassDetailPage = () => {
  const { lessonSlug } = useParams();
  const navigate = useNavigate();

  const [lessonData, setLessonData] = useState(null);
  const [meta, setMeta] = useState(null);
  const [links, setLinks] = useState(null);
  const [currentPage, setCurrentPage] = useState(1);
  const [loading, setLoading] = useState(true);

  // Sınıf değiştiğinde sayfayı 1'e sıfırla
  useEffect(() => {
    setCurrentPage(1);
  }, [lessonSlug]);

  useEffect(() => {
    const fetchClassDetails = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get('/lessons', {
          params: {
            grade_id: lessonSlug,
            page: currentPage,
          },
        });

        // Endpoint yanıtı: { data: [...], links: {...}, meta: {...} }
        const apiItems = Array.isArray(response.data?.data)
          ? response.data.data.filter(Boolean)
          : [];

        setLessonData(apiItems);
        setMeta(response.data?.meta || null);
        setLinks(response.data?.links || null);
      } catch (error) {
        const perPage = 4;
        const total = FALLBACK_TOPICS.length;
        const lastPage = Math.max(1, Math.ceil(total / perPage));
        const safePage = Math.min(Math.max(1, currentPage), lastPage);
        const startIndex = (safePage - 1) * perPage;
        const pagedItems = FALLBACK_TOPICS.slice(startIndex, startIndex + perPage);

        setLessonData({
          title: lessonSlug ? lessonSlug.replace(/-/g, ' ').toUpperCase() : 'Sınıf',
          description:
            'Bu ders kapsamında temel bilişim kavramları, algoritma mantığı ve uygulamalı yazılım geliştirme konuları işlenmektedir.',
          weeklyTopics: pagedItems,
        });

        setMeta({
          current_page: safePage,
          last_page: lastPage,
          per_page: perPage,
          total,
          from: pagedItems.length > 0 ? startIndex + 1 : null,
          to: pagedItems.length > 0 ? startIndex + pagedItems.length : null,
        });
        setLinks(null);
      } finally {
        setLoading(false);
      }
    };

    fetchClassDetails();
  }, [lessonSlug, currentPage]);

  const rows = Array.isArray(lessonData)
    ? lessonData
    : Array.isArray(lessonData?.weeklyTopics)
    ? lessonData.weeklyTopics
    : [];

  const handlePageChange = (pageNumber) => {
    if (
      !meta ||
      pageNumber < 1 ||
      pageNumber > meta.last_page ||
      pageNumber === meta.current_page
    ) {
      return;
    }
    setCurrentPage(pageNumber);
  };

  // Sayfa numaralarını üret (1 ... last_page)
  const pageNumbers = meta?.last_page
    ? Array.from({ length: meta.last_page }, (_, idx) => idx + 1)
    : [];

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-info" role="status"></div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      {/* Üst Başlık ve Hızlı Geçiş Butonları */}
      <div className="d-flex flex-wrap justify-content-between align-items-center bg-white p-4 rounded-3 shadow-sm mb-4 border-start border-info border-4">
        <div>
          <span className="badge bg-info text-dark mb-2">Sınıf & Müfredat</span>
          <h2 className="h4 fw-bold mb-1">
            {Array.isArray(lessonData)
              ? rows[0]?.grade?.name || lessonSlug
              : lessonData?.title}
          </h2>
          <p className="text-muted mb-0 small">
            {Array.isArray(lessonData)
              ? 'Haftalık ders planı ve konu detayları'
              : lessonData?.description}
          </p>
        </div>
        <div className="d-flex gap-2 mt-3 mt-md-0">
          <Link
            to={`/notlar/${lessonSlug}`}
            className="btn btn-outline-warning btn-sm text-dark fw-semibold"
          >
            <i className="bi bi-journal-text me-1"></i>Ders Notları
          </Link>
          <Link
            to={`/duyurular/${lessonSlug}`}
            className="btn btn-outline-danger btn-sm fw-semibold"
          >
            <i className="bi bi-megaphone me-1"></i>Duyurular
          </Link>
        </div>
      </div>

      {/* Haftalık Konu Dağılım Tablosu */}
      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3 d-flex justify-content-between align-items-center">
          <h5 className="mb-0 fw-semibold">
            <i className="bi bi-calendar3 me-2 text-info"></i>Haftalık Konu Planı
          </h5>
          {meta && meta.total > 0 && (
            <span className="text-muted small">
              Toplam <strong>{meta.total}</strong> kayıt
            </span>
          )}
        </div>

        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th style={{ width: '100px' }}>Hafta</th>
                <th>Konu Başlığı</th>
                <th style={{ width: '150px' }}>Durum</th>
              </tr>
            </thead>
            <tbody>
              {rows.length === 0 ? (
                <tr>
                  <td colSpan="3" className="text-center py-4 text-muted">
                    Bu sınıf için gösterilecek konu bulunamadı.
                  </td>
                </tr>
              ) : (
                rows.map((item, index) => {
                  const targetId = item.id ?? index + 1;
                  const statusLabel =
                    item.lesson_status?.name || item.status || 'Belirtilmemiş';
                  const badgeClass =
                    statusLabel === 'İşlendi' || statusLabel === 'Tamamlandı'
                      ? 'bg-success'
                      : statusLabel === 'Bu Haftanın Konusu' ||
                        statusLabel === 'İşleniyor'
                      ? 'bg-primary'
                      : 'bg-secondary';

                  return (
                    <tr
                      key={targetId}
                      style={{ cursor: 'pointer' }}
                      onClick={() =>
                        navigate(`/konu-detay/${targetId}`, {
                          state: { lesson: item },
                        })
                      }
                    >
                      <td className="fw-bold text-secondary">{item.week}. Hafta</td>
                      <td>
                        <Link
                          to={`/konu-detay/${targetId}`}
                          state={{ lesson: item }}
                          className="text-decoration-none text-dark fw-semibold d-block"
                          onClick={(e) => e.stopPropagation()}
                        >
                          {item.title || item.topic}
                        </Link>
                      </td>
                      <td>
                        <span className={`badge ${badgeClass}`}>{statusLabel}</span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination Alanı */}
        {meta && meta.last_page > 1 && (
          <div className="card-footer bg-white d-flex flex-wrap justify-content-between align-items-center gap-2 py-3">
            <div className="text-muted small">
              {meta.from && meta.to
                ? `${meta.from} - ${meta.to} arası gösteriliyor (Sayfa ${meta.current_page} / ${meta.last_page})`
                : `Sayfa ${meta.current_page} / ${meta.last_page}`}
            </div>

            <nav aria-label="Ders listesi sayfalama">
              <ul className="pagination pagination-sm mb-0">
                <li
                  className={`page-item ${
                    meta.current_page <= 1 || links?.prev === null ? 'disabled' : ''
                  }`}
                >
                  <button
                    type="button"
                    className="page-link"
                    onClick={() => handlePageChange(meta.current_page - 1)}
                    disabled={meta.current_page <= 1 || links?.prev === null}
                  >
                    Önceki
                  </button>
                </li>

                {pageNumbers.map((pageNum) => (
                  <li
                    key={pageNum}
                    className={`page-item ${
                      pageNum === meta.current_page ? 'active' : ''
                    }`}
                  >
                    <button
                      type="button"
                      className="page-link"
                      onClick={() => handlePageChange(pageNum)}
                    >
                      {pageNum}
                    </button>
                  </li>
                ))}

                <li
                  className={`page-item ${
                    meta.current_page >= meta.last_page || links?.next === null
                      ? 'disabled'
                      : ''
                  }`}
                >
                  <button
                    type="button"
                    className="page-link"
                    onClick={() => handlePageChange(meta.current_page + 1)}
                    disabled={
                      meta.current_page >= meta.last_page || links?.next === null
                    }
                  >
                    Sonraki
                  </button>
                </li>
              </ul>
            </nav>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassDetailPage;