import { vehicles } from '@/component/lib/vehicleData';
import VehicleDetailSections from '@/component/VehicleDetailSections/page';
import React from 'react';

const VehicleDetailPage = async ({ params }: { params: Promise<{ slug: string }> }) => {
  const { slug } = await params;
  const vehicle = vehicles.find((v) => v.slug === slug);

  if (!vehicle) {
    return <div>Vehicle not found</div>;
  }

  return (
    <div>
      <VehicleDetailSections vehicle={vehicle} />
    </div>
  );
};

export default VehicleDetailPage;
