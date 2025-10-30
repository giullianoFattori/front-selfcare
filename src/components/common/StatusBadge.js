import { jsx as _jsx } from "react/jsx-runtime";
import classNames from 'classnames';
const toneStyles = {
    success: 'bg-green-100 text-green-700 border-green-200',
    warning: 'bg-amber-100 text-amber-700 border-amber-200',
    info: 'bg-primary-50 text-primary-700 border-primary-200'
};
const StatusBadge = ({ tone = 'info', children }) => {
    return (_jsx("span", { className: classNames('inline-flex rounded-full border px-3 py-1 text-xs font-medium', toneStyles[tone]), children: children }));
};
export default StatusBadge;
