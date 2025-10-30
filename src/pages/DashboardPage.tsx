import AccountOverview from '@features/account/components/AccountOverview';
import SecurityHighlights from '@features/security/components/SecurityHighlights';

const DashboardPage = (): JSX.Element => {
  return (
    <div className="grid gap-6">
      <AccountOverview />
      <SecurityHighlights />
    </div>
  );
};

export default DashboardPage;
