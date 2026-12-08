import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link } from "react-router-dom";

const Pending = () => {

    const [pendingCandidates, setPendingCandidates] = useState([]);

    useEffect(() => {
        const getPending = async () => {
            const { data } = await axios.get('/api/candidates/pending');
            setPendingCandidates(data);
        };
        getPending();
    }, []);

    return (
        <div className="container" style={{ marginTop: 80 }}>
            <table className="table table-hover table-striped table-bordered">
                <thead>
                    <tr>
                        <th />
                        <th>First Name</th>
                        <th>Last Name</th>
                        <th>Phone</th>
                        <th>Email</th>
                    </tr>
                </thead>
                <tbody>
                    {pendingCandidates.map((candidate) => (
                        <tr key={candidate.id}>
                            <td>
                                <Link to={`/pending/details/${candidate.id}`}>View Details</Link>
                            </td>
                            <td>{candidate.firstName}</td>
                            <td>{candidate.lastName}</td>
                            <td>{candidate.phoneNumber}</td>
                            <td>{candidate.email}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

    )
}

export default Pending;