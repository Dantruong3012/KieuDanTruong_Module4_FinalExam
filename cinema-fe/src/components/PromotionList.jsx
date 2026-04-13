import React, { useState, useEffect } from 'react';
import { getPromotions, searchPromotions, deletePromotion } from '../api/promotionApi';
import PromotionForm from './PromotionForm';

const PromotionList = () => {
    const [promotions, setPromotions] = useState([]);
    const [showForm, setShowForm] = useState(false);
    const [editingPromotion, setEditingPromotion] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [itemToDelete, setItemToDelete] = useState(null);

    const [searchParams, setSearchParams] = useState({
        discountAmount: '',
        startTime: '',
        endTime: ''
    });

    useEffect(() => {
        loadData();
    }, []);

    const loadData = async () => {
        const data = await getPromotions();
        setPromotions(data);
    };

    const formatDateDisplay = (dateStr) => {
        if (!dateStr) return "";
        const date = new Date(dateStr);
        return date.toLocaleDateString('vi-VN');
    };

    const handleSearchChange = (e) => {
        setSearchParams({ ...searchParams, [e.target.name]: e.target.value });
    };

    const handleSearchSubmit = async () => {
        const params = {
            discountAmount: searchParams.discountAmount || null,
            startTime: searchParams.startTime || null,
            endTime: searchParams.endTime || null
        };
        const results = await searchPromotions(params);
        setPromotions(results);
    };

    const handleReset = () => {
        setSearchParams({ discountAmount: '', startTime: '', endTime: '' });
        loadData();
    };

    const confirmDelete = (item) => {
        setItemToDelete(item);
        setIsModalOpen(true);
    };

    const executeDelete = async () => {
        try {
            await deletePromotion(itemToDelete.id);
            setIsModalOpen(false);
            loadData();
        } catch (err) { alert("Delete failed!"); }
    };

    if (showForm) {
        return <PromotionForm
            initialData={editingPromotion}
            onBack={() => { setShowForm(false); setEditingPromotion(null); }}
            onSuccess={() => { setShowForm(false); setEditingPromotion(null); loadData(); }}
        />;
    }

    return (
        <div style={{ padding: '20px' }}>
            <h2>Promotions Management</h2>

            <fieldset style={{ marginBottom: '20px', padding: '15px', borderRadius: '8px', border: '1px solid #ccc' }}>
                <legend>Advanced Search</legend>
                <div style={{ display: 'flex', gap: '15px', alignItems: 'flex-end' }}>
                    <div>
                        <label>Discount Amount:</label><br/>
                        <input type="number" name="discountAmount" value={searchParams.discountAmount} onChange={handleSearchChange} placeholder="Min 10,001..." />
                    </div>
                    <div>
                        <label>Start Time:</label><br/>
                        <input type="date" name="startTime" value={searchParams.startTime} onChange={handleSearchChange} />
                    </div>
                    <div>
                        <label>End Time:</label><br/>
                        <input type="date" name="endTime" value={searchParams.endTime} onChange={handleSearchChange} />
                    </div>
                    <button onClick={handleSearchSubmit} style={{ background: '#28a745', color: '#fff', padding: '5px 15px', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>Search</button>
                    <button onClick={handleReset} style={{ padding: '5px 15px', cursor: 'pointer' }}>Reset</button>
                </div>
            </fieldset>

            <button onClick={() => setShowForm(true)} style={{ marginBottom: '10px', padding: '8px 15px', cursor: 'pointer' }}>Add New Promotion</button>

            <table border="1" width="100%" style={{ borderCollapse: 'collapse', textAlign: 'center' }}>
                <thead style={{ background: '#f8f9fa' }}>
                <tr>
                    <th>Title</th>
                    <th>Start Time</th>
                    <th>End Time</th>
                    <th>Discount</th>
                    <th>Details</th>
                    <th>Actions</th>
                </tr>
                </thead>
                <tbody>
                {promotions.length > 0 ? promotions.map(p => (
                    <tr key={p.id}>
                        <td>{p.title}</td>
                        <td>{formatDateDisplay(p.startTime)}</td>
                        <td>{formatDateDisplay(p.endTime)}</td>
                        <td>{p.discountAmount?.toLocaleString()} VND</td>
                        <td>{p.details}</td>
                        <td>
                            <button onClick={() => { setEditingPromotion(p); setShowForm(true); }}>Edit</button>
                            <button onClick={() => confirmDelete(p)} style={{ marginLeft: '5px' }}>Delete</button>
                        </td>
                    </tr>
                )) : <tr><td colSpan="6">No data found</td></tr>}
                </tbody>
            </table>

            {isModalOpen && (
                <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ background: '#fff', padding: '20px', borderRadius: '8px', textAlign: 'center' }}>
                        <p>Are you sure you want to delete <strong>{itemToDelete?.title}</strong>?</p>
                        <button onClick={executeDelete} style={{ background: '#dc3545', color: '#fff', border: 'none', padding: '5px 15px', borderRadius: '4px', cursor: 'pointer' }}>Yes, Delete</button>
                        <button onClick={() => setIsModalOpen(false)} style={{ marginLeft: '10px', padding: '5px 15px', cursor: 'pointer' }}>No</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PromotionList;