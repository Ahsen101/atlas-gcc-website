import type { Metadata } from 'next';
import { canonicalMeta } from '@/content/services';
import ServicePage from '../ServicePage';

export const metadata: Metadata = canonicalMeta('/services/geophysical/');

export default function GeophysicalPage() {
  return (
    <ServicePage
      title="Geophysical Services"
      titleAr="الخدمات الجيوفيزيائية"
      subtitle="Advanced non-invasive subsurface imaging for onshore and offshore engineering applications"
      subtitleAr="تصوير متقدم وغير تدخلي لما تحت السطح للتطبيقات الهندسية البرية والبحرية"
      additionalMethods={["addl.geophysical.1", "addl.geophysical.2", "addl.geophysical.3", "addl.geophysical.4", "addl.geophysical.5", "addl.geophysical.6", "addl.geophysical.7", "addl.geophysical.8", "addl.geophysical.9"]}
      heroImage="/images/service-seismic-field.jpeg"
      secondaryImages={["/images/service-geophysical.jpeg", "/images/service-gpr.jpeg"]}
      description={[
        "Geophysics lets us look below the ground without digging. ATLAS GES runs these non-invasive investigations on land and at sea across Saudi Arabia, for engineering design as well as environmental, groundwater and mineral studies.",
        "Our geophysical surveys use advanced non-invasive techniques to map subsurface conditions, detect anomalies, and characterize geological features. From seismic refraction to ground penetrating radar, we deploy the right technology for every site condition.",
        "We provide comprehensive borehole geophysical services including suspension logging, full-wave sonic logging, and cross-hole seismic tomography for detailed subsurface characterization.",
      ]}
      descriptionAr={[
        "تتيح الجيوفيزياء معرفة ما تحت سطح الأرض دون حفر. وتنفّذ أطلس هذه التحريات غير التدخلية في البر والبحر في أنحاء المملكة العربية السعودية، لأغراض التصميم الهندسي وكذلك للدراسات البيئية ودراسات المياه الجوفية والمعادن.",
        "تستخدم مسوحاتنا الجيوفيزيائية تقنيات متقدمة وغير تدخلية لرسم خرائط الظروف تحت السطحية، والكشف عن الشذوذات، وتوصيف المعالم الجيولوجية. ومن الانكسار الزلزالي إلى رادار اختراق الأرض، ننشر التقنية المناسبة لكل ظرف من ظروف الموقع.",
        "نقدم خدمات جيوفيزيائية شاملة للآبار تشمل التسجيل بالتعليق، والتسجيل الصوتي الكامل الموجة، والتصوير المقطعي الزلزالي بين الآبار للحصول على توصيف تفصيلي لما تحت السطح.",
      ]}
      capabilities={[
        {
          heading: "Geophysical Investigations",
          headingAr: "التحقيقات الجيوفيزيائية",
          items: [
            "Seismic Refraction & Reflection",
            "Seismic Surface Waves (MASW/SASW)",
            "Electrical Resistivity Tomography (ERT)",
            "Vertical Electrical Sounding",
            "Ground Penetrating Radar (GPR)",
            "Vibration Monitoring",
          ],
          itemsAr: [
            "الانكسار والانعكاس الزلزالي",
            "الموجات السطحية الزلزالية (MASW/SASW)",
            "التصوير المقطعي للمقاومية الكهربائية (ERT)",
            "السبر الكهربائي الرأسي",
            "رادار اختراق الأرض (GPR)",
            "مراقبة الاهتزازات",
          ],
        },
        {
          heading: "Marine Geophysical Surveys",
          headingAr: "المسوحات الجيوفيزيائية البحرية",
          items: [
            "Sub-bottom Profiling",
            "Marine ERT Survey",
            "Side Scan Sonar Survey",
            "Marine Magnetometer Survey",
            "Marine Resistivity Imaging",
            "Bathymetric Survey (Single/Multi-beam)",
          ],
          itemsAr: [
            "التصوير المقطعي لقاع البحر",
            "مسح المقاومية الكهربائية البحري (ERT)",
            "مسح السونار الجانبي",
            "مسح المغناطيسية البحري",
            "التصوير المقاومي البحري",
            "المسح الباثيمتري (أحادي/متعدد الحزمة)",
          ],
        },
        {
          heading: "Borehole Geophysics",
          headingAr: "جيوفيزياء الآبار",
          items: [
            "PS Suspension Logging",
            "Full-Wave Sonic Logging",
            "Standard Down Hole Seismic",
            "Standard Cross Hole Seismic",
            "Cross Hole Seismic Tomography",
            "Seismic Cone Penetration Test (SCPT)",
          ],
          itemsAr: [
            "التسجيل بالتعليق (PS)",
            "التسجيل الصوتي الكامل الموجة",
            "المسح الزلزالي القياسي داخل البئر",
            "المسح الزلزالي القياسي بين الآبار",
            "التصوير المقطعي الزلزالي بين الآبار",
            "اختبار الاختراق المخروطي الزلزالي (SCPT)",
          ],
        },
      ]}
    />
  );
}
