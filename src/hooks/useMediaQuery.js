import { useEffect, useState } from 'react';
const useMediaQuery = (query) => {
    const [matches, setMatches] = useState(() => {
        if (typeof window === 'undefined') {
            return false;
        }
        return window.matchMedia(query).matches;
    });
    useEffect(() => {
        const mediaQuery = window.matchMedia(query);
        const handleChange = (event) => {
            setMatches(event.matches);
        };
        mediaQuery.addEventListener('change', handleChange);
        setMatches(mediaQuery.matches);
        return () => mediaQuery.removeEventListener('change', handleChange);
    }, [query]);
    return matches;
};
export default useMediaQuery;
