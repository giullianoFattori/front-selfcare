import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Navigation from './Navigation';
const AppLayout = () => {
    return (_jsxs("div", { className: "min-h-screen bg-neutral-100 text-neutral-900", children: [_jsx(Header, {}), _jsxs("div", { className: "mx-auto flex w-full max-w-[72rem] flex-1 flex-col gap-6 px-4 pb-12 pt-8 sm:px-6 lg:grid lg:grid-cols-[minmax(16rem,18rem)_1fr] lg:items-start lg:gap-10 xl:px-8", children: [_jsx(Navigation, {}), _jsx("main", { className: "flex-1", children: _jsx("div", { className: "flex flex-col gap-6 lg:gap-8", children: _jsx(Outlet, {}) }) })] })] }));
};
export default AppLayout;
