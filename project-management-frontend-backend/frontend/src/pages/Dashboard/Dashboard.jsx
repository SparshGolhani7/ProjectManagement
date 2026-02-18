import React from "react";

const Dashboard = () => {
  return (
    <div className="min-h-screen bg-gray=-100 p-4 sm:p-6">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
          <p className="text-sm text-gray-500">Welcome back, Ali 👋</p>
        </div>

        <div className="flex gap-2">
          <button className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow hover:bg-gray-50">
            Export
          </button>
          <button className="rounded-lg bg-black px-4 py-2 text-sm font-medium text-white shadow hover:bg-gray-900">
            + New Task
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Total Users</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">12,340</h2>
          <p className="mt-2 text-xs text-green-600">+12% this month</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Revenue</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">$34,900</h2>
          <p className="mt-2 text-xs text-green-600">+8% this month</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Orders</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">1,120</h2>
          <p className="mt-2 text-xs text-red-600">-3% this week</p>
        </div>

        <div className="rounded-xl bg-white p-5 shadow">
          <p className="text-sm text-gray-500">Pending Tasks</p>
          <h2 className="mt-2 text-2xl font-bold text-gray-900">18</h2>
          <p className="mt-2 text-xs text-gray-500">Need attention</p>
        </div>
      </div>

      {/* Main Section */}
      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        {/* Recent Orders Table */}
        <div className="rounded-xl bg-white p-5 shadow lg:col-span-2">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-bold text-gray-900">Recent Orders</h2>
            <button className="text-sm font-medium text-blue-600 hover:underline">
              View all
            </button>
          </div>

          <div className="mt-4 overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b text-gray-500">
                <tr>
                  <th className="py-3">Customer</th>
                  <th className="py-3">Status</th>
                  <th className="py-3">Amount</th>
                  <th className="py-3">Date</th>
                </tr>
              </thead>

              <tbody className="text-gray-700">
                {[
                  {
                    name: "John Smith",
                    status: "Paid",
                    amount: "$120",
                    date: "Jan 18, 2026",
                  },
                  {
                    name: "Ayesha Khan",
                    status: "Pending",
                    amount: "$340",
                    date: "Jan 17, 2026",
                  },
                  {
                    name: "Rahul Verma",
                    status: "Failed",
                    amount: "$80",
                    date: "Jan 16, 2026",
                  },
                  {
                    name: "Sara Ali",
                    status: "Paid",
                    amount: "$560",
                    date: "Jan 15, 2026",
                  },
                ].map((item, index) => (
                  <tr key={index} className="border-b last:border-none">
                    <td className="py-3 font-medium">{item.name}</td>
                    <td className="py-3">
                      <span
                        className={`rounded-full px-3 py-1 text-xs font-medium ${
                          item.status === "Paid"
                            ? "bg-green-100 text-green-700"
                            : item.status === "Pending"
                            ? "bg-yellow-100 text-yellow-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-3">{item.amount}</td>
                    <td className="py-3 text-gray-500">{item.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Activity / Profile Card */}
        <div className="rounded-xl bg-white p-5 shadow">
          <h2 className="text-lg font-bold text-gray-900">Recent Activity</h2>

          <div className="mt-4 space-y-4">
            {[
              { title: "New user registered", time: "2 min ago" },
              { title: "Order #1023 completed", time: "10 min ago" },
              { title: "Payment failed for Order #1018", time: "1 hour ago" },
              { title: "New task assigned to you", time: "Today" },
            ].map((activity, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="mt-1 h-2 w-2 rounded-full bg-blue-600"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800">
                    {activity.title}
                  </p>
                  <p className="text-xs text-gray-500">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-lg bg-gray-50 p-4">
            <p className="text-sm font-semibold text-gray-900">
              Your Progress
            </p>
            <div className="mt-3 h-2 w-full rounded-full bg-gray-200">
              <div className="h-2 w-[70%] rounded-full bg-black"></div>
            </div>
            <p className="mt-2 text-xs text-gray-500">70% completed</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
