import { OrderCard } from '@/components/account/OrderCard';
import { NoticeBanner } from '@/components/ui/NoticeBanner';
import type { OrderRecord } from '@/types/domain';

interface OrderHistoryListProps {
  orders: readonly OrderRecord[];
  loading: boolean;
}

export function OrderHistoryList({ orders, loading }: OrderHistoryListProps) {
  if (loading) {
    return <p className="text-muted">Loading orders…</p>;
  }

  if (orders.length === 0) {
    return <NoticeBanner>No demo orders yet.</NoticeBanner>;
  }

  return (
    <>
      {orders.map((order) => (
        <OrderCard key={order.id} order={order} />
      ))}
    </>
  );
}
