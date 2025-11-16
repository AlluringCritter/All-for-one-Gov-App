import { useState } from 'react';
import { Car, Plane, Train, Building2, Calendar as CalendarIcon, Clock, MapPin } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Badge } from './ui/badge';
import { Calendar } from './ui/calendar';

export function BookingSection() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedService, setSelectedService] = useState<string | null>(null);

  const bookingCategories = [
    {
      id: 'government',
      name: 'บริการภาครัฐ',
      services: [
        { 
          id: 'dlt', 
          icon: Car, 
          name: 'ต่อใบขับขี่', 
          location: 'กรมการขนส่ง', 
          color: 'bg-blue-500',
          availableSlots: ['09:00', '10:00', '11:00', '14:00', '15:00']
        },
        { 
          id: 'immigration', 
          icon: Building2, 
          name: 'ตรวจคนเข้าเมือง', 
          location: 'สำนักงานตรวจคนเข้าเมือง', 
          color: 'bg-indigo-500',
          availableSlots: ['09:30', '11:00', '13:00', '15:30']
        },
        { 
          id: 'passport', 
          icon: Building2, 
          name: 'ขอหนังสือเดินทาง', 
          location: 'กรมการกงสุล', 
          color: 'bg-purple-500',
          availableSlots: ['08:00', '10:00', '13:00', '14:30']
        },
      ]
    },
    {
      id: 'transport',
      name: 'การเดินทาง',
      services: [
        { 
          id: 'train', 
          icon: Train, 
          name: 'จองรถไฟ', 
          location: 'การรถไฟแห่งประเทศไทย', 
          color: 'bg-green-500',
          routes: ['กรุงเทพ - เชียงใหม่', 'กรุงเทพ - หาดใหญ่', 'กรุงเทพ - อุบลราชธานี']
        },
        { 
          id: 'car-rental', 
          icon: Car, 
          name: 'เช่ารถยนต์', 
          location: 'บริการเช่ารถ', 
          color: 'bg-orange-500',
          types: ['รถเก๋ง', 'รถ SUV', 'รถตู้']
        },
      ]
    },
  ];

  const myBookings = [
    { 
      id: 1,
      service: 'ต่อใบขับขี่', 
      location: 'กรมการขนส่ง สาขา 1', 
      date: '20 พ.ย. 2568', 
      time: '10:00',
      queueNumber: 'A045',
      status: 'confirmed'
    },
    { 
      id: 2,
      service: 'ตรวจคนเข้าเมือง', 
      location: 'สำนักงานตรวจคนเข้าเมือง', 
      date: '25 พ.ย. 2568', 
      time: '14:30',
      queueNumber: 'B123',
      status: 'confirmed'
    },
  ];

  return (
    <div className="space-y-6 pb-20 lg:pb-6">
      <div className="flex items-center justify-between">
        <h2 className="text-gray-900">จองคิว</h2>
      </div>

      <Tabs defaultValue="book" className="space-y-6">
        <TabsList className="grid grid-cols-2 w-full lg:w-auto">
          <TabsTrigger value="book">จองคิวใหม่</TabsTrigger>
          <TabsTrigger value="mybookings">คิวของฉัน</TabsTrigger>
        </TabsList>

        {/* New Booking */}
        <TabsContent value="book" className="space-y-6">
          {bookingCategories.map((category) => (
            <div key={category.id}>
              <h3 className="mb-3 text-gray-900">{category.name}</h3>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {category.services.map((service) => {
                  const Icon = service.icon;
                  return (
                    <Card
                      key={service.id}
                      className={`p-5 cursor-pointer transition-all ${
                        selectedService === service.id ? 'ring-2 ring-blue-500' : 'hover:shadow-md'
                      }`}
                      onClick={() => setSelectedService(service.id)}
                    >
                      <div className="flex items-start gap-3">
                        <div className={`w-12 h-12 ${service.color} rounded-lg flex items-center justify-center flex-shrink-0`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="text-gray-900 mb-1">{service.name}</p>
                          <div className="flex items-center gap-1 text-gray-600 mb-3">
                            <MapPin className="w-3 h-3" />
                            <p className="text-xs">{service.location}</p>
                          </div>
                          {service.availableSlots && (
                            <div className="flex flex-wrap gap-1">
                              {service.availableSlots.slice(0, 3).map((slot, idx) => (
                                <Badge key={idx} variant="outline" className="text-xs">
                                  {slot}
                                </Badge>
                              ))}
                            </div>
                          )}
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>
            </div>
          ))}

          {/* Booking Form */}
          {selectedService && (
            <Card className="p-6">
              <h3 className="mb-4 text-gray-900">เลือกวันและเวลา</h3>
              <div className="grid lg:grid-cols-2 gap-6">
                <div>
                  <Label className="mb-2 block">เลือกวันที่</Label>
                  <Calendar
                    mode="single"
                    selected={date}
                    onSelect={setDate}
                    className="rounded-md border"
                  />
                </div>
                <div className="space-y-4">
                  <div>
                    <Label className="mb-2 block">เลือกเวลา</Label>
                    <div className="grid grid-cols-3 gap-2">
                      {['09:00', '10:00', '11:00', '13:00', '14:00', '15:00'].map((time) => (
                        <Button
                          key={time}
                          variant="outline"
                          className="hover:bg-blue-50 hover:border-blue-500"
                        >
                          {time}
                        </Button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <Label htmlFor="branch">สาขา/สถานที่</Label>
                    <select
                      id="branch"
                      className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
                    >
                      <option>สาขา 1 - กรุงเทพมหานคร</option>
                      <option>สาขา 2 - นนทบุรี</option>
                      <option>สาขา 3 - ปทุมธานี</option>
                    </select>
                  </div>

                  <div>
                    <Label htmlFor="purpose">วัตถุประสงค์</Label>
                    <textarea
                      id="purpose"
                      className="w-full mt-1 p-2 border border-gray-300 rounded-lg"
                      rows={3}
                      placeholder="ระบุวัตถุประสงค์ (ถ้ามี)"
                    />
                  </div>

                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <p className="text-blue-900 mb-2">สรุปการจอง</p>
                    <div className="space-y-1 text-blue-800">
                      <p>วันที่: {date?.toLocaleDateString('th-TH')}</p>
                      <p>เวลา: 10:00 น.</p>
                      <p>สถานที่: สาขา 1 - กรุงเทพมหานคร</p>
                    </div>
                  </div>

                  <Button className="w-full">ยืนยันการจอง</Button>
                </div>
              </div>
            </Card>
          )}
        </TabsContent>

        {/* My Bookings */}
        <TabsContent value="mybookings" className="space-y-4">
          {myBookings.map((booking) => (
            <Card key={booking.id} className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-gray-900 mb-1">{booking.service}</h3>
                  <div className="flex items-center gap-1 text-gray-600">
                    <MapPin className="w-4 h-4" />
                    <p>{booking.location}</p>
                  </div>
                </div>
                <Badge className="bg-green-500 hover:bg-green-600 border-0">
                  {booking.status === 'confirmed' ? 'ยืนยันแล้ว' : 'รอยืนยัน'}
                </Badge>
              </div>

              <div className="grid md:grid-cols-3 gap-4 mb-4">
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                  <CalendarIcon className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-xs text-gray-500">วันที่</p>
                    <p className="text-gray-900">{booking.date}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-gray-50 rounded-lg">
                  <Clock className="w-5 h-5 text-gray-600" />
                  <div>
                    <p className="text-xs text-gray-500">เวลา</p>
                    <p className="text-gray-900">{booking.time} น.</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 p-3 bg-blue-50 rounded-lg">
                  <div className="w-5 h-5 flex items-center justify-center text-blue-600">#</div>
                  <div>
                    <p className="text-xs text-gray-500">หมายเลขคิว</p>
                    <p className="text-blue-600">{booking.queueNumber}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <Button variant="outline" className="flex-1">
                  ดูรายละเอียด
                </Button>
                <Button variant="outline" className="flex-1 text-red-600 hover:text-red-700">
                  ยกเลิกคิว
                </Button>
              </div>
            </Card>
          ))}

          {myBookings.length === 0 && (
            <Card className="p-12 text-center">
              <CalendarIcon className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <p className="text-gray-500">ยังไม่มีรายการจอง</p>
              <Button className="mt-4" onClick={() => setSelectedService('dlt')}>
                จองคิวใหม่
              </Button>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
