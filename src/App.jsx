import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext';
import Layout from './components/Layout';
import Overview from './pages/Overview';
import Accounts from './pages/Accounts';
import Transfers from './pages/Transfers';
import Investments from './pages/Investments';
import BillPayments from './pages/BillPayments';
import Settings from './pages/Settings';

function App() {
    return (
        <ThemeProvider>
            <Router>
                <Layout>
                    <Routes>
                        <Route path="/" element={<Overview />} />
                        <Route path="/accounts" element={<Accounts />} />
                        <Route path="/transfers" element={<Transfers />} />
                        <Route path="/investments" element={<Investments />} />
                        <Route path="/payments" element={<BillPayments />} />
                        <Route path="/settings" element={<Settings />} />
                    </Routes>
                </Layout>
            </Router>
        </ThemeProvider>
    );
}

export default App;
