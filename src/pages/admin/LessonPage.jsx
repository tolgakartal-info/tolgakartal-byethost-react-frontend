import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

  
const LessonPage = () => {
    const [lessons,setLessons]  = useState([]);
     // Seçilen satırların ID'lerini tutan state
    const [selectedIds, setSelectedIds] = useState([]); 
    const [meta, setMeta] = useState(null);
    const [links, setLinks] = useState(null);
    const [currentPage, setCurrentPage] = useState(1);
    const [loading, setLoading] = useState(true);
    const FALLBACK_TOPICS = [];
    // Tekil checkbox tıklandığında çalışır
    const handleCheckboxChange = (id) => {
        setSelectedIds((prevSelected) =>
        prevSelected.includes(id)
            ? prevSelected.filter((item) => item !== id) // Varsa çıkar
            : [...prevSelected, id] // Yoksa ekle
        );
    };

    // Başlıktaki "Tümünü Seç" checkbox'ı tıklandığında çalışır
    const handleSelectAll = (e) => {
        if (e.target.checked) {
        const allIds = lessons.map((g) => g.id);
        setSelectedIds(allIds);
        } else {
        setSelectedIds([]);
        }
    };
    const rows = Array.isArray(lessons)
        ? lessons
        : Array.isArray(lessons?.weeklyTopics)
        ? lessons.weeklyTopics
        : [];
    const pageNumbers = meta?.last_page
        ? Array.from({ length: meta.last_page }, (_, idx) => idx + 1)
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

    const handleEdit = (g) => {
        let x= g;
    };

    useEffect(() => {
        const fetchClassDetails = async () => {
        setLoading(true);
        try {
            const response = await axiosClient.get('/lessons', {
            params: { 
                page: currentPage,
            },
            });

            // Endpoint yanıtı: { data: [...], links: {...}, meta: {...} }
            const apiItems = Array.isArray(response.data?.data)
            ? response.data.data.filter(Boolean)
            : [];

            setLessons(apiItems);
            setMeta(response.data?.meta || null);
            setLinks(response.data?.links || null);
        } catch (error) {
            const perPage = 4;
            const total = FALLBACK_TOPICS.length;
            const lastPage = Math.max(1, Math.ceil(total / perPage));
            const safePage = Math.min(Math.max(1, currentPage), lastPage);
            const startIndex = (safePage - 1) * perPage;
            const pagedItems = FALLBACK_TOPICS.slice(startIndex, startIndex + perPage);

            setLessons({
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
    }, [currentPage]);

  
    return (
        <>
        <div className="container-fluid">
            <div className="bg-white p-4 rounded-3 shadow-sm mb-4">
                <h2 className="h4 fw-bold mb-1">Sınıflar</h2>
                <p className="text-muted small mb-0">Public sayfadaki sınıfları, ders notlarını, duyuruları ve indirme bağlantılarını yönetin.</p>
            </div>
            <div className="card border-0 shadow-sm">
                <div className="card-body p-4">
                    
                    <div className="d-flex justify-content-begin gap-2 mb-3">
                        <button className="btn btn-sm btn-success text-nowrap">
                            <i className="bi bi-plus me-md-2"></i>
                            <span className="d-none d-md-inline">Yeni Ekle</span>
                        </button>

                        <button 
                            className="btn btn-sm btn-danger text-nowrap"
                            disabled={selectedIds.length === 0}
                        >
                            Seçilileri Sil ({selectedIds.length})
                        </button>
                    </div>
                    <div className="table-responsive">
                        <table className='table table-hover align-middle mb-0'>
                            <thead className='table-light'>
                            <tr>
                                <th>
                                    <div className='form-check'>
                                    <input
                                    className="form-check-input me-2"
                                    type="checkbox"
                                    onChange={handleSelectAll}
                                    checked={lessons.length > 0 && selectedIds.length === lessons.length}
                                    id='allSelectLessons'
                                    />
                                    <label className="form-check-label" htmlFor="allSelectLessons">
                                        Tümü
                                    </label>
                                    </div>
                                </th>
                                <th>Hafta</th>
                                <th>Sınıf</th>
                                <th>Başlık</th>
                                <th>Durum</th>
                                <th>İşlem</th>
                            </tr>
                            </thead>
                            <tbody>
                            {lessons.length === 0 ? (
                                <tr>
                                <td colSpan="6" className="text-center py-4 text-muted">
                                    Sınıf Bulunamadı
                                </td>
                                </tr>
                            ) : 
                            (lessons.map((g, index) => (
                            <tr
                                key={g.id || index} // g.id tanımsız gelirse index'i yedek olarak kullanır
                                onClick={() => handleCheckboxChange(g.id)}
                                className={selectedIds.includes(g.id) ? 'table-active' : ''}
                                style={{ cursor: 'pointer' }}
                            >
                                <td className="text-nowrap" style={{ width: '1%' }}>
                                <input
                                    className="form-check-input"
                                    type="checkbox"
                                    value={g.id}
                                    checked={selectedIds.includes(g.id)}
                                    onChange={() => {}} // Çift tetiklenmeyi önlemek için boş bırakılır
                                />
                                </td>
                                <td>{g.week}</td>
                                <td>{g.grade.name}</td>
                                <td>{g.title}</td>
                                <td>{g.lesson_status.name}</td>
                                <td className="text-nowrap" style={{ width: '1%' }}>
                                    <button 
                                        className="btn btn-sm btn-warning text-nowrap"
                                        type="button" 
                                        onClick={(e) => {
                                            e.stopPropagation(); // Tıklamanın <tr> satırına sıçramasını engeller
                                            handleEdit(g);       // Düzenleme fonksiyonunuzu burada çağırın
                                        }}>
                                        <i className="bi bi-pencil-fill me-md-2"></i>
                                        <span className="d-none d-md-inline">Düzenle</span>
                                    </button> 
                                </td>
                            </tr>
                            )))}
                            </tbody>
                        </table>
                    </div>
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
        </> 
    );
}
export default LessonPage;