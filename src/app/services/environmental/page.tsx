import type { Metadata } from 'next';
import { canonicalMeta } from '@/content/services';
import ServicePage from '../ServicePage';

export const metadata: Metadata = canonicalMeta('/services/environmental/');

export default function EnvironmentalPage() {
  return (
    <ServicePage
      title="Environmental Consultancy"
      titleAr="الاستشارات البيئية"
      subtitle="Environmental consultancy providing comprehensive assessment and remediation services"
      subtitleAr="استشارات بيئية تقدم خدمات شاملة للتقييم والمعالجة"
      additionalMethods={["addl.environmental.1", "addl.environmental.2"]}
      heroImage="/images/details/environmental/environmental-baseline-studies-ebs.jpg"
      secondaryImages={["/images/details/environmental/environmental-site-assessment-esa.jpg"]}
      description={[
        "We provide a full spectrum of environmental services including impact assessments, baseline studies, risk assessments, emergency response planning, site assessments, auditing and permitting — ensuring regulatory compliance and environmental stewardship.",
        "Our remediation expertise covers groundwater characterization, contaminant assessment, underground and above-ground storage tank investigation, and comprehensive remedial design and feasibility studies.",
      ]}
      descriptionAr={[
        "نقدم مجموعة كاملة من الخدمات البيئية تشمل تقييمات الأثر، والدراسات المرجعية، وتقييمات المخاطر، والتخطيط للاستجابة للطوارئ، وتقييمات المواقع، والتدقيق والتراخيص — بما يضمن الامتثال التنظيمي والمسؤولية البيئية.",
        "تغطي خبرتنا في المعالجة توصيف المياه الجوفية، وتقييم الملوثات، والتحقيق في خزانات التخزين تحت الأرض وفوقها، والتصميم العلاجي الشامل ودراسات الجدوى.",
      ]}
      capabilities={[
        {
          heading: "Assessment Services",
          headingAr: "خدمات التقييم",
          items: [
            "Environmental & Social Impact Assessment (ESIA)",
            "Environmental Baseline Studies (EBS)",
            "Environmental Risk Assessment (ERA)",
            "Environmental Site Assessment (ESA)",
            "Environmental Auditing & Permitting",
            "Environmental Emergency Response Planning",
          ],
          itemsAr: [
            "تقييم الأثر البيئي والاجتماعي (ESIA)",
            "الدراسات البيئية المرجعية (EBS)",
            "تقييم المخاطر البيئية (ERA)",
            "التقييم البيئي للموقع (ESA)",
            "التدقيق البيئي والتراخيص",
            "التخطيط للاستجابة للطوارئ البيئية",
          ],
        },
        {
          heading: "Monitoring & Analysis",
          headingAr: "المراقبة والتحليل",
          items: [
            "Air Pollution Assessment",
            "Water & Wastewater Services",
            "Groundwater Characterization & Monitoring",
            "Contaminant Assessment Studies",
            "Noise & Emission Modelling",
            "Environmental & Social Management Planning",
          ],
          itemsAr: [
            "تقييم تلوث الهواء",
            "خدمات المياه ومياه الصرف",
            "توصيف ومراقبة المياه الجوفية",
            "دراسات تقييم الملوثات",
            "نمذجة الضوضاء والانبعاثات",
            "التخطيط للإدارة البيئية والاجتماعية",
          ],
        },
        {
          heading: "Remediation",
          headingAr: "المعالجة",
          items: [
            "Groundwater Remediation",
            "UST & AST Investigation & Closure",
            "Remedial Design & Feasibility Studies",
            "Remediation Products & Solutions",
            "Municipal Waste Management",
            "Control of Oil Sludge",
          ],
          itemsAr: [
            "معالجة المياه الجوفية",
            "التحقيق في خزانات التخزين تحت الأرض وفوقها وإغلاقها",
            "التصميم العلاجي ودراسات الجدوى",
            "منتجات وحلول المعالجة",
            "إدارة النفايات البلدية",
            "التحكم في حمأة النفط",
          ],
        },
      ]}
    />
  );
}
