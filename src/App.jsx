import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { CheckCircle2, Smartphone, QrCode, Settings, Wifi, MapPin, Clock, Gift } from 'lucide-react'
import logo from './assets/logo.png'
import './App.css'

function App() {
  const [activeStep, setActiveStep] = useState(null)

  const steps = [
    {
      id: 1,
      title: "Mở Cài đặt",
      description: "Mở Cài đặt, chọn Di động và thêm eSIM mới.",
      icon: Settings,
      details: [
        "Vào ứng dụng Cài đặt trên iPhone của bạn",
        "Chọn mục 'Di động' hoặc 'Cellular'",
        "Nhấn vào 'Thêm eSIM' hoặc 'Add eSIM'"
      ]
    },
    {
      id: 2,
      title: "Quét mã QR",
      description: "Quét mã QR từ nhà cung cấp eSIM.",
      icon: QrCode,
      details: [
        "Chọn 'Sử dụng mã QR' khi được hỏi",
        "Camera sẽ tự động mở",
        "Đưa mã QR vào khung hình để quét"
      ]
    },
    {
      id: 3,
      title: "Xác nhận thêm eSIM",
      description: "Xác nhận thêm eSIM vào máy.",
      icon: CheckCircle2,
      details: [
        "Sau khi quét thành công, nhấn 'Tiếp tục'",
        "Đặt tên cho eSIM (ví dụ: 'eSIM Mỹ')",
        "Nhấn 'Xong' để hoàn tất"
      ]
    },
    {
      id: 4,
      title: "Chọn eSIM làm dữ liệu",
      description: "Chọn eSIM Mỹ làm dữ liệu di động khi ở Mỹ.",
      icon: Wifi,
      details: [
        "Vào Cài đặt > Di động",
        "Chọn 'Dữ liệu di động'",
        "Chọn eSIM Mỹ làm đường truyền mặc định"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white/90 backdrop-blur-lg shadow-md sticky top-0 z-50 border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-center">
            <img 
              src={logo} 
              alt="Passport Lounge" 
              className="h-10 md:h-12 object-contain"
            />
          </div>
          <p className="text-center text-sm text-gray-600 mt-2 font-medium">Hướng dẫn kích hoạt eSIM</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-4 py-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 px-5 py-2.5 rounded-full text-sm font-semibold mb-5 shadow-sm border border-amber-200">
            <Gift className="w-4 h-4" />
            Quà tặng du lịch từ Passport Lounge
          </div>
          <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-amber-800 via-amber-700 to-orange-700 bg-clip-text text-transparent mb-5 leading-tight">
            Hướng Dẫn Kích Hoạt eSIM
          </h1>
          <p className="text-lg md:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed">
            Chỉ 4 bước đơn giản để kích hoạt eSIM du lịch Mỹ - Canada của bạn. 
            Dễ dàng, nhanh chóng và sẵn sàng cho chuyến đi!
          </p>
        </div>

        {/* Info Card */}
        <Card className="mb-10 border-2 border-amber-200 bg-gradient-to-br from-white via-amber-50/30 to-orange-50/30 shadow-lg">
          <CardContent className="p-6 md:p-8">
            <div className="flex items-start gap-5">
              <div className="w-14 h-14 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                <Wifi className="w-7 h-7 text-white" />
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-bold text-gray-900 mb-4">Thông tin gói eSIM</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div className="flex items-center gap-3 bg-white/60 rounded-lg p-3 border border-amber-100">
                    <MapPin className="w-5 h-5 text-amber-700 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Khu vực</p>
                      <p className="text-sm font-semibold text-gray-900">Mỹ & Canada</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/60 rounded-lg p-3 border border-amber-100">
                    <Wifi className="w-5 h-5 text-amber-700 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Dung lượng</p>
                      <p className="text-sm font-semibold text-gray-900">1GB/ngày</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/60 rounded-lg p-3 border border-amber-100">
                    <Clock className="w-5 h-5 text-amber-700 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Thời hạn</p>
                      <p className="text-sm font-semibold text-gray-900">5 ngày</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-white/60 rounded-lg p-3 border border-amber-100">
                    <Gift className="w-5 h-5 text-amber-700 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Giá trị</p>
                      <p className="text-sm font-semibold text-gray-900">Miễn phí 100%</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Steps */}
        <div className="space-y-5 mb-10">
          {steps.map((step, index) => {
            const Icon = step.icon
            const isActive = activeStep === step.id
            
            return (
              <Card 
                key={step.id}
                className={`transition-all duration-300 cursor-pointer hover:shadow-xl border-2 ${
                  isActive 
                    ? 'ring-2 ring-amber-500 shadow-xl border-amber-300 bg-gradient-to-br from-white to-amber-50/50' 
                    : 'border-gray-200 hover:border-amber-200 bg-white'
                }`}
                onClick={() => setActiveStep(isActive ? null : step.id)}
              >
                <CardContent className="p-6 md:p-7">
                  <div className="flex items-start gap-5">
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 shadow-md ${
                      isActive 
                        ? 'bg-gradient-to-br from-amber-600 to-orange-600 text-white scale-110' 
                        : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-600'
                    }`}>
                      <Icon className="w-7 h-7" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-3">
                        <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${
                          isActive 
                            ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 border border-amber-300' 
                            : 'bg-gray-100 text-gray-600 border border-gray-200'
                        }`}>
                          Bước {step.id}
                        </span>
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">
                        {step.title}
                      </h3>
                      <p className="text-gray-600 text-base mb-4 leading-relaxed">
                        {step.description}
                      </p>
                      
                      {/* Screenshot Placeholder */}
                      <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-5 mb-4 border-2 border-dashed border-gray-300">
                        <div className="aspect-[9/16] max-w-[220px] mx-auto bg-gradient-to-br from-gray-200 to-gray-300 rounded-2xl flex items-center justify-center shadow-inner">
                          <div className="text-center text-gray-500">
                            <Smartphone className="w-14 h-14 mx-auto mb-3 opacity-40" />
                            <p className="text-sm font-medium">Ảnh chụp màn hình</p>
                            <p className="text-xs text-gray-400 mt-1">Bước {step.id}</p>
                          </div>
                        </div>
                      </div>

                      {/* Expandable Details */}
                      <div className={`overflow-hidden transition-all duration-300 ${
                        isActive ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                      }`}>
                        <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-5 mt-4 border border-amber-200">
                          <h4 className="font-bold text-gray-900 text-base mb-3 flex items-center gap-2">
                            <CheckCircle2 className="w-5 h-5 text-amber-700" />
                            Chi tiết hướng dẫn:
                          </h4>
                          <ul className="space-y-2.5">
                            {step.details.map((detail, idx) => (
                              <li key={idx} className="flex items-start gap-3 text-sm text-gray-700 leading-relaxed">
                                <div className="w-6 h-6 bg-amber-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                                  {idx + 1}
                                </div>
                                <span className="flex-1">{detail}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>

        {/* Support Section */}
        <Card className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 border-2 border-amber-200 shadow-lg">
          <CardContent className="p-8 text-center">
            <div className="w-16 h-16 bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
              <MapPin className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-3">Cần hỗ trợ?</h3>
            <p className="text-base text-gray-700 mb-5 leading-relaxed max-w-md mx-auto">
              Ghé thăm Passport Café để được hỗ trợ trực tiếp từ đội ngũ của chúng tôi
            </p>
            <div className="inline-block bg-white/80 rounded-xl p-5 border border-amber-200 shadow-sm">
              <p className="font-bold text-lg text-gray-900 mb-1">📍 Passport Café</p>
              <p className="text-gray-600 flex items-center justify-center gap-2">
                <Clock className="w-4 h-4" />
                Giờ mở cửa: 9:00 - 18:00 hàng ngày
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Hashtags */}
        <div className="text-center mt-8 text-sm font-medium text-amber-700">
          <p>#PassportLounge #InfinityCard #PassportCafe #eSIMquatang</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-900 border-t-4 border-amber-600 mt-12">
        <div className="max-w-4xl mx-auto px-4 py-8 text-center">
          <img 
            src={logo} 
            alt="Passport Lounge" 
            className="h-8 md:h-10 object-contain mx-auto mb-4 opacity-90 brightness-0 invert"
          />
          <p className="text-sm text-amber-100 font-medium">
            © 2025 Passport Lounge. Quà tặng du lịch từ đội ngũ Sale Passport Lounge.
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App

