import { BarChart } from '../components/ui/Chart';
import Container from '../components/ui/Container';
import { analyticsData } from '../data/dashboard';

export default function Analytics() {
  return (
    <div className="min-h-screen pt-20 sm:pt-24">
      <section className="border-b border-gray-100 bg-white pb-8 pt-8 dark:border-gray-800 dark:bg-gray-900">
        <Container>
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white sm:text-4xl">Analytics</h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">Platform-wide metrics and trends across all services.</p>
        </Container>
      </section>

      <section className="py-10 sm:py-14">
        <Container>
          <div className="grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">Healthcare Growth</h2>
              <BarChart
                data={analyticsData.healthcare}
                bars={['hospitals', 'doctors']}
                colors={['bg-civic-500', 'bg-green-400']}
                height="h-52"
              />
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-gray-100 pt-6 dark:border-gray-800">
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">24</div><div className="text-xs text-gray-500">Hospitals</div></div>
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">156</div><div className="text-xs text-gray-500">Doctors</div></div>
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">1.2k</div><div className="text-xs text-gray-500">Beds</div></div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">Flood Reports</h2>
              <BarChart
                data={analyticsData.floodReports}
                bars={['total', 'resolved']}
                colors={['bg-cyan-500', 'bg-green-400']}
                height="h-52"
              />
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-gray-100 pt-6 dark:border-gray-800">
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">47</div><div className="text-xs text-gray-500">Total</div></div>
                <div><div className="text-2xl font-bold text-green-600 dark:text-green-400">38</div><div className="text-xs text-gray-500">Resolved</div></div>
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">81%</div><div className="text-xs text-gray-500">Resolution</div></div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">Blood Requests</h2>
              <BarChart
                data={analyticsData.bloodRequests}
                bars={['requests', 'fulfilled']}
                colors={['bg-red-400', 'bg-green-400']}
                height="h-52"
              />
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-gray-100 pt-6 dark:border-gray-800">
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">40</div><div className="text-xs text-gray-500">This Month</div></div>
                <div><div className="text-2xl font-bold text-green-600 dark:text-green-400">32</div><div className="text-xs text-gray-500">Fulfilled</div></div>
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">80%</div><div className="text-xs text-gray-500">Fulfillment</div></div>
              </div>
            </div>

            <div className="rounded-2xl border border-gray-100 bg-white p-6 sm:p-8 dark:border-gray-800 dark:bg-gray-900">
              <h2 className="mb-6 text-xl font-bold text-gray-900 dark:text-white">Employment Growth</h2>
              <BarChart
                data={analyticsData.employment}
                bars={['jobs', 'companies']}
                colors={['bg-violet-500', 'bg-amber-400']}
                height="h-52"
              />
              <div className="mt-6 grid grid-cols-3 gap-4 border-t border-gray-100 pt-6 dark:border-gray-800">
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">156</div><div className="text-xs text-gray-500">Open Jobs</div></div>
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">89</div><div className="text-xs text-gray-500">Companies</div></div>
                <div><div className="text-2xl font-bold text-gray-900 dark:text-white">1.2k</div><div className="text-xs text-gray-500">Applicants</div></div>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
