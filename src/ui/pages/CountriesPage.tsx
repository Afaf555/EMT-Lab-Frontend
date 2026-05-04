import useCountries from '../../hooks/useCountries';
import { Box, CircularProgress } from '@mui/material';
import CountryGrid from '../components/country/CountryGrid';

const CountriesPage = () => {
    const { countries, loading } = useCountries();

    return (
        <Box>
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <CircularProgress/>
                </Box>
            )}
            {!loading && <CountryGrid countries={countries}/>}
        </Box>
    );
};

export default CountriesPage;