import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const ClassDetailPage = () => {
  const { lessonSlug } = useParams();
  const [lessonData, setLessonData] = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchClassDetails = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get(`/lessons?grade_id=${lessonSlug}`);
        setLessonData(response.data.data);
      } catch (error) {
        setLessonData({
          title: lessonSlug ? lessonSlug.replace(/-/g, ' ').toUpperCase() : 'Sınıf',
          description:
            'Bu ders kapsamında temel bilişim kavramları, algoritma mantığı ve uygulamalı yazılım geliştirme konuları işlenmektedir.',
          weeklyTopics: [
            { id: 1, week: 1, topic: 'Bilişim Teknolojilerinin Günlük Hayattaki Önemi', status: 'Tamamlandı' },
            { id: 2, week: 2, topic: 'Bilgisayar Sistemleri ve Donanım Birimleri', status: 'Tamamlandı' },
            { id: 3, week: 3, topic: 'İşletim Sistemleri ve Dosya Yönetimi', status: 'İşleniyor' },
            { id: 4, week: 4, topic: 'Algoritma ve Akış Şemalarına Giriş', status: 'Gelecek Hafta' },
          ],
        });
      } finally {
        setLoading(false);
      }
    };

    fetchClassDetails();
  }, [lessonSlug]);

  const rows = Array.isArray(lessonData)
    ? lessonData
    : Array.isArray(lessonData?.weeklyTopics)
    ? lessonData.weeklyTopics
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
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-semibold">
            <i className="bi bi-calendar3 me-2 text-info"></i>Haftalık Konu Planı
          </h5>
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
              {rows.map((item, index) => {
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
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default ClassDetailPage;