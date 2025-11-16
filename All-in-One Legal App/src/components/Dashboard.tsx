import { CreditCard, FileText, Calendar, Wallet, Car, GraduationCap, Home as HomeIcon, Zap, Droplet } from 'lucide-react';
import { Card } from './ui/card';

type Tab = 'home' | 'documents' | 'payments' | 'booking' | 'profile';

interface DashboardProps {
  onNavigate: (tab: Tab) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const quickActions = [
    { icon: FileText, label: 'ใบขับขี่', color: 'bg-blue-500', action: () => onNavigate('documents') },
    { icon: GraduationCap, label: 'กยศ.', color: 'bg-purple-500', action: () => onNavigate('documents') },
    { icon: CreditCard, label: 'ชำระภาษี', color: 'bg-green-500', action: () => onNavigate('payments') },
    { icon: Calendar, label: 'จองคิว', color: 'bg-orange-500', action: () => onNavigate('booking') },
  ];

  const recentPayments = [
    { name: 'ค่าไฟฟ้า', amount: '1,245', date: '15 พ.ย. 2568', icon: Zap, status: 'paid' },
    { name: 'ค่าน้ำประปา', amount: '385', date: '10 พ.ย. 2568', icon: Droplet, status: 'paid' },
    { name: 'ผ่อนรถยนต์', amount: '8,500', date: '05 พ.ย. 2568', icon: Car, status: 'paid' },
  ];

  const upcomingBookings = [
    { service: 'ต่อใบขับขี่', location: 'กรมการขนส่ง สาขา 1', date: '20 พ.ย. 2568', time: '10:00' },
    { service: 'ตรวจคนเข้าเมือง', location: 'สำนักงานตรวจคนเข้าเมือง', date: '25 พ.ย. 2568', time: '14:30' },
  ];

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      {/* Welcome Section */}
      <Card className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 border-0">
        <div className="flex items-start justify-between">
          <div>
            <h2 className="text-white mb-2">สวัสดี, คุณจารุวัตร อินทรีย์</h2>
            <p className="text-blue-100">บัตรประชาชน: 1-XXXX-XXXXX-XX-X</p>
            <div className="mt-4 flex items-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-4 py-2">
                <p className="text-xs text-blue-100">ยอดเงินในกระเป๋า</p>
                <p className="text-white">฿102,450.00</p>
              </div>
            </div>
          </div>
          <Wallet className="w-12 h-12 text-blue-200" />
        </div>
      </Card>

      {/* Quick Actions */}
      <div>
        <h3 className="mb-4 text-gray-900">บริการด่วน</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {quickActions.map((action, index) => {
            const Icon = action.icon;
            return (
              <button
                key={index}
                onClick={action.action}
                className="bg-white rounded-xl p-6 shadow-sm hover:shadow-md transition-all text-center"
              >
                <div className={`${action.color} w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <p className="text-gray-900">{action.label}</p>
              </button>
            );
          })}
        </div>
      </div>

      {/* Recent Payments & Upcoming Bookings */}
      <div className="grid lg:grid-cols-2 gap-6">
        {/* Recent Payments */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">การชำระล่าสุด</h3>
            <button
              onClick={() => onNavigate('payments')}
              className="text-blue-600 hover:text-blue-700"
            >
              ดูทั้งหมด
            </button>
          </div>
          <div className="space-y-3">
            {recentPayments.map((payment, index) => {
              const Icon = payment.icon;
              return (
                <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                      <Icon className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-gray-900">{payment.name}</p>
                      <p className="text-xs text-gray-500">{payment.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-900">฿{payment.amount}</p>
                    <span className="text-xs text-green-600">ชำระแล้ว</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        {/* Upcoming Bookings */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-900">คิวที่จองไว้</h3>
            <button
              onClick={() => onNavigate('booking')}
              className="text-blue-600 hover:text-blue-700"
            >
              ดูทั้งหมด
            </button>
          </div>
          <div className="space-y-3">
            {upcomingBookings.map((booking, index) => (
              <div key={index} className="p-4 bg-orange-50 border border-orange-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <Calendar className="w-5 h-5 text-orange-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-gray-900">{booking.service}</p>
                    <p className="text-gray-600">{booking.location}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <span className="text-orange-600">{booking.date}</span>
                      <span className="text-orange-600">เวลา {booking.time}</span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Services Grid */}
      <Card className="p-6">
        <h3 className="mb-4 text-gray-900">บริการทั้งหมด</h3>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {[
            { icon: HomeIcon, label: 'ค่าไฟ', action: () => onNavigate('payments') },
            { icon: Droplet, label: 'ค่าน้ำ', action: () => onNavigate('payments') },
            { icon: Car, label: 'ผ่อนรถ', action: () => onNavigate('payments') },
            { icon: GraduationCap, label: 'กู้ยืมการศึกษา', action: () => onNavigate('payments') },
            { icon: FileText, label: 'ภาษีเงินได้', action: () => onNavigate('payments') },
            { icon: CreditCard, label: 'ค่าปรับจราจร', action: () => onNavigate('payments') },
            { icon: Calendar, label: 'จองรถไฟ', action: () => onNavigate('booking') },
            { icon: Calendar, label: 'เช่ารถยนต์', action: () => onNavigate('booking') },
          ].map((service, index) => {
            const Icon = service.icon;
            return (
              <button
                key={index}
                onClick={service.action}
                className="p-4 bg-white border border-gray-200 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all text-center"
              >
                <Icon className="w-6 h-6 text-gray-600 mx-auto mb-2" />
                <p className="text-gray-700">{service.label}</p>
              </button>
            );
          })}
        </div>
      </Card>
    </div>
  );
}
