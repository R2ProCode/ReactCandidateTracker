import { createContext, useState, useEffect, useContext } from "react";
import axios from "axios";

const StatusCountsContext = createContext();

const StatusCountsContextComponent = (props) => {

    const [pendingCount, setPendingCount] = useState(0);
    const [confirmedCount, setConfirmedCount] = useState(0);
    const [refusedCount, setRefusedCount] = useState(0);

    const loadStatusCounts = async () => {
        const { data } = await axios.get('/api/candidates/getcounts');
        setPendingCount(data.pendingCount);
        setConfirmedCount(data.confirmedCount);
        setRefusedCount(data.refusedCount);
    }

    useEffect(() => {
        loadStatusCounts();
    }, [])

    const statusCounts = {
        pendingCount,
        confirmedCount,
        refusedCount,
        loadStatusCounts
    }

    return (
        <StatusCountsContext.Provider value={statusCounts}>
            {props.children}
        </StatusCountsContext.Provider>
    )
}

const useStatusCounts = () => {
    return useContext(StatusCountsContext);
}

export { useStatusCounts };

export default StatusCountsContextComponent;