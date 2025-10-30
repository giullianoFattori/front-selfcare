import { jsx as _jsx } from "react/jsx-runtime";
import { useMemo } from 'react';
import { ThemeContext } from '@config/theme';
const defaultTheme = 'light';
const ThemeProvider = ({ children }) => {
    const value = useMemo(() => ({
        theme: defaultTheme
    }), []);
    return _jsx(ThemeContext.Provider, { value: value, children: children });
};
export default ThemeProvider;
