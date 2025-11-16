import { useState } from 'react';
import { Car, GraduationCap, FileText, Download, Share2, QrCode } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';

export function DocumentsSection() {
  const [selectedDoc, setSelectedDoc] = useState<string | null>(null);

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900">เอกสารของฉัน</h2>
      </div>

      <Tabs defaultValue="license" className="space-y-6">
        <TabsList className="grid grid-cols-3 w-full lg:w-auto">
          <TabsTrigger value="license">ใบขับขี่</TabsTrigger>
          <TabsTrigger value="student">กยศ.</TabsTrigger>
          <TabsTrigger value="other">อื่นๆ</TabsTrigger>
        </TabsList>

        {/* Driver's License */}
        <TabsContent value="license" className="space-y-4">
          <Card className="p-6 bg-gradient-to-br from-amber-50 to-orange-50 border-amber-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-orange-500 rounded-full flex items-center justify-center">
                  <Car className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900">ใบอนุญาตขับขี่ (Smart DLT)</h3>
                  <p className="text-gray-600">Driver's License</p>
                </div>
              </div>
              <Badge className="bg-green-500 hover:bg-green-600 border-0">ใช้งานได้</Badge>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-32 h-32 bg-white rounded-lg overflow-hidden border-2 border-orange-300">
                    <img
                      src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&h=200&fit=crop"
                      alt="License Photo"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 space-y-2">
                    <div>
                      <p className="text-xs text-gray-500">ชื่อ-สกุล</p>
                      <p className="text-gray-900">นาย จารุวัตร อินทรีย์</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-500">เลขที่ใบอนุญาต</p>
                      <p className="text-gray-900">12345678</p>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">วันเกิด</p>
                    <p className="text-gray-900">15/03/2533</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">เลขบัตรประชาชน</p>
                    <p className="text-gray-900">1-2345-67890-12-3</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">วันออกบัตร</p>
                    <p className="text-gray-900">01/01/2565</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">วันหมดอายุ</p>
                    <p className="text-orange-600">31/12/2570</p>
                  </div>
                </div>

                <div>
                  <p className="text-xs text-gray-500 mb-2">ประเภทใบอนุญาต</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge className="bg-blue-500 hover:bg-blue-600">รถยนต์ส่วนบุคคล</Badge>
                    <Badge className="bg-purple-500 hover:bg-purple-600">รถจักรยานยนต์</Badge>
                  </div>
                </div>
              </div>

              <div className="flex flex-col items-center justify-center bg-white rounded-lg p-6 border-2 border-dashed border-orange-300">
                <QrCode className="w-32 h-32 text-gray-400 mb-4" />
                <p className="text-gray-600 text-center">QR Code สำหรับตรวจสอบ</p>
                <p className="text-gray-500 text-center">ใบอนุญาตขับขี่แบบดิจิทัล</p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button className="flex-1 bg-orange-500 hover:bg-orange-600">
                <Share2 className="w-4 h-4 mr-2" />
                แชร์
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                ดาวน์โหลด
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Student Loan (กยศ.) */}
        <TabsContent value="student" className="space-y-4">
          <Card className="p-6 bg-gradient-to-br from-purple-50 to-indigo-50 border-purple-200">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 bg-purple-500 rounded-full flex items-center justify-center">
                  <GraduationCap className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-gray-900">กองทุนเงินให้กู้ยืมเพื่อการศึกษา</h3>
                  <p className="text-gray-600">Student Loan Fund (กยศ.)</p>
                </div>
              </div>
              <Badge className="bg-blue-500 hover:bg-blue-600 border-0">กำลังชำระ</Badge>
            </div>

            <div className="space-y-6 mt-6">
              <div className="grid md:grid-cols-3 gap-4">
                <div className="bg-white rounded-lg p-4 border border-purple-200">
                  <p className="text-xs text-gray-500 mb-1">ยอดกู้ทั้งหมด</p>
                  <p className="text-gray-900">฿240,000</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-purple-200">
                  <p className="text-xs text-gray-500 mb-1">ยอดคงค้าง</p>
                  <p className="text-orange-600">฿156,800</p>
                </div>
                <div className="bg-white rounded-lg p-4 border border-purple-200">
                  <p className="text-xs text-gray-500 mb-1">ชำระแล้ว</p>
                  <p className="text-green-600">฿83,200</p>
                </div>
              </div>

              <div className="bg-white rounded-lg p-4 border border-purple-200">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-gray-900">ความคืบหน้าการชำระ</p>
                  <span className="text-purple-600">34.67%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-3">
                  <div className="bg-purple-600 h-3 rounded-full" style={{ width: '34.67%' }}></div>
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-gray-900">ข้อมูลการกู้</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-xs text-gray-500">เลขที่สัญญา</p>
                    <p className="text-gray-900">SL-2558-123456</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">ระยะเวลาผ่อนชำระ</p>
                    <p className="text-gray-900">15 ปี</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">งวดละ</p>
                    <p className="text-gray-900">฿1,200/เดือน</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">งวดถัดไป</p>
                    <p className="text-orange-600">30 พ.ย. 2568</p>
                  </div>
                </div>
              </div>

              <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                <p className="text-green-800">✓ ชำระค่างวดประจำเดือนพฤศจิกายน 2568 เรียบร้อยแล้ว</p>
                <p className="text-green-600">ชำระเมื่อ 15 พ.ย. 2568</p>
              </div>
            </div>

            <div className="flex gap-3 mt-6">
              <Button className="flex-1 bg-purple-500 hover:bg-purple-600">
                <FileText className="w-4 h-4 mr-2" />
                ดูประวัติการชำระ
              </Button>
              <Button variant="outline" className="flex-1">
                <Download className="w-4 h-4 mr-2" />
                ดาวน์โหลดสัญญา
              </Button>
            </div>
          </Card>
        </TabsContent>

        {/* Other Documents */}
        <TabsContent value="other" className="space-y-4">
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { icon: FileText, name: 'หนังสือรับรองการทำงาน', date: '01 ม.ค. 2568', color: 'bg-blue-500' },
              { icon: FileText, name: 'ใบรับรองแพทย์', date: '15 ต.ค. 2567', color: 'bg-green-500' },
              { icon: FileText, name: 'ทะเบียนบ้าน', date: '20 พ.ย. 2567', color: 'bg-orange-500' },
              { icon: FileText, name: 'หนังสือรับรองเงินเดือน', date: '05 พ.ย. 2568', color: 'bg-purple-500' },
            ].map((doc, index) => {
              const Icon = doc.icon;
              return (
                <Card key={index} className="p-4 hover:shadow-md transition-shadow cursor-pointer">
                  <div className="flex items-center gap-3">
                    <div className={`w-12 h-12 ${doc.color} rounded-lg flex items-center justify-center`}>
                      <Icon className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <p className="text-gray-900">{doc.name}</p>
                      <p className="text-gray-500">อัพเดท: {doc.date}</p>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Download className="w-4 h-4" />
                    </Button>
                  </div>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
