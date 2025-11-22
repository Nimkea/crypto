import { protectPage } from "@/lib/auth";
import { getTransactions } from "@/lib/data";
import { PageHeader, PageHeaderHeading, PageHeaderDescription } from "@/components/page-header";
import { HistoryTable } from "@/components/history-table";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default async function HistoryPage() {
  const session = await protectPage();
  const transactions = await getTransactions(session.userId);

  return (
    <div className="container mx-auto py-8">
      <PageHeader>
        <PageHeaderHeading>Transaction History</PageHeaderHeading>
        <PageHeaderDescription>
          A record of all your past trades and transactions.
        </PageHeaderDescription>
      </PageHeader>
      
      <div className="mt-8">
        <Card>
            <CardHeader>
                <CardTitle>All Transactions</CardTitle>
            </CardHeader>
            <CardContent>
                <HistoryTable data={transactions} />
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
