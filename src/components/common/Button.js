import { jsx as _jsx } from "react/jsx-runtime";
import classNames from 'classnames';
const variantClasses = {
    primary: 'btn-primary',
    secondary: 'btn-secondary',
    ghost: 'btn-ghost',
    'outline-danger': 'btn-outline-danger'
};
const Button = ({ variant = 'primary', fullWidth = false, className, children, type = 'button', ...props }) => {
    return (_jsx("button", { type: type, className: classNames(variantClasses[variant], fullWidth && 'w-full', className), ...props, children: children }));
};
export default Button;
