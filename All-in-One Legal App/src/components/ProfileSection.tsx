import { User, CreditCard, IdCard, Phone, Mail, MapPin, Shield } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

export function ProfileSection() {
  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      {/* National ID Card */}
      <Card className="p-6 bg-gradient-to-br from-blue-600 to-indigo-700 text-white border-0 shadow-lg">
        <div className="flex items-start justify-between mb-6">
          <div>
            <p className="text-blue-100 mb-1">บัตรประจำตัวประชาชน</p>
            <h2 className="text-white">Thai National ID</h2>
          </div>
          <Shield className="w-8 h-8 text-blue-200" />
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center gap-4">
            <div className="w-24 h-24 bg-white rounded-lg overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="flex-1">
              <p className="text-2xl text-white mb-1">นาย จารุวัตร อินทรีย์</p>
              <p className="text-blue-100">Mr. Jaruwat Insi</p>
              <Badge className="mt-2 bg-green-500 hover:bg-green-600 border-0">
                ยืนยันตัวตนแล้ว
              </Badge>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 pt-4 border-t border-blue-400/30">
            <div>
              <p className="text-blue-200 text-xs">เลขบัตรประชาชน</p>
              <p className="text-white">1-2345-67890-12-3</p>
            </div>
            <div>
              <p className="text-blue-200 text-xs">วันเกิด</p>
              <p className="text-white">15 มี.ค. 2533</p>
            </div>
            <div>
              <p className="text-blue-200 text-xs">วันออกบัตร</p>
              <p className="text-white">01 ม.ค. 2567</p>
            </div>
            <div>
              <p className="text-blue-200 text-xs">วันหมดอายุ</p>
              <p className="text-white">31 ธ.ค. 2574</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Contact Information */}
      <Card className="p-6">
        <h3 className="mb-4 text-gray-900">ข้อมูลติดต่อ</h3>
        <div className="space-y-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <Phone className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-xs text-gray-500">เบอร์โทรศัพท์</p>
              <p className="text-gray-900">08X-XXX-XXXX</p>
            </div>
          </div>
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <Mail className="w-5 h-5 text-gray-600" />
            <div>
              <p className="text-xs text-gray-500">อีเมล</p>
              <p className="text-gray-900">jaruwat.insi@gmail.com</p>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
            <MapPin className="w-5 h-5 text-gray-600 mt-1" />
            <div>
              <p className="text-xs text-gray-500">ที่อยู่ตามทะเบียนบ้าน</p>
              <p className="text-gray-900">123/45 ถนนสุขุมวิท แขวงคลองเตย เขตคลองเตย กรุงเทพมหานคร 10110</p>
            </div>
          </div>
        </div>
      </Card>

      {/* Linked Accounts */}
      <Card className="p-6">
        <h3 className="mb-4 text-gray-900">บัญชีที่เชื่อมโยง</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-4 bg-green-50 border border-green-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-gray-900">ธนาคารกรุงไทย</p>
                <p className="text-gray-600">บัญชีออมทรัพย์ XXX-X-XXXXX-X</p>
              </div>
            </div>
            <Badge className="bg-green-500 hover:bg-green-600 border-0">เชื่อมแล้ว</Badge>
          </div>

          <div className="flex items-center justify-between p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <CreditCard className="w-5 h-5 text-white" />
              </div>
              <div>
                <p className="text-gray-900">ธนาคารไทยพาณิชย์</p>
                <p className="text-gray-600">บัญชีออมทรัพย์ XXX-X-XXXXX-X</p>
              </div>
            </div>
            <Badge className="bg-blue-500 hover:bg-blue-600 border-0">เชื่อมแล้ว</Badge>
          </div>
        </div>
      </Card>

      {/* Verification Status */}
      <Card className="p-6">
        <h3 className="mb-4 text-gray-900">สถานะการยืนยันตัวตน</h3>
        <div className="space-y-3">
          {[
            { label: 'ยืนยันเบอร์โทรศัพท์', verified: true },
            { label: 'ยืนยันอีเมล', verified: true },
            { label: 'สแกนข้อมูลชิปบัตรประชาชน', verified: true },
            { label: 'ยืนยันตัวตนด้วยใบหน้า', verified: true },
          ].map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <span className="text-gray-900">{item.label}</span>
              {item.verified ? (
                <Badge className="bg-green-500 hover:bg-green-600 border-0">✓ ยืนยันแล้ว</Badge>
              ) : (
                <Badge className="bg-gray-300 hover:bg-gray-400 border-0">รอการยืนยัน</Badge>
              )}
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
}
