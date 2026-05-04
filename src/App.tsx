import {BrowserRouter, Route, Routes} from 'react-router';
import Layout from './ui/components/layout/Layout';
import HomePage from './ui/pages/HomePage';
import AccommodationsPage from './ui/pages/AccommodationsPage';
import AccommodationDetailsPage from './ui/pages/AccommodationDetailsPage';
import HostDetailsPage from './ui/pages/HostDetailsPage';
import CountryDetailsPage from './ui/pages/CountryDetailsPage';
import HostsPage from './ui/pages/HostsPage';
import CountriesPage from './ui/pages/CountriesPage';

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<Layout/>}>
                    <Route index element={<HomePage/>}/>
                    <Route path='accommodations' element={<AccommodationsPage/>}/>
                    <Route path='accommodations/:id' element={<AccommodationDetailsPage/>}/>
                    <Route path='hosts' element={<HostsPage/>}/>
                    <Route path='hosts/:id' element={<HostDetailsPage/>}/>
                    <Route path='countries' element={<CountriesPage/>}/>
                    <Route path='countries/:id' element={<CountryDetailsPage/>}/>

                </Route>
            </Routes>
        </BrowserRouter>
    );
}

export default App;