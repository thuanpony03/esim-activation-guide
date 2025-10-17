import { useState } from 'react'
import { Button } from '@/components/ui/button.jsx'
import { Card, CardContent } from '@/components/ui/card.jsx'
import { CheckCircle2, Smartphone, QrCode, Settings, Wifi, MapPin, Clock, Gift, Network, Globe } from 'lucide-react'
import logo from './assets/logo.png'
import introImage from './assets/steps/1.png'
import step1 from './assets/steps/Bước 1.png'
import step2 from './assets/steps/Bước 2.png'
import step3 from './assets/steps/Bước 3.png'
import step4 from './assets/steps/Bước 4.png'
import step5 from './assets/steps/Bước 5.png'
import step6 from './assets/steps/Bước 6.png'
import step7 from './assets/steps/Bước 7.png'                                                                                                                             
import step8 from './assets/steps/Bước 8.png'                                                                                                                                  
import './App.css'

function App() {                                                  
  const [activeStep, setActiveStep] = useState(null)

  const allSteps = [
    {
      id: 1,
      title: "Vào Cài Đặt",
      description: "Vào Cài Đặt -> Chọn Di Động",
      icon: Settings,
      image: step1,
      details: [
        "Mở ứng dụng Cài đặt trên iPhone",
        "Tìm và chọn mục 'Di động' (Cellular)",
        "Nhấn vào 'Thêm eSIM' để bắt đầu"
      ]
    },
    {
      id: 2,
      title: "Chọn Thêm eSIM",
      description: "Trong Di Động -> Chọn Thêm Esim",
      icon: QrCode,
      image: step2,
      details: [
        "Trong trang Di động, tìm tùy chọn thêm eSIM",
        "Nhấn vào 'Thêm eSIM' hoặc dấu '+'",
        "Chuẩn bị cho bước tiếp theo"
      ]
    },
    {
      id: 3,
      title: "Sử dụng mã QR",
      description: "Trong Thiết lập mạng di động -> Chọn Sử dụng mã QR",
      icon: QrCode,
      image: step3,
      details: [
        "Trong Thiết lập mạng di động",
        "Chọn tùy chọn 'Sử dụng mã QR'",
        "Camera sẽ được kích hoạt để quét mã"
      ]
    },
    {
      id: 4,
      title: "Quét QR của eSIM",
      description: "Quét QR của eSim",
      icon: Smartphone,
      image: step4,
      details: [
        "Đưa camera về phía mã QR eSIM",
        "Giữ ổn định cho đến khi quét thành công",
        "Chờ hệ thống nhận diện mã QR"
      ]
    },
    {
      id: 5,
      title: "Kích hoạt eSIM",
      description: "Trong Kích hoạt eSim -> Chọn Tiếp tục",
      icon: CheckCircle2,
      image: step5,
      details: [
        "Màn hình Kích hoạt eSIM sẽ xuất hiện",
        "Nhấn nút 'Tiếp tục' để xác nhận",
        "Chờ quá trình kích hoạt diễn ra"
      ]
    },
    {
      id: 6,
      title: "Hoàn tất thiết lập",
      description: "Trong Hoàn tất thiết lập di động -> Chọn Xong",
      icon: CheckCircle2,
      image: step6,
      details: [
        "Màn hình 'Hoàn tất thiết lập di động' hiển thị",
        "Nhấn nút 'Xong' để hoàn tất",
        "eSIM đã được cài đặt thành công"
      ]
    },
    {
      id: 7,
      title: "Chọn Dữ liệu di động",
      description: "Trong Di Động -> Chọn Dữ liệu di động",
      icon: Globe,
      image: step7,
      isAbroad: true,
      details: [
        "Quay lại menu 'Di động' trong Cài đặt",
        "Tìm và chọn 'Dữ liệu di động'",
        "Chuẩn bị cấu hình dữ liệu cho eSIM"
      ]
    },
    {
      id: 8,
      title: "Bật Dữ liệu di động",
      description: "Trong Dữ liệu di động -> Bật Dữ liệu di động -> Chọn Du lịch",
      icon: Wifi,
      image: step8,
      isAbroad: true,
      details: [
        "Trong menu 'Dữ liệu di động'",
        "Bật tùy chọn 'Dữ liệu di động'",
        "Chọn 'Du lịch' làm gói dữ liệu sử dụng"
      ]
    }
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-lg shadow-md sticky top-0 z-50 border-b border-amber-100">
        <div className="max-w-4xl mx-auto px-3 md:px-4 py-3 md:py-4">
          <div className="flex items-center justify-center">
            <img 
              src={logo} 
              alt="Passport Lounge" 
              className="h-8 md:h-10 lg:h-12 object-contain"
            />
          </div>
          <p className="text-center text-xs md:text-sm text-gray-600 mt-1 md:mt-2 font-medium">Hướng dẫn kích hoạt eSIM</p>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-4xl mx-auto px-3 md:px-4 py-6 md:py-8 lg:py-10">
        <div className="text-center mb-6 md:mb-8 lg:mb-10">
          <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 px-3 md:px-4 lg:px-5 py-2 md:py-2.5 rounded-full text-xs md:text-sm font-semibold mb-4 md:mb-5 shadow-sm border border-amber-200">
            <Gift className="w-3 h-3 md:w-4 md:h-4" />
            Quà tặng du lịch từ Passport Lounge
          </div>
          <h1 className="text-2xl md:text-3xl lg:text-4xl xl:text-5xl font-bold bg-gradient-to-r from-amber-800 via-amber-700 to-orange-700 bg-clip-text text-transparent mb-4 md:mb-5 leading-tight px-2">
            Hướng Dẫn Kích Hoạt eSIM
          </h1>
          <p className="text-sm md:text-base lg:text-lg xl:text-xl text-gray-700 max-w-2xl mx-auto leading-relaxed px-4">
            6 bước đơn giản để kích hoạt eSIM du lịch Mỹ - Canada. 
            Siêu tốc trong vòng 5 phút - Dễ dàng, nhanh chóng và sẵn sàng cho chuyến đi!
          </p>
        </div>

        {/* Intro Image Card */}
        <Card className="mb-8 border-2 border-amber-200 bg-gradient-to-br from-white via-amber-50/30 to-orange-50/30 shadow-lg overflow-hidden">
          <CardContent className="p-0">
            <div className="w-full">
              <img 
                src={introImage} 
                alt="Giới thiệu chương trình eSIM miễn phí"
                className="w-full h-auto object-cover rounded-lg"
              />
            </div>
          </CardContent>
        </Card>

        {/* Info Card */}
        <Card className="mb-10 border-2 border-amber-200 bg-gradient-to-br from-white via-amber-50/30 to-orange-50/30 shadow-lg">
          <CardContent className="p-4 md:p-6">
            <div className="flex flex-col md:flex-row items-start gap-4 md:gap-5">
              <div className="w-12 h-12 md:w-14 md:h-14 bg-gradient-to-br from-amber-600 to-orange-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                <Wifi className="w-6 h-6 md:w-7 md:h-7 text-white" />
              </div>
              <div className="flex-1 w-full">
                <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-3 md:mb-4">Thông tin gói eSIM</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-3">
                  <div className="flex items-center gap-2 md:gap-3 bg-white/60 rounded-lg p-2.5 md:p-3 border border-amber-100">
                    <MapPin className="w-4 h-4 md:w-5 md:h-5 text-amber-700 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Khu vực</p>
                      <p className="text-sm font-semibold text-gray-900">Mỹ & Canada</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 bg-white/60 rounded-lg p-2.5 md:p-3 border border-amber-100">
                    <Wifi className="w-4 h-4 md:w-5 md:h-5 text-amber-700 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Dung lượng</p>
                      <p className="text-sm font-semibold text-gray-900">1GB/ngày</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 bg-white/60 rounded-lg p-2.5 md:p-3 border border-amber-100">
                    <Clock className="w-4 h-4 md:w-5 md:h-5 text-amber-700 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Thời hạn</p>
                      <p className="text-sm font-semibold text-gray-900">5 ngày</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 md:gap-3 bg-white/60 rounded-lg p-2.5 md:p-3 border border-amber-100">
                    <Gift className="w-4 h-4 md:w-5 md:h-5 text-amber-700 flex-shrink-0" />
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
        <div className="space-y-4 md:space-y-5 mb-10 px-1">
          {allSteps.map((step, index) => {
            const Icon = step.icon
            const isActive = activeStep === step.id
            const showSeparator = step.id === 7;
            
            return (
              <div key={step.id}>
                {/* Separator Note for Step 7 */}
                {showSeparator && (
                  <Card className="mb-6 border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-sky-50 shadow-lg">
                    <CardContent className="p-4 md:p-6">
                      <div className="flex items-center gap-3 md:gap-4">
                        <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-blue-600 to-sky-600 rounded-xl flex items-center justify-center flex-shrink-0 shadow-md">
                          <Globe className="w-5 h-5 md:w-6 md:h-6 text-white" />
                        </div>
                        <div className="flex-1">
                          <h3 className="text-base md:text-lg font-bold text-blue-800 mb-1">
                            ✈️ Bước 7-8: Khi ra nước ngoài
                          </h3>
                          <p className="text-sm md:text-base text-blue-700 leading-relaxed">
                            Các bước này chỉ thực hiện khi bạn đã đến Mỹ/Canada để kích hoạt và sử dụng dữ liệu.
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}

                {/* Step Card */}
                <Card 
                  className={`transition-all duration-300 cursor-pointer hover:shadow-xl border-2 ${
                    isActive 
                      ? 'ring-2 ring-amber-500 shadow-xl border-amber-300 bg-gradient-to-br from-white to-amber-50/50' 
                      : 'border-gray-200 hover:border-amber-200 bg-white'
                  }`}
                  onClick={() => setActiveStep(isActive ? null : step.id)}
                >
                  <CardContent className="p-4 md:p-6">
                    <div className="flex flex-col lg:flex-row items-start gap-4 lg:gap-5">
                      {/* Header Section */}
                      <div className="flex items-start gap-3 md:gap-4 w-full lg:w-auto">
                        <div className={`w-12 h-12 md:w-14 md:h-14 rounded-2xl flex items-center justify-center flex-shrink-0 transition-all duration-300 shadow-md ${
                          isActive 
                            ? 'bg-gradient-to-br from-amber-600 to-orange-600 text-white scale-110' 
                            : 'bg-gradient-to-br from-gray-100 to-gray-200 text-gray-600'
                        }`}>
                          <Icon className="w-6 h-6 md:w-7 md:h-7" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2 md:mb-3">
                            <span className={`text-xs font-bold px-2.5 md:px-3 py-1 md:py-1.5 rounded-full ${
                              isActive 
                                ? 'bg-gradient-to-r from-amber-100 to-orange-100 text-amber-800 border border-amber-300' 
                                : 'bg-gray-100 text-gray-600 border border-gray-200'
                            }`}>
                              Bước {step.id}
                            </span>
                          </div>
                          <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-2 leading-tight">
                            {step.title}
                          </h3>
                          <p className="text-gray-600 text-sm md:text-base mb-3 md:mb-4 leading-relaxed">
                            {step.description}
                          </p>
                        </div>
                      </div>
                      
                      {/* Image Section */}
                      <div className="w-full lg:w-auto lg:flex-shrink-0">
                        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-3 md:p-4 border-2 border-gray-300 shadow-inner">
                          <div className="aspect-[9/16] w-full max-w-[280px] md:max-w-[320px] lg:max-w-[280px] xl:max-w-[320px] mx-auto rounded-2xl overflow-hidden shadow-lg bg-white">
                            <img 
                              src={step.image} 
                              alt={`Bước ${step.id}: ${step.title}`}
                              className="w-full h-full object-contain hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Expandable Details */}
                    <div className={`overflow-hidden transition-all duration-300 ${
                      isActive ? 'max-h-96 opacity-100 mt-4' : 'max-h-0 opacity-0'
                    }`}>
                      <div className="bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl p-4 md:p-5 border border-amber-200">
                        <h4 className="font-bold text-gray-900 text-sm md:text-base mb-3 flex items-center gap-2">
                          <CheckCircle2 className="w-4 h-4 md:w-5 md:h-5 text-amber-700" />
                          Chi tiết hướng dẫn:
                        </h4>
                        <ul className="space-y-2 md:space-y-2.5">
                          {step.details.map((detail, idx) => (
                            <li key={idx} className="flex items-start gap-2 md:gap-3 text-xs md:text-sm text-gray-700 leading-relaxed">
                              <div className="w-5 h-5 md:w-6 md:h-6 bg-amber-600 text-white rounded-full flex items-center justify-center flex-shrink-0 text-xs font-bold mt-0.5">
                                {idx + 1}
                              </div>
                              <span className="flex-1">{detail}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )
          })}
        </div>

        {/* Support Section */}
        <Card className="bg-gradient-to-br from-amber-50 via-orange-50 to-amber-50 border-2 border-amber-200 shadow-lg mx-1">
          <CardContent className="p-4 md:p-6 lg:p-8 text-center">
            <div className="w-12 h-12 md:w-14 md:h-14 lg:w-16 lg:h-16 bg-gradient-to-br from-amber-600 to-orange-600 rounded-2xl flex items-center justify-center mx-auto mb-3 md:mb-4 shadow-lg">
              <MapPin className="w-6 h-6 md:w-7 md:h-7 lg:w-8 lg:h-8 text-white" />
            </div>
            <h3 className="text-lg md:text-xl lg:text-2xl font-bold text-gray-900 mb-2 md:mb-3">Cần hỗ trợ?</h3>
            <p className="text-sm md:text-base text-gray-700 mb-4 md:mb-5 leading-relaxed max-w-md mx-auto px-2">
              Ghé thăm Passport Café để được hỗ trợ trực tiếp từ đội ngũ của chúng tôi
            </p>
            <div className="inline-block bg-white/80 rounded-xl p-3 md:p-4 lg:p-5 border border-amber-200 shadow-sm max-w-full">
              <p className="font-bold text-base md:text-lg text-gray-900 mb-1">📍 Passport Café</p>
              <p className="text-sm md:text-base text-gray-600 flex items-center justify-center gap-2 flex-wrap">
                <Clock className="w-3 h-3 md:w-4 md:h-4 flex-shrink-0" />
                <span>Giờ mở cửa: 9:00 - 18:00 hàng ngày</span>
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Hashtags */}
        <div className="text-center mt-6 md:mt-8 text-xs md:text-sm font-medium text-amber-700 px-4">
          <p className="break-words">#PassportLounge #InfinityCard #PassportCafe #eSIMquatang</p>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gradient-to-r from-amber-900 to-orange-900 border-t-4 border-amber-600 mt-8 md:mt-12">
        <div className="max-w-4xl mx-auto px-3 md:px-4 py-6 md:py-8">
          <div className="text-center border-b border-amber-700 pb-4 mb-4">
            <div className="inline-block bg-amber-800 rounded-lg px-4 py-2 mb-4">
              <h3 className="text-lg md:text-xl font-bold text-amber-100 tracking-wider">
                𝐏𝐀𝐒𝐒𝐏𝐎𝐑𝐓 𝐋𝐎𝐔𝐍𝐆𝐄
              </h3>
              <p className="text-sm text-amber-200 mt-1">
                Coffee - Visa - Private Tour
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-center md:text-left">
            <div className="space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-amber-200">🏫</span>
                <p className="text-xs md:text-sm text-amber-100 leading-relaxed">
                  192 Trần Quang Khải, Quận 1 TPHCM
                </p>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-amber-200">🏫</span>
                <p className="text-xs md:text-sm text-amber-100 leading-relaxed">
                  Tầng 4, số 1 phố Đào Duy Anh, Hà Nội
                </p>
              </div>
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-amber-200">☎️</span>
                <p className="text-xs md:text-sm text-amber-100 leading-relaxed">
                  1900 636563 - Zalo: 0945 636563
                </p>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-amber-200">🌎</span>
                <p className="text-xs md:text-sm text-amber-100 leading-relaxed">
                  www.passport.cafe
                </p>
              </div>
              <div className="flex items-center justify-center md:justify-start gap-2">
                <span className="text-amber-200">📍</span>
                <p className="text-xs md:text-sm text-amber-100 leading-relaxed">
                  zalo.me/passportlounge
                </p>
              </div>
            </div>
          </div>
          
          <div className="text-center mt-4 pt-4 border-t border-amber-700">
            <p className="text-xs md:text-sm text-amber-200 font-medium">
              © 2025 Passport Lounge. Quà tặng du lịch từ đội ngũ Sale Passport Lounge.
            </p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App