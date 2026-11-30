import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

const NotesPage = () => {
  const { lessonSlug } = useParams();
  const [notes, setNotes] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [selectedNote, setSelectedNote] = useState(null);
  const printAreaRef = useRef(null);

  useEffect(() => {
    const fetchNotes = async () => {
      setLoading(true);
      try {
        const response = await axiosClient.get(`/notes/${lessonSlug}`);
        setNotes(response.data);
      } catch (error) {
        // Örnek ders notları (htmlContent alanı eklendi)
        setNotes([
          {
            id: 1,
            title: '1. Ünite: Bilişim Teknolojileri ve Etik Kurallar',
            summary:
              'Dijital vatandaşlık, telif hakları, güçlü parola oluşturma ve internet güvenliği temel kavramları.',
            htmlContent: `
              <h4>1. Dijital Vatandaşlık ve Etik</h4>
              <p>İnternet ortamında başkalarının haklarına saygı göstermek, yasalara uymak ve güvenli dijital iz bırakmak dijital vatandaşlığın temelidir.</p>
              <h5>Güçlü Parola Kuralları</h5>
              <ul>
                <li>En az 8-12 karakter uzunluğunda olmalıdır.</li>
                <li>Büyük harf, küçük harf, rakam ve özel sembol içermelidir.</li>
                <li>Kişisel bilgiler (doğum tarihi, ad vb.) kullanılmamalıdır.</li>
              </ul>
            `,
            date: '2026-10-12',
          },
          {
            id: 2,
            title: '2. Ünite: Donanım ve Yazılım Kavramları',
            summary:
              'İç ve dış donanım birimleri, sistem yazılımları ile uygulama yazılımları arasındaki farklar.',
            htmlContent: `
              <h4>Donanım Birimleri</h4>
              <p>Bilgisayarın fiziksel olarak dokunabildiğimiz parçalarıdır. <strong>CPU (İşlemci)</strong> ve <strong>RAM</strong> anakart üzerindeki temel bileşenlerdir.</p>
              <h4>Yazılım Türleri</h4>
              <p>Donanımı yöneten <em>işletim sistemleri</em> sistem yazılımı; kelime işlemci veya tarayıcı gibi araçlar ise <em>uygulama yazılımı</em> sınıfındadır.</p>
            `,
            date: '2026-11-04',
          },
        ]);
      } finally {
        setLoading(false);
      }
    };

    fetchNotes();
  }, [lessonSlug]);

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      note.summary.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // Seçili notun HTML içeriğini ayrı bir pencereye yazdırıp PDF olarak kaydetmeyi açar
  const handleDownloadPdf = (note) => {
    const contentHtml = note.htmlContent || `<p>${note.summary}</p>`;
    const printWindow = window.open('', '_blank', 'width=850,height=650');
    if (!printWindow) return;

    printWindow.document.write(`
      <!DOCTYPE html>
      <html lang="tr">
      <head>
        <meta charset="UTF-8" />
        <title>${note.title}</title>
        <style>
          body {
            font-family: Arial, Helvetica, sans-serif;
            color: #212529;
            padding: 32px;
            line-height: 1.6;
          }
          .note-header {
            border-bottom: 2px solid #ffc107;
            padding-bottom: 12px;
            margin-bottom: 20px;
          }
          .note-header h2 {
            margin: 0 0 6px 0;
          }
          .note-meta {
            font-size: 0.875rem;
            color: #6c757d;
          }
          img {
            max-width: 100%;
            height: auto;
          }
          table {
            width: 100%;
            border-collapse: collapse;
            margin: 16px 0;
          }
          th, td {
            border: 1px solid #dee2e6;
            padding: 8px;
            text-align: left;
          }
        </style>
      </head>
      <body>
        <div class="note-header">
          <h2>${note.title}</h2>
          <div class="note-meta">Ders: ${lessonSlug.replace(/-/g, ' ').toUpperCase()} | Tarih: ${note.date}</div>
        </div>
        <div>${contentHtml}</div>
      </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    setTimeout(() => {
      printWindow.print();
    }, 250);
  };

  return (
    <div className="container-fluid">
      {/* Başlık ve Arama Çubuğu */}
      <div className="bg-white p-4 rounded-3 shadow-sm mb-4 border-start border-warning border-4">
        <div className="row align-items-center g-3">
          <div className="col-md-7">
            <span className="badge bg-warning text-dark mb-1">Ders Notları</span>
            <h2 className="h4 fw-bold mb-0 text-uppercase">
              {lessonSlug.replace(/-/g, ' ')}
            </h2>
          </div>
          <div className="col-md-5">
            <div className="input-group">
              <span className="input-group-text bg-light">
                <i className="bi bi-search"></i>
              </span>
              <input
                type="text"
                className="form-control"
                placeholder="Notlarda ara..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Not Listesi */}
      {loading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-warning" role="status"></div>
        </div>
      ) : filteredNotes.length === 0 ? (
        <div className="alert alert-light border text-center py-4">
          Bu ders için henüz eşleşen bir ders notu bulunamadı.
        </div>
      ) : (
        <div className="row g-3">
          {filteredNotes.map((note) => (
            <div className="col-md-6" key={note.id}>
              <div className="card border-0 shadow-sm h-100">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex justify-content-between align-items-start mb-2">
                    <h5 className="card-title fw-bold mb-0">{note.title}</h5>
                    <span className="badge bg-light text-muted border">{note.date}</span>
                  </div>
                  <p className="card-text text-muted small flex-grow-1 mt-2">
                    {note.summary}
                  </p>
                  <div className="pt-3 border-top mt-3 d-flex justify-content-end">
                    <button
                      type="button"
                      className="btn btn-sm btn-warning fw-semibold"
                      onClick={() => setSelectedNote(note)}
                    >
                      <i className="bi bi-eye me-1"></i>Notu Görüntüle
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* HTML Not Görüntüleme ve PDF İndirme Modalı */}
      {selectedNote && (
        <div
          className="modal fade show d-block"
          tabIndex="-1"
          style={{ backgroundColor: 'rgba(0, 0, 0, 0.55)' }}
          onClick={() => setSelectedNote(null)}
        >
          <div
            className="modal-dialog modal-xl modal-dialog-scrollable"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-content border-0 shadow">
              <div className="modal-header bg-light">
                <div>
                  <h5 className="modal-title fw-bold mb-0">{selectedNote.title}</h5>
                  <small className="text-muted">Tarih: {selectedNote.date}</small>
                </div>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedNote(null)}
                  aria-label="Kapat"
                ></button>
              </div>

              <div className="modal-body p-4" ref={printAreaRef}>
                <div
                  className="note-html-content"
                  dangerouslySetInnerHTML={{
                    __html: selectedNote.htmlContent || `<p>${selectedNote.summary}</p>`,
                  }}
                />
              </div>

              <div className="modal-footer bg-light d-flex justify-content-between">
                <button
                  type="button"
                  className="btn btn-outline-secondary btn-sm"
                  onClick={() => setSelectedNote(null)}
                >
                  Kapat
                </button>
                <button
                  type="button"
                  className="btn btn-danger btn-sm fw-semibold"
                  onClick={() => handleDownloadPdf(selectedNote)}
                >
                  <i className="bi bi-file-earmark-pdf me-1"></i>PDF İndir
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default NotesPage;