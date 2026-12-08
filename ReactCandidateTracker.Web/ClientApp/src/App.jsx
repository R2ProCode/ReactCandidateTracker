import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './Pages/Home';
import AddCandidate from './Pages/AddCandidate';
import Pending from './Pages/Pending';
import Confirmed from './Pages/Confirmed';
import Refused from './Pages/Refused';
import Details from './Pages/Details';
import StatusCountsContextComponent from './StatusCountsContext';

const App = () => {
    return (
        <StatusCountsContextComponent>
            <Layout>
                <Routes>
                    <Route path='/' element={<Home />} />
                    <Route path='/addcandidate' element={<AddCandidate />} />
                    <Route path='/pending' element={<Pending />} />
                    <Route path='/confirmed' element={<Confirmed />} />
                    <Route path='/refused' element={<Refused />} />
                    <Route path='/pending/details/:id' element={<Details />} />
                </Routes>
            </Layout>
        </StatusCountsContextComponent>
    );
}

export default App;
