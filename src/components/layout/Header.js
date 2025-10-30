import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import Avatar from '@components/common/Avatar';
import Logo from '@components/common/Logo';
const Header = () => {
    return (_jsx("header", { className: "border-b border-neutral-200 bg-white/90 backdrop-blur supports-[backdrop-filter]:bg-white/60", children: _jsxs("div", { className: "mx-auto flex w-full max-w-[72rem] items-center justify-between px-4 py-4 sm:px-6 lg:px-8", children: [_jsx(Logo, {}), _jsxs("div", { className: "flex items-center gap-4", children: [_jsxs("div", { className: "hidden text-sm font-medium text-neutral-600 sm:flex sm:flex-col sm:items-end", children: [_jsx("span", { children: "Maria Oliveira" }), _jsx("span", { className: "text-xs text-neutral-400", children: "maria.oliveira@example.com" })] }), _jsx(Avatar, { initials: "MO" })] })] }) }));
};
export default Header;
