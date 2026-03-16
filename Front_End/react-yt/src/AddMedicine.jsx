import React, { useState } from "react";

const initialFormState = {
    medicineName: "",
    brandName: "",
    category: "",
    dosage: "",
    form: "",
    quantity: "",
    price: "",
    expiryDate: "",
    manufacturingDate: "",
    manufacturer: "",
    description: "",
    prescriptionRequired: false,
};

export default function AddMedicine() {
    const [formData, setFormData] = useState(initialFormState);
    const [currentId, setCurrentId] = useState("");
    const [searchId, setSearchId] = useState("");

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData({
            ...formData,
            [name]: type === "checkbox" ? checked : value,
        });
    };

    const formatDate = (dateString) => {
        if (!dateString) return "";
        return new Date(dateString).toISOString().split('T')[0];
    };

    const handleSearch = async () => {
        if (!searchId) return alert("Please enter an ID to search.");
        try {
            const response = await fetch(`http://localhost:5000/api/medicines/${searchId}`);
            if (response.ok) {
                const data = await response.json();
                setFormData({
                    medicineName: data.medicineName || "",
                    brandName: data.brandName || "",
                    category: data.category || "",
                    dosage: data.dosage || "",
                    form: data.form || "",
                    quantity: data.quantity || "",
                    price: data.price || "",
                    expiryDate: formatDate(data.expiryDate),
                    manufacturingDate: formatDate(data.manufacturingDate),
                    manufacturer: data.manufacturer || "",
                    description: data.description || "",
                    prescriptionRequired: data.prescriptionRequired || false,
                });
                setCurrentId(data._id);
            } else {
                alert("Medicine not found!");
            }
        } catch (error) {
            console.error("Error searching:", error);
            alert("Error connecting to the server.");
        }
    };

    const handleClear = () => {
        setFormData(initialFormState);
        setCurrentId("");
        setSearchId("");
    };

    const validateForm = () => document.getElementById("medicineForm")?.reportValidity();

    const handleSave = async () => {
        if (!validateForm()) return;

        try {
            const response = await fetch("http://localhost:5000/api/medicines", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                const data = await response.json();
                alert("Medicine entry saved successfully!");
                setCurrentId(data._id);
                setSearchId(data._id);
            } else {
                const errorData = await response.json();
                alert(`Error: ${errorData.message || 'Failed to add medicine'}`);
            }
        } catch (error) {
            console.error("Error submitting medicine:", error);
            alert("An error occurred. Check the console.");
        }
    };

    const handleUpdate = async () => {
        if (!currentId) return alert("No medicine selected for update!");
        if (!validateForm()) return;

        try {
            const response = await fetch(`http://localhost:5000/api/medicines/${currentId}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData)
            });

            if (response.ok) {
                alert("Medicine entry updated successfully!");
            } else {
                const errorData = await response.json();
                alert(`Error: ${errorData.message || 'Failed to update medicine'}`);
            }
        } catch (error) {
            console.error("Error updating medicine:", error);
            alert("An error occurred. Check the console.");
        }
    };

    const handleDelete = async () => {
        if (!currentId) return alert("No medicine selected to delete!");
        const confirmDelete = window.confirm("Are you sure you want to delete this medicine?");
        if (!confirmDelete) return;

        try {
            const response = await fetch(`http://localhost:5000/api/medicines/${currentId}`, {
                method: "DELETE",
            });

            if (response.ok) {
                alert("Medicine deleted successfully!");
                handleClear();
            } else {
                const errorData = await response.json();
                alert(`Error: ${errorData.message || 'Failed to delete medicine'}`);
            }
        } catch (error) {
            console.error("Error deleting medicine:", error);
            alert("An error occurred. Check the console.");
        }
    };

    return (
        <div className="max-w-3xl mx-auto bg-white p-8 rounded-lg shadow-lg mt-10 mb-10">
            <h1 className="text-2xl font-bold mb-6 text-gray-800">Medicine Entry Form</h1>

            <div className="mb-6 flex space-x-2">
                <input 
                    type="text" 
                    placeholder="Search Medicine by ID"
                    value={searchId}
                    onChange={(e) => setSearchId(e.target.value)}
                    className="border border-gray-300 rounded px-3 py-2 flex-grow focus:outline-none focus:ring-2 focus:ring-indigo-400"
                />
                <button type="button" onClick={handleSearch} className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 font-semibold shadow">Search</button>
            </div>

            {currentId && (
                <div className="mb-4 p-3 bg-blue-50 text-blue-700 rounded border border-blue-200">
                    Currently Editing Medicine ID: <strong>{currentId}</strong>
                </div>
            )}

            <form id="medicineForm" className="space-y-4">
                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Medicine Name</label>
                    <input
                        type="text"
                        name="medicineName"
                        value={formData.medicineName}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        placeholder="Enter medicine name"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Brand Name</label>
                    <input
                        type="text"
                        name="brandName"
                        value={formData.brandName}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        placeholder="Enter brand name"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Category / Type</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Tablet">Tablet</option>
                        <option value="Syrup">Syrup</option>
                        <option value="Capsule">Capsule</option>
                        <option value="Injection">Injection</option>
                    </select>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Dosage</label>
                        <input
                            type="text"
                            name="dosage"
                            value={formData.dosage}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            placeholder="e.g., 500mg, 10ml"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Form</label>
                        <input
                            type="text"
                            name="form"
                            value={formData.form}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            placeholder="e.g., Tablet, Capsule"
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Quantity / Stock</label>
                        <input
                            type="number"
                            name="quantity"
                            value={formData.quantity}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            placeholder="Enter quantity"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Price (Unit)</label>
                        <input
                            type="number"
                            name="price"
                            value={formData.price}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            placeholder="Enter unit price"
                            required
                        />
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Expiry Date</label>
                        <input
                            type="date"
                            name="expiryDate"
                            value={formData.expiryDate}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-gray-700 font-semibold mb-1">Manufacturing Date</label>
                        <input
                            type="date"
                            name="manufacturingDate"
                            value={formData.manufacturingDate}
                            onChange={handleChange}
                            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Manufacturer</label>
                    <input
                        type="text"
                        name="manufacturer"
                        value={formData.manufacturer}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        placeholder="Enter manufacturer name"
                        required
                    />
                </div>

                <div>
                    <label className="block text-gray-700 font-semibold mb-1">Description / Notes</label>
                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                        placeholder="Optional notes"
                        rows="3"
                    />
                </div>

                <div className="flex items-center space-x-3">
                    <input
                        type="checkbox"
                        name="prescriptionRequired"
                        checked={formData.prescriptionRequired}
                        onChange={handleChange}
                        className="w-5 h-5 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500"
                    />
                    <label className="text-gray-700 font-semibold">Prescription Required</label>
                </div>

                <div className="flex space-x-3 mt-6">
                    {!currentId ? (
                        <button
                            type="button"
                            onClick={handleSave}
                            className="flex-1 bg-green-600 text-white font-semibold py-2 rounded hover:bg-green-700 transition-colors shadow"
                        >
                            Save
                        </button>
                    ) : (
                        <button
                            type="button"
                            onClick={handleUpdate}
                            className="flex-1 bg-yellow-500 text-white font-semibold py-2 rounded hover:bg-yellow-600 transition-colors shadow"
                        >
                            Update
                        </button>
                    )}

                    <button
                        type="button"
                        onClick={handleDelete}
                        disabled={!currentId}
                        className="flex-1 bg-red-600 text-white font-semibold py-2 rounded hover:bg-red-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow"
                    >
                        Delete
                    </button>

                    <button
                        type="button"
                        onClick={handleClear}
                        className="flex-1 bg-gray-500 text-white font-semibold py-2 rounded hover:bg-gray-600 transition-colors shadow"
                    >
                        Clear
                    </button>
                </div>
            </form>
        </div>
    );
}

