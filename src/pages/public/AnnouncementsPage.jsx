import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const AnnouncementsPage = () => {
  const { lessonSlug } = useParams();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get(`/announcements/${lessonSlug}`);
        setAnnouncements(response.data);
      } catch (error) {
        setAnnouncements([
          {
            id: 1,
            title: '1. Dönem 1. Uygulama Sınavı Hakkında',
            content: 'Sınavımız gelecek hafta ders saatinde bilgisayar laboratuvarında yapılacaktır. İlk 3 ünite konularından sorumlusunuz.',
            priority: 'Sınav',
            date: '2026-11-25',
          },
          {
            id: 2,
            title: 'Proje Ödevi Teslim Tarihi',
            content: 'Dönem ödevlerinizi flash bellek veya e-posta yoluyla Cuma günü mesai bitimine kadar teslim etmeniz gerekmektedir.',
            priority: 'Önemli',
            date: '2026-11-18',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [lessonSlug]);

  const getBadgeColor = (priority) => {
    switch (priority) {
      case 'Acil':
      case 'Sınav':
        return 'bg-danger';
      case 'Önemli':
        return 'bg-warning text-dark';
      default:
        return 'bg-secondary';
    }
  };

  return (
    <div className="container-fluid">
      <div className="bg-white p-4 rounded-3 shadow-sm mb-4 border-start border-danger border-4">
        <span className="badge bg-danger mb-1">Duyurular</span>
        <h2 className="h4 fw-bold mb-0 text-uppercase">{lessonSlug.replace(/-/g, ' ')}</h2>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-danger" role="status"></div>
        </div>
      ) : announcements.length === 0 ? (
        <div className="alert alert-light border text-center py-4">
          Bu ders için yayınlanmış güncel bir duyuru bulunmuyor.
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {announcements.map((item) => (
            <div className="card border-0 shadow-sm" key={item.id}>
              <div className="card-body">
                <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                  <div className="d-flex align-items-center gap-2">
                    <span className={`badge ${getBadgeColor(item.priority)}`}>{item.priority}</span>
                    <h5 className="mb-0 fw-bold">{item.title}</h5>
                  </div>
                  <small className="text-muted">
                    <i className="bi bi-clock me-1"></i>
                    {item.date}
                  </small>
                </div>
                <p className="card-text text-secondary mb-0 mt-2">{item.content}</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AnnouncementsPage;