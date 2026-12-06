import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const sanitizeHtmlContent = (html) => {
  if (!html || typeof html !== 'string') return '';

  return html
    .replace(/<script\b[^<]*(?:(?!<\/script>)<[^<]*)*<\/script>/gi, '')
    .replace(/\son\w+\s*=\s*(['"]).*?\1/gi, '')
    .replace(/\son\w+\s*=\s*[^\s>]+/gi, '');
};

const LessonDetailPage = () => {
  const { lessonId } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const initialLesson = location.state?.lesson || null;

  const [lesson, setLesson] = useState(initialLesson);
  const [loading, setLoading] = useState(!initialLesson);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLessonDetail = async () => {
      if (!lessonId) return;
      if (!initialLesson) setLoading(true);
      setError(null);

      try {
        const response = await axiosClient.get(`/lessons/${lessonId}`);
        const detail = response.data?.data ?? response.data;
        if (detail) {
          setLesson(detail);
        }
      } catch (err) {
        if (!initialLesson) {
          setError(
            err.response?.data?.message ||
              'Konu detayları yüklenirken bir hata oluştu.'
          );
        }
      } finally {
        setLoading(false);
      }
    };

    fetchLessonDetail();
  }, [lessonId, initialLesson]);

  const statusName = lesson?.lesson_status?.name || lesson?.status || 'Belirtilmemiş';
  const badgeClass =
    statusName === 'İşlendi' || statusName === 'Tamamlandı'
      ? 'bg-success'
      : statusName === 'Bu Haftanın Konusu' || statusName === 'İşleniyor'
      ? 'bg-primary'
      : 'bg-secondary';

  const cleanContent = sanitizeHtmlContent(lesson?.content);

  if (loading) {
    return (
      <div className="d-flex justify-content-center py-5">
        <div className="spinner-border text-info" role="status"></div>
      </div>
    );
  }

  if (error && !lesson) {
    return (
      <div className="container-fluid">
        <div className="alert alert-danger d-flex justify-content-between align-items-center">
          <span>{error}</span>
          <button
            type="button"
            className="btn btn-sm btn-outline-danger"
            onClick={() => navigate(-1)}
          >
            Geri Dön
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid">
      <div className="d-flex flex-wrap justify-content-between align-items-center bg-white p-4 rounded-3 shadow-sm mb-4 border-start border-info border-4">
        <div>
          <div className="d-flex align-items-center gap-2 mb-2">
            {lesson?.week && (
              <span className="badge bg-info text-dark">
                {lesson.week}. Hafta
              </span>
            )}
            {lesson?.grade?.name && (
              <span className="badge bg-light text-dark border">
                {lesson.grade.name}
              </span>
            )}
            <span className={`badge ${badgeClass}`}>{statusName}</span>
          </div>
          <h2 className="h4 fw-bold mb-0">
            {lesson?.title || lesson?.topic || 'Konu Detayı'}
          </h2>
        </div>

        <button
          type="button"
          className="btn btn-outline-secondary btn-sm mt-3 mt-md-0"
          onClick={() => navigate(-1)}
        >
          <i className="bi bi-arrow-left me-1"></i>Listeye Dön
        </button>
      </div>

      <div className="card border-0 shadow-sm">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-semibold">
            <i className="bi bi-file-text me-2 text-info"></i>Ders İçeriği
          </h5>
        </div>
        <div className="card-body">
          {cleanContent ? (
            <div
              className="lesson-html-content"
              style={{ lineHeight: 1.7 }}
              dangerouslySetInnerHTML={{ __html: cleanContent }}
            />
          ) : (
            <p className="text-muted mb-0">
              Bu konu için detaylı içerik girilmemiş.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default LessonDetailPage;