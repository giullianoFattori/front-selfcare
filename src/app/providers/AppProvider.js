import { jsx as _jsx } from "react/jsx-runtime";
import ThemeProvider from './ThemeProvider';
const AppProvider = ({ children }) => {
    return (_jsx(ThemeProvider, { children: children }));
};
export default AppProvider;
