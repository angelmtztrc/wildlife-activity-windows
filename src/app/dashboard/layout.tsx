import { DashboardHeader } from '@/components';

type DashboardLayoutProps = {
  children: React.ReactNode;
};

const DashboardLayout = ({ children }: DashboardLayoutProps) => {
  return (
    <>
      <DashboardHeader />
      <main>{children}</main>
    </>
  );
};

export default DashboardLayout;
