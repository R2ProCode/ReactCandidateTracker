import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useParams } from "react-router-dom";
import { useStatusCounts } from '../StatusCountsContext';

const Details = () => {

    const [candidate, setCandidate] = useState();
    const [showButtons, setShowButtons] = useState(true);
    const { id } = useParams();
    const { loadStatusCounts } = useStatusCounts();

    useEffect(() => {
        const getCandidate = async () => {
            const { data } = await axios.get(`/api/candidates/get?id=${id}`);
            setCandidate(data);
            setShowButtons(data.status === 'Pending')
        };
        getCandidate();
    }, []);

    const onButtonClick = async (newStatus) => {
        const updatedCandidate = { ...candidate, status: newStatus };
        await axios.post('/api/candidates/updatestatus', updatedCandidate);

        setCandidate(updatedCandidate);
        setShowButtons(false);
        loadStatusCounts();
    }
    
    if (!candidate) {
        return (
            <div className="container" style={{ marginTop: 80 }}>
                <div className="d-flex flex-column justify-content-center align-items-center" style={{ minHeight: 400 }}>
                    <div className="spinner-border text-dark" role="status">
                        <span className="visually-hidden">Loading...</span>
                    </div>
                    <h4 className="mt-3">Loading details...</h4>
                </div>
            </div>
        );
    }

    return (
        <div className="container" style={{ marginTop: 80 }}>
            <div className="row">
                <div className="col-md-6 offset-md-3">
                    <div className="card card-body bg-light">
                        <h4>Name: {candidate.firstName} {candidate.lastName}</h4>
                        <h4>Email: {candidate.email}</h4>
                        <h4>Phone: {candidate.phoneNumber}</h4>
                        <h4>Status: {candidate.status}</h4>
                        <h4>Notes:</h4>
                        <p>{candidate.notes}</p>
                        {showButtons &&
                            <div>
                                <button className="btn btn-primary" onClick={() => onButtonClick('Confirmed')}>Confirm</button>
                                <button className="btn btn-danger" onClick={() => onButtonClick('Refused')}>Refuse</button>
                            </div>}
                    </div>
                </div>
            </div>
        </div>

    )
}

export default Details