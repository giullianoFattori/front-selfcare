import { Outlet } from 'react-router-dom';

import Header from './Header';
import Navigation from './Navigation';

const AppLayout = (): JSX.Element => {
  return (
    <div className="min-h-screen bg-neutral-100 text-neutral-900">
      <Header />
      <div className="mx-auto flex w-full max-w-[72rem] flex-1 flex-col gap-6 px-4 pb-12 pt-8 sm:px-6 lg:grid lg:grid-cols-[minmax(16rem,18rem)_1fr] lg:items-start lg:gap-10 xl:px-8">
        <Navigation />
        <main className="flex-1">
          <div className="flex flex-col gap-6 lg:gap-8">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
