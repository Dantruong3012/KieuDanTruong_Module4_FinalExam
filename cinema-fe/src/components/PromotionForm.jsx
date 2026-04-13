import React, { useState, useEffect } from 'react';
import { createPromotion, updatePromotion } from '../api/promotionApi';

const PromotionForm = ({ onBack, onSuccess, initialData }) => {
    const [formData, setFormData] = useState({
        title: '', startTime: '', endTime: '', discountAmount: '', details: ''
    });
    const [errors, setErrors] = useState({});

    const formatDateForInput = (dateStr) => {
        if (!dateStr) return "";
        return new Date(dateStr).toISOString().split('T')[0];
    };

    useEffect(() => {
        if (initialData) {
            setFormData({
                ...initialData,
                startTime: formatDateForInput(initialData.startTime),
                endTime: formatDateForInput(initialData.endTime)
            });
        }
    }, [initialData]);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const validate = () => {
        const errs = {};
        const today = new Date().setHours(0, 0, 0, 0);

        if (!formData.title) errs.title = "Title is required";

        if (!formData.startTime) {
            errs.startTime = "Start time is required";
        } else if (new Date(formData.startTime) <= today) {
            errs.startTime = "Start time must be in the future";
        }

        if (!formData.endTime) {
            errs.endTime = "End time is required";
        } else if (formData.startTime && new Date(formData.endTime) < new Date(formData.startTime).getTime() + (24 * 60 * 60 * 1000)) {
            errs.endTime = "End time must be at least 1 day after start time";
        }

        if (!formData.discountAmount || formData.discountAmount <= 10000) {
            errs.discountAmount = "Discount must be > 10,000 VND";
        }

        setErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validate()) return;

        try {
            if (formData.id) {
                await updatePromotion(formData);
                alert("Promotion updated successfully!");
            } else {
                await createPromotion(formData);
                alert("Promotion created successfully!");
            }
            onSuccess();
        } catch (err) { alert("Operation failed!"); }
    };

    return (
        <div style={{ padding: '20px', maxWidth: '500px' }}>
            <h3>{formData.id ? 'Edit Promotion' : 'Create New Promotion'}</h3>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <label>Title*:</label><br/>
                    <input type="text" name="title" value={formData.title} onChange={handleChange} style={{ width: '100%' }} />
                    {errors.title && <small style={{ color: 'red' }}>{errors.title}</small>}
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Start Time*:</label><br/>
                    <input type="date" name="startTime" value={formData.startTime} onChange={handleChange} style={{ width: '100%' }} />
                    {errors.startTime && <small style={{ color: 'red' }}>{errors.startTime}</small>}
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>End Time*:</label><br/>
                    <input type="date" name="endTime" value={formData.endTime} onChange={handleChange} style={{ width: '100%' }} />
                    {errors.endTime && <small style={{ color: 'red' }}>{errors.endTime}</small>}
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Discount Amount*:</label><br/>
                    <input type="number" name="discountAmount" value={formData.discountAmount} onChange={handleChange} style={{ width: '100%' }} />
                    {errors.discountAmount && <small style={{ color: 'red' }}>{errors.discountAmount}</small>}
                </div>
                <div style={{ marginBottom: '10px' }}>
                    <label>Details:</label><br/>
                    <textarea name="details" value={formData.details} onChange={handleChange} style={{ width: '100%', height: '80px' }} />
                </div>
                <div style={{ marginTop: '15px' }}>
                    <button type="submit" style={{ background: '#007bff', color: '#fff', border: 'none', padding: '8px 20px', borderRadius: '4px', cursor: 'pointer' }}>
                        {formData.id ? 'Update' : 'Save'}
                    </button>
                    <button type="button" onClick={onBack} style={{ marginLeft: '10px', padding: '8px 20px', cursor: 'pointer' }}>Back</button>
                </div>
            </form>
        </div>
    );
};

export default PromotionForm;