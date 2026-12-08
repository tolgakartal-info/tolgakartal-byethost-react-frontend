import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';

const AdminDashboardPage = () => {
  const [activeTab, setActiveTab] = useState('lessons');
  const [grades,setGrades]  = useState([{}]);
  const [lessons, setLessons] = useState([
    { id: 1, title: '5. Sınıf - Bilişim Teknolojileri', slug: '5-sinif-bilisim' },
    { id: 2, title: '6. Sınıf - Bilişim Teknolojileri', slug: '6-sinif-bilisim' },
  ]);
  const [feedback, setFeedback] = useState({ type: '', message: '' });

  // Form state'leri
  const [gradeForm,setGradeForm] = useState({})
  const [lessonForm, setLessonForm] = useState({ title: '', slug: '', description: '' });
  const [noteForm, setNoteForm] = useState({ lessonId: '1', title: '', summary: '', fileUrl: '' });
  const [announcementForm, setAnnouncementForm] = useState({
    lessonId: '1',
    title: '',
    priority: 'Genel',
    content: '',
  });
  const [downloadForm, setDownloadForm] = useState({
    title: '',
    category: 'Yazılım',
    fileType: 'EXE',
    fileSize: '',
    downloadUrl: '',
  });

  useEffect(()=>{
    const loadGrades = async () => {
      const res = await axiosClient.get('/grade');
      setGrades(res.data.data);
    };
    loadGrades();
  },[]);

  useEffect(() => {
    const loadLessons = async () => {
      try {
        const res = await axiosClient.get('/lessons/5-siniflar');
        const rawData = res.data.data || res.data;
        const lessonsList = Array.isArray(rawData) ? rawData : (rawData ? [rawData] : []);

        if (Array.isArray(lessonsList) && lessonsList.length > 0) {
          setLessons(lessons.data.data);
        }
      } catch {
        // API henüz aktif değilse mevcut liste kullanılır
      }
    };
    loadLessons();
  }, []);

  const showAlert = (type, message) => {
    setFeedback({ type, message });
    setTimeout(() => setFeedback({ type: '', message: '' }), 4000);
  };

  const handleCreateLesson = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post('/admin/lessons', lessonForm);
      setLessons((prev) => [...prev, { id: Date.now(), ...lessonForm }]);
      setLessonForm({ title: '', slug: '', description: '' });
      showAlert('success', 'Ders başarıyla eklendi.');
    } catch {
      showAlert('danger', 'Ders eklenirken API hatası oluştu.');
    }
  };

  const handleCreateNote = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post('/admin/notes', noteForm);
      setNoteForm({ lessonId: lessons[0]?.id || '1', title: '', summary: '', fileUrl: '' });
      showAlert('success', 'Ders notu eklendi.');
    } catch {
      showAlert('danger', 'Ders notu kaydedilirken API hatası oluştu.');
    }
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post('/admin/announcements', announcementForm);
      setAnnouncementForm({
        lessonId: lessons[0]?.id || '1',
        title: '',
        priority: 'Genel',
        content: '',
      });
      showAlert('success', 'Duyuru yayınlandı.');
    } catch {
      showAlert('danger', 'Duyuru yayınlanırken API hatası oluştu.');
    }
  };

  const handleCreateDownload = async (e) => {
    e.preventDefault();
    try {
      await axiosClient.post('/admin/downloads', downloadForm);
      setDownloadForm({
        title: '',
        category: 'Yazılım',
        fileType: 'EXE',
        fileSize: '',
        downloadUrl: '',
      });
      showAlert('success', 'İndirme kaydı eklendi.');
    } catch {
      showAlert('danger', 'İndirme kaydı eklenirken API hatası oluştu.');
    }
  };

  return (
    <div className="container-fluid">
      {/* Üst Başlık */}
      <div className="bg-white p-4 rounded-3 shadow-sm mb-4">
        <h2 className="h4 fw-bold mb-1">İçerik Yönetim Paneli</h2>
        <p className="text-muted small mb-0">
          Public sayfadaki sınıfları, ders notlarını, duyuruları ve indirme bağlantılarını yönetin.
        </p>
      </div>

      {/* Bildirim Mesajı */}
      {feedback.message && (
        <div className={`alert alert-${feedback.type} alert-dismissible fade show`} role="alert">
          {feedback.message}
          <button
            type="button"
            className="btn-close"
            onClick={() => setFeedback({ type: '', message: '' })}
          ></button>
        </div>
      )}

      {/* Sekme Butonları */}
      <ul className="nav nav-pills mb-4 gap-2">
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'grades' ? 'active' : 'bg-white text-dark'}`}
            onClick={() => setActiveTab('grades')}
          >
            <i className="bi bi-mortarboard me-1"></i>Sınıf Ekle
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'lessons' ? 'active' : 'bg-white text-dark'}`}
            onClick={() => setActiveTab('lessons')}
          >
            <i className="bi bi-mortarboard me-1"></i>Ders Ekle
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'notes' ? 'active' : 'bg-white text-dark'}`}
            onClick={() => setActiveTab('notes')}
          >
            <i className="bi bi-journal-text me-1"></i>Not Ekle
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'announcements' ? 'active' : 'bg-white text-dark'}`}
            onClick={() => setActiveTab('announcements')}
          >
            <i className="bi bi-megaphone me-1"></i>Duyuru Ekle
          </button>
        </li>
        <li className="nav-item">
          <button
            className={`nav-link ${activeTab === 'downloads' ? 'active' : 'bg-white text-dark'}`}
            onClick={() => setActiveTab('downloads')}
          >
            <i className="bi bi-cloud-arrow-down me-1"></i>İndirme Ekle
          </button>
        </li>
      </ul>

      {/* Sekme İçerikleri */}
      <div className="card border-0 shadow-sm">
        <div className="card-body p-4">
          {activeTab === 'grades' && (
            <> 
              <form>

              </form> 
              <table className='table table-hover align-middle mb-0'>
                <thead className='table-light'>
                  <tr>
                    <th>Adı</th>
                    <th>Link</th>
                  </tr>
                </thead>
                <tbody>
                  {grades.map((g)=>(
                      <tr>
                        <td>{g.name}</td>
                        <td>{g.slug}</td>
                      </tr>
                  ))}
                </tbody>
              </table>
            </>
          )}
          {activeTab === 'lessons' && (
            <form onSubmit={handleCreateLesson} className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Ders / Sınıf Adı</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Örn: 7. Sınıf - Bilişim Teknolojileri"
                  value={lessonForm.title}
                  onChange={(e) => setLessonForm({ ...lessonForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">URL Slug</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Örn: 7-sinif-bilisim"
                  value={lessonForm.slug}
                  onChange={(e) => setLessonForm({ ...lessonForm, slug: e.target.value })}
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">Açıklama</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={lessonForm.description}
                  onChange={(e) => setLessonForm({ ...lessonForm, description: e.target.value })}
                ></textarea>
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-primary">
                  <i className="bi bi-plus-circle me-1"></i>Dersi Kaydet
                </button>
              </div>
            </form>
          )}

          {activeTab === 'notes' && (
            <form onSubmit={handleCreateNote} className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Ders Seçin</label>
                <select
                  className="form-select"
                  value={noteForm.lessonId}
                  onChange={(e) => setNoteForm({ ...noteForm, lessonId: e.target.value })}
                >
                  {lessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Not Başlığı</label>
                <input
                  type="text"
                  className="form-control"
                  value={noteForm.title}
                  onChange={(e) => setNoteForm({ ...noteForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">Özet / İçerik</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={noteForm.summary}
                  onChange={(e) => setNoteForm({ ...noteForm, summary: e.target.value })}
                  required
                ></textarea>
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">Dosya Bağlantısı (PDF / Sunum)</label>
                <input
                  type="url"
                  className="form-control"
                  placeholder="https://..."
                  value={noteForm.fileUrl}
                  onChange={(e) => setNoteForm({ ...noteForm, fileUrl: e.target.value })}
                />
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-warning fw-semibold">
                  <i className="bi bi-plus-circle me-1"></i>Notu Kaydet
                </button>
              </div>
            </form>
          )}

          {activeTab === 'announcements' && (
            <form onSubmit={handleCreateAnnouncement} className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Ders Seçin</label>
                <select
                  className="form-select"
                  value={announcementForm.lessonId}
                  onChange={(e) =>
                    setAnnouncementForm({ ...announcementForm, lessonId: e.target.value })
                  }
                >
                  {lessons.map((l) => (
                    <option key={l.id} value={l.id}>
                      {l.title}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-6">
                <label className="form-label fw-semibold">Önem Derecesi</label>
                <select
                  className="form-select"
                  value={announcementForm.priority}
                  onChange={(e) =>
                    setAnnouncementForm({ ...announcementForm, priority: e.target.value })
                  }
                >
                  <option value="Genel">Genel</option>
                  <option value="Önemli">Önemli</option>
                  <option value="Sınav">Sınav</option>
                  <option value="Acil">Acil</option>
                </select>
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">Duyuru Başlığı</label>
                <input
                  type="text"
                  className="form-control"
                  value={announcementForm.title}
                  onChange={(e) =>
                    setAnnouncementForm({ ...announcementForm, title: e.target.value })
                  }
                  required
                />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">Duyuru Metni</label>
                <textarea
                  className="form-control"
                  rows="3"
                  value={announcementForm.content}
                  onChange={(e) =>
                    setAnnouncementForm({ ...announcementForm, content: e.target.value })
                  }
                  required
                ></textarea>
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-danger">
                  <i className="bi bi-megaphone me-1"></i>Duyuruyu Yayınla
                </button>
              </div>
            </form>
          )}

          {activeTab === 'downloads' && (
            <form onSubmit={handleCreateDownload} className="row g-3">
              <div className="col-md-6">
                <label className="form-label fw-semibold">Dosya / Program Adı</label>
                <input
                  type="text"
                  className="form-control"
                  value={downloadForm.title}
                  onChange={(e) => setDownloadForm({ ...downloadForm, title: e.target.value })}
                  required
                />
              </div>
              <div className="col-md-3">
                <label className="form-label fw-semibold">Kategori</label>
                <input
                  type="text"
                  className="form-control"
                  value={downloadForm.category}
                  onChange={(e) => setDownloadForm({ ...downloadForm, category: e.target.value })}
                />
              </div>
              <div className="col-md-3">
                <label className="form-label fw-semibold">Boyut</label>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Örn: 25 MB"
                  value={downloadForm.fileSize}
                  onChange={(e) => setDownloadForm({ ...downloadForm, fileSize: e.target.value })}
                />
              </div>
              <div className="col-12">
                <label className="form-label fw-semibold">İndirme Bağlantısı</label>
                <input
                  type="url"
                  className="form-control"
                  placeholder="https://..."
                  value={downloadForm.downloadUrl}
                  onChange={(e) => setDownloadForm({ ...downloadForm, downloadUrl: e.target.value })}
                  required
                />
              </div>
              <div className="col-12">
                <button type="submit" className="btn btn-success">
                  <i className="bi bi-cloud-arrow-up me-1"></i>İndirme Bağlantısını Kaydet
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboardPage;