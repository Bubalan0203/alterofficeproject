import React, { useEffect, useState } from 'react';
import axios from 'axios';

const ViewEvents = () => {
    const [events, setEvents] = useState([]);
    const [error, setError] = useState(null);

    const getdata = async () => {
        try {
            const response = await axios.get('https://beta-api.itwcrm.com/event/web/list', {
                headers: {
                    'x-authorization-token': "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NTAsInVzZXJfaWQiOjUwLCJ1c2VyRW1haWwiOiJ0YW9hcHB0ZXN0QGdtYWlsLmNvbSIsInVzZXJOYW1lIjoiQWx0ZXIgT2ZmaWNlIiwiZGV2aWNlSWQiOiIiLCJyb2xlcyI6WyJBRE1JTiIsIlBMQU5ORVIiXSwiaWF0IjoxNzU3NjY1NTA2fQ.dlGdtxloobIOG9__M5mfY8uqi1QeGKKVjPF13Xal_i0"
                }
            });
            setEvents(response.data.data.events);
        } catch (err) {
            console.error("Transaction failed", err);
            setError(err.response ? err.response.data : "An error occurred");
        }
    };

    useEffect(() => {
        getdata();
    }, []);

    return (
        <div style={{ padding: '10px', fontFamily: 'Arial, sans-serif' }}>
            <h2 style={{ fontSize: '18px' }}>Events List</h2>
            {error && <div style={{ color: 'red', fontSize: '14px' }}>Error: {JSON.stringify(error)}</div>}
            <div style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(3, 1fr)',
                gap: '15px'
            }}>
                {events.map((event) => (
                    <div key={event.eventId} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '4px' }}>
                        <h3 style={{ margin: '5px 0', fontSize: '16px' }}>{event.eventName}</h3>
                        <p style={{ margin: '2px 0', fontSize: '14px' }}>
                            <strong>Start:</strong> {new Date(event.eventStartDate).toLocaleDateString()}
                        </p>
                        <p style={{ margin: '2px 0', fontSize: '14px' }}>
                            <strong>End:</strong> {new Date(event.eventEndDate).toLocaleDateString()}
                        </p>
                        <p style={{ margin: '2px 0', fontSize: '14px' }}>
                            <strong>Type:</strong> {event.eventType || 'N/A'}
                        </p>
                        <p style={{ margin: '2px 0', fontSize: '14px' }}>
                            <strong>Inventories:</strong> {event.noOfInventories || 'N/A'}
                        </p>
                        {event.posters?.[0]?.link && (
                            <img 
                                src={event.posters[0].link} 
                                alt={event.eventName} 
                                style={{ width: '100%', height: 'auto', marginTop: '5px' }}
                            />
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ViewEvents;
