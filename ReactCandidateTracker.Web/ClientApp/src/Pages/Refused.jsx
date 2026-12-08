import React, { useEffect, useState } from "react";
import axios from 'axios';

const Refused = () => {

    const [refusedCandidates, setRefusedCandidates] = useState([]);
    const [showNotes, setShowNotes] = useState(true);

    useEffect(() => {
        const getRefused = async () => {
            const { data } = await axios.get('/api/candidates/refused');
            setRefusedCandidates(data);
        }
        getRefused();
    }, []);

    return (
        <div className="container" style={{ marginTop: 80 }}>
            <div>
                <h1>Refused</h1>
                <div>
                    <button className="btn btn-success" onClick={() => setShowNotes(!showNotes)}>
                        Toggle Notes
                    </button>
                    <table className="table table-hover table-striped table-bordered table-hover">
                        <thead>
                            <tr>
                                <th>First Name</th>
                                <th>Last Name</th>
                                <th>Phone</th>
                                <th>Email</th>
                                {showNotes && <th>Notes</th>}
                            </tr>
                        </thead>
                        <tbody>
                            {refusedCandidates.map((candidate) => (
                                <tr key={candidate.id}>
                                    <td>{candidate.firstName}</td>
                                    <td>{candidate.lastName}</td>
                                    <td>{candidate.phoneNumber}</td>
                                    <td>{candidate.email}</td>
                                    {showNotes && <td>{candidate.notes}</td>}
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}

export default Refused;