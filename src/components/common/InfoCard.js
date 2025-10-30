import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import classNames from 'classnames';
const baseBodyClass = 'grid gap-4 text-sm text-neutral-600 sm:grid-cols-2 sm:gap-6';
const InfoCard = ({ title, description, action, footer, bodyClassName, children }) => {
    return (_jsxs("section", { className: "flex flex-col gap-6 rounded-3xl border border-neutral-200 bg-white p-6 shadow-card", children: [_jsxs("header", { className: "flex flex-col gap-3 md:flex-row md:items-start md:justify-between", children: [_jsxs("div", { className: "space-y-1", children: [_jsx("h2", { className: "text-lg font-semibold text-neutral-900", children: title }), description ? _jsx("p", { className: "text-sm text-neutral-500", children: description }) : null] }), action ? (_jsx("div", { className: "flex flex-wrap items-center gap-2 md:justify-end", children: action })) : null] }), _jsx("div", { className: classNames(baseBodyClass, bodyClassName), children: children }), footer ? _jsx("footer", { className: "border-t border-neutral-200 pt-4 text-sm", children: footer }) : null] }));
};
export default InfoCard;
