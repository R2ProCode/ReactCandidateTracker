import React, { useEffect, useState } from "react";
import axios from 'axios';
import { useNavigate } from "react-router-dom";
import { useStatusCounts } from "../StatusCountsContext";

const AddCandidate = () => {

    const navigate = useNavigate();

    const {loadStatusCounts} = useStatusCounts();

    const [firstName, setFirstName] = useState('');
    const [lastName, setLastName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [notes, setNotes] = useState('');

    const [isSubmitting, setIsSubmitting] = useState(false);

    const onSubmitClick = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        await axios.post('/api/candidates/add', {
            firstName,
            lastName,
            email,
            phoneNumber,
            notes,
            status: 'Pending'
        });

        setIsSubmitting(false);
        await loadStatusCounts();
        navigate('/');

    };

    return (
        <div className="container" style={{ marginTop: 80 }}>
            <div className="row" style={{ marginTop: 20 }}>
                <div className="col-md-6 offset-md-3">
                    <div className="card card-body bg-light">
                        <h4>Add Candidate</h4>
                        <form onSubmit={onSubmitClick}>
                            <input
                                type="text"
                                value={firstName}
                                onChange={(e) => setFirstName(e.target.value)}
                                placeholder="First Name"
                                className="form-control"
                            />
                            <br />
                            <input
                                type="text"
                                value={lastName}
                                onChange={(e) => setLastName(e.target.value)}
                                placeholder="Last Name"
                                className="form-control"
                            />
                            <br />
                            <input
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email"
                                className="form-control"
                            />
                            <br />
                            <input
                                type="text"
                                value={phoneNumber}
                                onChange={(e) => setPhoneNumber(e.target.value)}
                                placeholder="Phone Number"
                                className="form-control"
                            />
                            <br />
                            <textarea
                                rows={5}
                                className="form-control"
                                name="notes"
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />
                            <br />
                            <button className="btn btn-primary"
                                //onClick={onSubmitClick}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Submitting...' : 'Submit'}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </div>

    );
}

export default AddCandidate;