import React, { useState, useEffect } from 'react';
import axios from 'axios';

const AddEvents = () => {
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(false);

    // State for input fields
    const [name, setName] = useState('');
    const [type, setType] = useState('');
    const [startDate, setStartDate] = useState('');
    const [endDate, setEndDate] = useState('');
    const [inventoryName, setInventoryName] = useState('');
    const [inventoryOwnerId, setInventoryOwnerId] = useState('');

    const senddata = async () => {
        setLoading(true);
        setError(null);
        setSuccess(false);

        try {
            const response = await axios.post(
                ' https://beta-api.itwcrm.com/admin/events',
                {
                    events: [{
                        name: name,
                        type: type,
                        startDate: "2025-09-13T23:59:00.000Z",
                        endDate: "2025-09-19T23:59:00.000Z",
                        closeByDate: "2025-09-19T23:59:00.000Z",
                        locations: [],
                        description: "",
                        inventories: [{
                            id: 56,
                            projectOwnerUserIds: [6],
                            blockedIndustryIdsToAdd: [],
                            blockedIndustryIdsToRemove: [],
                            blockedIndustryIds: [],
                            smeUserIds: []
                        }],
                        links: null
                    }]
                },
                // {
//     "events": [{
//         "name": "SddFss SDF DSF",
//         "type": "CRICKET",
//         "startDate": "2025-09-13T23:59:00.000Z",
//         "endDate": "2025-09-23T23:59:00.000Z",
//         "closeByDate": "2025-09-23T23:59:00.000Z",
//         "locations": [],
//         "description": "",
//         "inventories": [{
//             "id": 56,
//             "projectOwnerUserIds": [6],
//             "blockedIndustryIdsToAdd": [],
//             "blockedIndustryIdsToRemove": [],
//             "blockedIndustryIds": [],
//             "smeUserIds": []
//         }],
//         "links": null
//     }]
// }
//                 ,
                {
                    headers: {
                        'x-authorization-token': "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NSwidXNlcl9pZCI6NSwidXNlckVtYWlsIjoiYmVhc3RAdGhlYWx0ZXJvZmZpY2UuY29tIiwidXNlck5hbWUiOiJBcnRodXIgQmVhc3R5IiwiZGV2aWNlSWQiOiIiLCJyb2xlcyI6WyJUTyIsIkFETUlOIiwiQk8iLCJQTyJdLCJpYXQiOjE3NTc2NjUzODJ9.JLQhO3Z0E-Ts-aqP0BSbRs0CULnJX7noSL6TyuplY04"
                    }
                }
            );

            console.log("Event added successfully:", response.data);
            setSuccess(true);
        } catch (err) {
            console.error("Transaction failed", err);
            setError("Failed to add event");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div style={{ maxWidth: "400px", margin: "0 auto" }}>
            <h2>Add Event</h2>

            <input
                type="text"
                placeholder="Event Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <input
                type="text"
                placeholder="Event Type"
                value={type}
                onChange={(e) => setType(e.target.value)}
                style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <input
                type="date"
                placeholder="Start Date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <input
                type="date"
                placeholder="End Date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <input
                type="text"
                placeholder="Inventory Name"
                value={inventoryName}
                onChange={(e) => setInventoryName(e.target.value)}
                style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />
            <input
                type="text"
                placeholder="Inventory Project Owner ID"
                value={inventoryOwnerId}
                onChange={(e) => setInventoryOwnerId(e.target.value)}
                style={{ width: "100%", padding: "8px", marginBottom: "10px" }}
            />

            <button
                onClick={senddata}
                disabled={loading}
                style={{ width: "100%", padding: "10px" }}
            >
                {loading ? "Adding..." : "Add Event"}
            </button>

            {error && <div style={{ color: "red", marginTop: "10px" }}>{error}</div>}
            {success && <div style={{ color: "green", marginTop: "10px" }}>Event added successfully!</div>}
        </div>
    );
};

export default AddEvents;
