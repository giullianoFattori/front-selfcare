import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import AccountOverview from '@features/account/components/AccountOverview';
import SecurityHighlights from '@features/security/components/SecurityHighlights';
const DashboardPage = () => {
    return (_jsxs("div", { className: "grid gap-6", children: [_jsx(AccountOverview, {}), _jsx(SecurityHighlights, {})] }));
};
export default DashboardPage;
