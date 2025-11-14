import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Globe } from 'lucide-react';

export default function ZhuoChangLanding() {
  const [lang, setLang] = useState('zh');
  const toggleLang = () => setLang(lang === 'zh' ? 'en' : 'zh');

  const t = {
    zh: {
      title: 'CVD 鑽石：為下一代 AI 運算提供終極熱管理解決方案',
      subtitle: '卓昌半導體：專注於高性能人工鑽石客製化生產，確保您的核心晶片在極限下穩定運行。',
      coreTitle: '冷靜，源於極致導熱',
      coreText: '在高階 AI 晶片持續挑戰功率密度極限的時代，熱量是性能與可靠性的最大敵人。卓昌半導體掌握了能讓高階晶片冷靜運作的碳元素結構——CVD 鑽石。',
      highlights: [
        { title: '導熱之王', text: '鑽石無與倫比的超高導熱表現 (>2200 W/m·K)，是您熱管理系統的夢幻搭配。' },
        { title: '熱膨脹匹配', text: '精準控制熱膨脹係數 (CTE)，完美貼合半導體晶片，消除界面應力與性能衰減。' }
      ],
      advantageTitle: '卓昌優勢：客製化與技術壁壘',
      advantages: [
        {
          title: 'A. 專利技術與製造領導力',
          text: '利用專利製程技術確保每一片鑽石基板皆具業界領先的純度、結構一致性與電學性能。'
        },
        {
          title: 'B. 彈性供應：小量多樣化客製',
          text: '提供完全客製化製造服務，支援小量、多樣化訂單，完美配合研發與特定應用需求。'
        }
      ],
      appsTitle: '應用領域 (Applications)',
      apps: [
        'AI 運算集群：GPU/CPU 高效能 Die 級散熱',
        '高頻通訊：5G/6G 毫米波 RF 模組',
        '功率電子：EV 電動車與新能源逆變器',
        '尖端科技：高能雷射、航太電子元件'
      ],
      contactTitle: '聯繫洽談 (Contact & Inquiry)',
      contactText: '準備好將您的產品性能推向極限了嗎？邀請您的技術採購與研發團隊與我們聯繫，我們將提供專業的技術評估與客製化報價。',
      footer: '© 2025 卓昌半導體股份有限公司 Diamond X Inc. All rights reserved.'
    },
    en: {
      title: 'CVD Diamond: The Ultimate Thermal Solution for Next-Generation AI Computing',
      subtitle: 'Diamond X Semiconductor: Specializing in custom high-performance synthetic diamond manufacturing to ensure stability under extreme workloads.',
      coreTitle: 'Cool Performance, Born from Extreme Thermal Conductivity',
      coreText: 'In an era where AI chips continuously push the limits of power density, heat is the greatest enemy of performance and reliability. Zhuo Chang Semiconductor masters the carbon structure that enables calm, efficient computing — CVD Diamond.',
      highlights: [
        { title: 'King of Thermal Conductivity', text: 'With unmatched thermal performance (>2200 W/m·K), diamond is the dream partner for your thermal system.' },
        { title: 'Thermal Expansion Match', text: 'Precisely engineered CTE ensures perfect bonding with semiconductor dies, minimizing interfacial stress and degradation.' }
      ],
      advantageTitle: 'Diamond X Advantages: Customization & Technical Leadership',
      advantages: [
        {
          title: 'A. Patented Technology and Manufacturing Leadership',
          text: 'Using proprietary LADDIS and advanced MP-CVD processes, we ensure industry-leading purity, uniformity, and electrical performance in every diamond wafer.'
        },
        {
          title: 'B. Flexible Supply for Custom Orders',
          text: 'Offering fully customized production and small-batch manufacturing, accelerating your R&D and application-specific innovation.'
        }
      ],
      appsTitle: 'Applications',
      apps: [
        'AI Compute Clusters: GPU/CPU die-level cooling',
        'High-Frequency Communication: 5G/6G mmWave RF Modules',
        'Power Electronics: EV and renewable energy inverters',
        'Frontier Technologies: High-power lasers and aerospace electronics'
      ],
      contactTitle: 'Contact & Inquiry',
      contactText: 'Ready to push your product performance to the limit? Contact our technical and R&D team for professional evaluation and a custom quotation.',
      footer: '© 2025 Diamond X Inc. All rights reserved.'
    }
  };

  const data = t[lang];

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      {/* Language Toggle */}
      <div className="flex justify-end p-4">
        <Button onClick={toggleLang} className="bg-blue-600 text-white">
          <Globe className="mr-2 h-4 w-4" /> {lang === 'zh' ? 'ENGLISH' : '中文'}
        </Button>
      </div>

      {/* Hero Section */}
      <div className="text-center bg-gradient-to-r from-blue-800 to-blue-600 text-white py-24 px-6">
        <h1 className="text-3xl md:text-5xl font-bold mb-4">{data.title}</h1>
        <p className="text-lg max-w-3xl mx-auto">{data.subtitle}</p>
      </div>

      {/* Core Value */}
      <section className="max-w-5xl mx-auto py-16 px-6">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">{data.coreTitle}</h2>
        <p className="text-slate-700 mb-8">{data.coreText}</p>
        <div className="grid md:grid-cols-2 gap-6">
          {data.highlights.map((item, i) => (
            <Card key={i} className="shadow-md">
              <CardContent className="p-6">
                <h3 className="text-blue-700 font-semibold text-lg mb-2">{item.title}</h3>
                <p>{item.text}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Advantages */}
      <section className="bg-white py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-semibold text-blue-700 mb-8">{data.advantageTitle}</h2>
          {data.advantages.map((item, i) => (
            <div key={i} className="mb-6">
              <h3 className="text-xl font-semibold text-blue-700 mb-2">{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Applications */}
      <section className="bg-blue-50 py-16 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-semibold text-blue-700 mb-6">{data.appsTitle}</h2>
          <ul className="grid md:grid-cols-2 gap-3 list-disc list-inside">
            {data.apps.map((app, i) => (
              <li key={i}>{app}</li>
            ))}
          </ul>
        </div>
      </section>

      {/* Contact */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-2xl font-semibold text-blue-700 mb-4">{data.contactTitle}</h2>
        <p className="max-w-2xl mx-auto mb-6">{data.contactText}</p>
        <Button className="bg-blue-700 text-white text-lg px-8 py-4 rounded-full">{lang === 'zh' ? '聯繫我們' : 'Contact Us'}</Button>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center py-6">
        <p>{data.footer}</p>
      </footer>
    </div>
  );
}

