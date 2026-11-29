'use client';

import { AuthFormCard } from '@/components/account/AuthFormCard';
import { OrderHistoryList } from '@/components/account/OrderHistoryList';
import { NoticeBanner } from '@/components/ui/NoticeBanner';
import { PageIntro } from '@/components/ui/PageIntro';
import { useAccountPage } from '@/hooks/account/useAccountPage';

export function AccountView() {
  const {
    user,
    mode,
    isRegisterMode,
    error,
    busy,
    orders,
    loadingOrders,
    handleAuthSubmit,
    handleLogout,
    toggleAuthMode,
  } = useAccountPage();

  return (
    <section className="mx-auto max-w-[930px] px-[6%] py-10 md:px-[7%] md:py-12 lg:py-[70px]">
      <PageIntro
        eyebrow="YOUR OWN LITTLE CORNER"
        title={user ? `Hello, ${user.name}.` : 'Welcome back.'}
        description={
          user
            ? 'A little history of your happy choices.'
            : 'Good things are waiting for you.'
        }
      />

      {error && (
        <p
          role="alert"
          className="my-4 rounded-[4px] border border-[#e6b8a9] bg-[#fbe8e3] p-[13px] text-[12px] text-[#8c3323]"
        >
          {error}
        </p>
      )}

      {user ? (
        <>
          <button
            type="button"
            onClick={() => void handleLogout()}
            className="border-0 border-b border-current bg-transparent p-0 text-[11px] text-muted hover:text-ink"
          >
            Sign out
          </button>

          <h2 className="mt-10 text-[30px] font-medium tracking-[-0.05em]">
            Your demo orders
          </h2>

          <OrderHistoryList orders={orders} loading={loadingOrders} />
        </>
      ) : (
        <>
          {mode !== 'database' && (
            <NoticeBanner>
              Preview mode: account registration and sign-in require a connected
              MySQL/TiDB database. No account will be created without it.
            </NoticeBanner>
          )}
          <AuthFormCard
            mode={mode}
            isRegisterMode={isRegisterMode}
            busy={busy}
            onSubmit={handleAuthSubmit}
            onToggleMode={toggleAuthMode}
          />
        </>
      )}
    </section>
  );
}
