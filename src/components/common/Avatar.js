import { jsx as _jsx } from "react/jsx-runtime";
const sizeClasses = {
    sm: 'h-8 w-8 text-sm',
    md: 'h-10 w-10 text-base',
    lg: 'h-14 w-14 text-lg'
};
const Avatar = ({ name, initials, size = 'md' }) => {
    const label = initials ?? name?.slice(0, 2).toUpperCase() ?? '?';
    return (_jsx("div", { className: `flex items-center justify-center rounded-full bg-primary-500 font-semibold text-white ${sizeClasses[size]}`, "aria-label": name ?? 'Avatar do usuário', children: label }));
};
export default Avatar;
