import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import classNames from 'classnames';
const DataItem = ({ label, value, helperText, className }) => {
    return (_jsxs("div", { className: classNames('flex flex-col gap-1 rounded-2xl bg-neutral-100/60 p-4', className), children: [_jsx("span", { className: "text-xs font-medium uppercase tracking-wide text-neutral-500", children: label }), _jsx("div", { className: "text-base font-semibold text-neutral-900", children: value }), helperText ? _jsx("span", { className: "text-xs text-neutral-400", children: helperText }) : null] }));
};
export default DataItem;
