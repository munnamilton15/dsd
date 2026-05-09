'use client';
import dynamic from 'next/dynamic';
import { Skeleton } from '@/components/ui/skeleton';

const LeafletMap = dynamic(() => import('@/components/LeafletMap'), { ssr: false, loading: () => <Skeleton className="h-80 w-full" /> });
export default function MapView(props) { return <LeafletMap {...props} />; }
