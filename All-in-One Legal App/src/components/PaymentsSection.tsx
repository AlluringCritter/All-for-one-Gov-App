import { useState } from 'react';
import { Zap, Droplet, Car, GraduationCap, FileText, CreditCard, Building2, Smartphone } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';

export function PaymentsSection() {
  const [selectedBill, setSelectedBill] = useState<string | null>(null);

  const billCategories = [
    {
      category: 'สาธารณูปโภค',
      bills: [
        { id: 'elec', icon: Zap, name: 'ค่าไฟฟ้า', provider: 'การไฟฟ้านครหลวง', amount: '1,245', dueDate: '20 ธ.ค. 2568', color: 'bg-yellow-500' },
        { id: 'water', icon: Droplet, name: 'ค่าน้ำประปา', provider: 'การประปานครหลวง', amount: '385', dueDate: '18 ธ.ค. 2568', color: 'bg-blue-500' },
      ]
    },
    {
      category: 'ยานพาหนะ',
      bills: [
        { id: 'car', icon: Car, name: 'ผ่อนรถยนต์', provider: 'บริษัทลิสซิ่ง ABC', amount: '8,500', dueDate: '05 ธ.ค. 2568', color: 'bg-indigo-500' },
        { id: 'fine', icon: CreditCard, name: 'ค่าปรับจราจร', provider: 'ตำรวจจราจร', amount: '500', dueDate: 'ครบกำหนด', color: 'bg-red-500' },
      ]
    },
    {
      category: 'การศึกษา',
      bills: [
        { id: 'loan', icon: GraduationCap, name: 'กยศ.', provider: 'กองทุนเงินให้กู้ยืม', amount: '1,200', dueDate: '30 พ.ย. 2568', color: 'bg-purple-500' },
      ]
    },
    {
      category: 'ภาษี',
      bills: [
        { id: 'tax', icon: FileText, name: 'ภาษีเงินได้บุคคลธรรมดา', provider: 'กรมสรรพากร', amount: '15,000', dueDate: '31 มี.ค. 2569', color: 'bg-green-500' },
      ]
    },
  ];

  const paymentHistory = [
    { name: 'ค่าไฟฟ้า', amount: '1,245', date: '15 พ.ย. 2568', status: 'สำเร็จ' },
    { name: 'ค่าน้ำประปา', amount: '385', date: '10 พ.ย. 2568', status: 'สำเร็จ' },
    { name: 'ผ่อนรถยนต์', amount: '8,500', date: '05 พ.ย. 2568', status: 'สำเร็จ' },
    { name: 'กยศ.', amount: '1,200', date: '30 ต.ค. 2568', status: 'สำเร็จ' },
  ];

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900">ชำระเงิน</h2>
        <Badge className="bg-blue-600 hover:bg-blue-700 border-0">
          ยอดคงเหลือ: ฿102,450
        </Badge>
      </div>

      <Tabs defaultValue="pay" className="space-y-6">
        <TabsList className="grid grid-cols-2 w-full lg:w-auto">
          <TabsTrigger value="pay">รายการค้างชำระ</TabsTrigger>
          <TabsTrigger value="history">ประวัติการชำระ</TabsTrigger>
        </TabsList>

        {/* Bills to Pay */}
        <TabsContent value="pay" className="space-y-6">
          {billCategories.map((category, catIndex) => (
            <div key={catIndex}>
              <h3 className="mb-3 text-gray-900">{category.category}</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {category.bills.map((bill) => {
                  const Icon = bill.icon;
                  return (
                    <Card
                      key={bill.id}
                      className={`p-5 cursor-pointer transition-all ${
                        selectedBill === bill.id ? 'ring-2 ring-blue-500' : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedBill(bill.id)}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 ${bill.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-gray-900 mb-1">{bill.name}</p>
                          <p className="text-gray-600 mb-3">{bill.provider}</p>
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-xs text-gray-500">ยอดชำระ</p>
                              <p className="text-gray-900">฿{bill.amount}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs text-gray-500">ครบกำหนด</p>
                              <p className={`${
                                bill.dueDate.includes('ครบกำหนด') ? 'text-red-600' : 'text-orange-600'
                              }`}>
                                {bill.dueDate}
                              </p>
                            </div>
                          </div>
                          <Button 
                            className="w-full mt-4"
                            onClick={(e) => {
                              e.stopPropagation();
                              // Payment logic here
                            }}
                          >
                            ชำระเงิน
                          </Button>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Payment Method Selection */}
          <Card className="p-6">
            <h3 className="mb-4 text-gray-900">วิธีการชำระเงิน</h3>
            <div className="grid md:grid-cols-2 gap-3">
              {[
                { icon: Building2, name: 'บัญชีธนาคาร', desc: 'ธนาคารกรุงไทย XXX-X-XXXXX-X' },
                { icon: CreditCard, name: 'บัตรเครดิต/เดบิต', desc: 'เพิ่มบัตรใหม่' },
                { icon: Smartphone, name: 'พร้อมเพย์', desc: 'เชื่อมต่อกับเบอร์โทรศัพท์' },
                { icon: Zap, name: 'QR Payment', desc: 'สแกน QR เพื่อชำระ' },
              ].map((method, index) => {
                const Icon = method.icon;
                return (
                  <button
                    key={index}
                    className="flex items-center gap-3 p-4 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-all text-left"
                  >
                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                      <Icon className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="text-gray-900">{method.name}</p>
                      <p className="text-gray-600">{method.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </Card>
        </TabsContent>

        {/* Payment History */}
        <TabsContent value="history" className="space-y-4">
          <Card className="p-6">
            <div className="space-y-3">
              {paymentHistory.map((payment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div>
                    <p className="text-gray-900 mb-1">{payment.name}</p>
                    <p className="text-gray-600">{payment.date}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-gray-900 mb-1">฿{payment.amount}</p>
                    <Badge className="bg-green-500 hover:bg-green-600 border-0">
                      {payment.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>

            <Button variant="outline" className="w-full mt-4">
              ดูประวัติทั้งหมด
            </Button>
          </Card>

          {/* Monthly Summary */}
          <Card className="p-6">
            <h3 className="mb-4 text-gray-900">สรุปรายเดือน</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">เดือนนี้</p>
                <p className="text-blue-600">฿11,330</p>
              </div>
              <div className="bg-green-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">เดือนที่แล้ว</p>
                <p className="text-green-600">฿10,850</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">ค้างชำระ</p>
                <p className="text-orange-600">฿500</p>
              </div>
              <div className="bg-purple-50 rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">ทั้งหมดปีนี้</p>
                <p className="text-purple-600">฿128,450</p>
              </div>
            </div>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
