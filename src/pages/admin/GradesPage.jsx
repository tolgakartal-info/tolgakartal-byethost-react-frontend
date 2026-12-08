import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import axiosClient from '../../api/axiosClient';

  
const GradesPage = () => {
    const [grades,setGrades]  = useState([{}]);
     // Seçilen satırların ID'lerini tutan state
    const [selectedIds, setSelectedIds] = useState([]);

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
        const allIds = grades.map((g) => g.id);
        setSelectedIds(allIds);
        } else {
        setSelectedIds([]);
        }
    };

    const handleEdit = (g) => {
        let x= g;
    };

    useEffect(()=>{
        const loadGrades = async () => {
        const res = await axiosClient.get('/grade');
        setGrades(res.data.data);
        };
        loadGrades();
    },[]);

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
                    
                    <table className='table table-hover align-middle mb-0'>
                        <thead className='table-light'>
                        <tr>
                            <th>
                                <div className='form-check'>
                                <input
                                className="form-check-input me-2"
                                type="checkbox"
                                onChange={handleSelectAll}
                                checked={grades.length > 0 && selectedIds.length === grades.length}
                                id='allSelectGrades'
                                />
                                <label className="form-check-label" htmlFor="allSelectGrades">
                                    Tümü
                                </label>
                                </div>
                            </th>
                            <th>Adı</th>
                            <th>Link</th>
                            <th>İşlem</th>
                        </tr>
                        </thead>
                        <tbody>
                        {grades.map((g, index) => (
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
                            <td>{g.name}</td>
                            <td>{g.slug}</td>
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
                        ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
        </> 
    );
}
export default GradesPage;