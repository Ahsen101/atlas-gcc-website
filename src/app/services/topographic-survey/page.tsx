import type { Metadata } from 'next';
import { canonicalMeta } from '@/content/services';
import TopoSurveyView from './TopoSurveyView';

export const metadata: Metadata = {
  title: 'Topographic Survey | Atlas GES (Global Expert Services)',
  description: 'Conventional, GNSS, drone/UAV photogrammetry, LiDAR and 3D laser scanning topographic surveys in Saudi Arabia: scope, equipment, software and deliverables.',
  ...canonicalMeta('/services/topographic-survey/'),
};

export default function TopographicSurveyPage() {
  return <TopoSurveyView />;
}
