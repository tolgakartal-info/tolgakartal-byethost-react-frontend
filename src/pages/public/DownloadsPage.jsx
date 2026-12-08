import React, { useState, useEffect } from 'react';
import axiosClient from '../../api/axiosClient';

const DownloadsPage = () => {
  const [files, setFiles] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('Tümü');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDownloads = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get('/downloads');
        setFiles(response.data.data);
      } catch (error) {
        setFiles([
          {
            id: 1,
            title: 'Scratch 3 Offline Kurulum Dosyası',
            category: 'Yazılım',
            fileType: 'EXE',
            fileSize: '148 MB',
            downloadUrl: '#',
          },
          {
            id: 2,
            title: 'Python 3.12 Kurulum Paketi (Windows 64-bit)',
            category: 'Yazılım',
            fileType: 'EXE',
            fileSize: '25 MB',
            downloadUrl: '#',
          },
          {
            id: 3,
            title: 'Algoritma Örnek Sorular Çalışma Kağıdı',
            category: 'Ders Dokümanı',
            fileType: 'PDF',
            fileSize: '1.4 MB',
            downloadUrl: '#',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchDownloads();
  }, []);

  const categories = ['Tümü', ...new Set(files.map((f) => f.file_category.name))];

  const filteredFiles =
    selectedCategory === 'Tümü'
      ? files
      : files.filter((file) => file.file_category.name === selectedCategory);
  const formatDate = (dateString) => {
  if (!dateString) return '-';
  
  const date = new Date(dateString);
  
    const time = date.toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
    });
    
    const day = date.toLocaleDateString('tr-TR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
    });

    return `${time} ${day}`;
  };
  
  return (
    <div className="container-fluid">
      {/* Üst Başlık ve Kategori Filtre Butonları */}
      <div className="bg-white p-4 rounded-3 shadow-sm mb-4 border-start border-success border-4">
        <div className="d-flex flex-wrap justify-content-between align-items-center gap-3">
          <div>
            <span className="badge bg-success mb-1">Dosya Merkezi</span>
            <h2 className="h4 fw-bold mb-0">İndirmeler</h2>
          </div>
          <div className="btn-group flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`btn btn-sm ${
                  selectedCategory === cat ? 'btn-success' : 'btn-outline-success'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Dosya Listesi Tablosu */}
      <div className="card border-0 shadow-sm">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead className="table-light">
              <tr>
                <th>Dosya Adı</th>
                <th>Kategori</th>
                <th>Tür / Boyut</th>
                <th>Yüklenme</th>
                <th>Güncellenme</th>
                <th className="text-end">İşlem</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="4" className="text-center py-4">
                    <div className="spinner-border text-success" role="status"></div>
                  </td>
                </tr>
              ) : (
                filteredFiles.map((file) => (
                  <tr key={file.id}>
                    <td className="fw-semibold">
                      <i className="bi bi-file-earmark-arrow-down text-success me-2 fs-5"></i>
                      {file.title}
                    </td>
                    <td>
                      <span className="badge bg-light text-dark border">{file.file_category.name}</span>
                    </td>
                    <td className="text-muted small">
                      {file.file_type.extension} • {file.size}
                    </td>
                    <td className="text-muted small">
                      {formatDate(file.created_at)}
                    </td>
                    <td className="text-muted small">
                      {formatDate(file.updated_at)}
                    </td>
                    <td className="text-end">
                      <a
                        href={file.url}
                        target="_blank"
                        rel="noreferrer"
                        className="btn btn-sm btn-success"
                      >
                        <i className="bi bi-download me-1"></i>İndir
                      </a>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DownloadsPage;