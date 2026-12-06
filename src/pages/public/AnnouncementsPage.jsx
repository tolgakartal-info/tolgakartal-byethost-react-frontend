import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const AnnouncementsPage = () => {
  const {gradeSlug} = useParams();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchAnnouncements = async () => {
      setLoading(true);
      setError(null);

      try {
        const endpoint = gradeSlug ? `/announcements/${gradeSlug}` : '/announcements';
        const response = await axiosClient.get(endpoint);
        const rawData = response.data?.data ?? response.data;
        const list = Array.isArray(rawData)
          ? rawData
          : Array.isArray(rawData?.data)
            ? rawData.data
            : [];

        setAnnouncements(list);
      } catch (err) {
        setAnnouncements([]);
        setError(
          err.response?.status === 404
            ? 'Duyuru endpoint veya kaydı bulunamadı (404).'
            : 'Duyurular yüklenirken bir hata oluştu.'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchAnnouncements();
  }, [gradeSlug]);

  const getPriorityLabel = (item) => {
    if (typeof item.priority === 'string') return item.priority;
    if (item.priority?.name) return item.priority.name;
    if (item.priority_name) return item.priority_name;
    return 'Genel';
  };

  const getBadgeColor = (priorityLabel) => {
    switch (priorityLabel) {
      case 'Acil':
      case 'Sınav':
        return 'bg-danger';
      case 'Önemli':
        return 'bg-warning text-dark';
      default:
        return 'bg-secondary';
    }
  };

  const formatDate = (item) => {
    if (item.date) return item.date;
    if (item.created_at) return String(item.created_at).slice(0, 10);
    return '-';
  };

  const headingText = gradeSlug
    ? gradeSlug.replace(/-/g, '. ')
    : 'Tüm Duyurular';

  return (
    <div className="container-fluid">
      <div className="bg-white p-4 rounded-3 shadow-sm mb-4 border-start border-danger border-4">
        <span className="badge bg-danger mb-1">Duyurular</span>
        <h2 className="h4 fw-bold mb-0 text-uppercase">{headingText}</h2>
      </div>

      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-danger" role="status"></div>
        </div>
      ) : error ? (
        <div className="alert alert-danger text-center py-4">{error}</div>
      ) : announcements.length === 0 ? (
        <div className="alert alert-light border text-center py-4">
          Bu ders için yayınlanmış güncel bir duyuru bulunmuyor.
        </div>
      ) : (
        <div className="d-flex flex-column gap-3">
          {announcements.map((item) => {
            const priorityLabel = getPriorityLabel(item);

            return (
              <div className="card border-0 shadow-sm" key={item.id}>
                <div className="card-body">
                  <div className="d-flex flex-wrap justify-content-between align-items-center gap-2 mb-2">
                    <div className="d-flex align-items-center gap-2">
                      <span className={`badge ${getBadgeColor(priorityLabel)}`}>
                        {priorityLabel}
                      </span>
                      <h5 className="mb-0 fw-bold">{item.title}</h5>
                    </div>
                    <small className="text-muted">
                      <i className="bi bi-clock me-1"></i>
                      {formatDate(item)}
                    </small>
                  </div>
                  <p className="card-text text-secondary mb-0 mt-2">{item.content}</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AnnouncementsPage;