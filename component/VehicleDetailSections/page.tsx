import React, { useEffect, useState } from "react";
import HeroSection from "./HeroSection/page";
import SpecificationSection from "./SpecificationSection/page";
import FeaturesSection from "./FeaturesSection/page";
import BatteryInfo from "./BatteryInfoSection/page";
import TestDriveCTA from "./TestDriveCTA/page";
import TopUpVehicle from "./TopUpVehicle/page";
import { Vehicle } from "../lib/vehicleData";

interface VehicleDetailSectionsProps {
  vehicle: Vehicle;
}

const VehicleDetailSections: React.FC<VehicleDetailSectionsProps> = ({ vehicle }) => {
  if (!vehicle) return <div>Vehicle not found</div>;

  return (
    <div>
      <HeroSection vehicle={vehicle} />
      <SpecificationSection
        specificationImages={vehicle?.specificationImages ?? []}
      />
      <FeaturesSection vehicle={vehicle} />
      <TopUpVehicle />
      <BatteryInfo />
      <TestDriveCTA />
    </div>
  );
};

export default VehicleDetailSections;
