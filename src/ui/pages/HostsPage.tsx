import useHosts from '../../hooks/useHosts';
import { Box, CircularProgress } from '@mui/material';
import HostGrid from '../components/host/HostGrid';

const HostsPage = () => {
    const { hosts, loading } = useHosts();

    return (
        <Box>
            {loading && (
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                    <CircularProgress/>
                </Box>
            )}
            {!loading && <HostGrid hosts={hosts}/>}
        </Box>
    );
};

export default HostsPage;