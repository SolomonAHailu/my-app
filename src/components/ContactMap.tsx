"use client";

import { MapContainer, TileLayer, Marker } from "react-leaflet";
import { LatLngLiteral } from "leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";

// Fix Leaflet's default icon paths
L.Icon.Default.prototype.options.iconRetinaUrl = "/leaflet/marker-icon-2x.png";
L.Icon.Default.prototype.options.iconUrl = "/leaflet/marker-icon.png";
L.Icon.Default.prototype.options.shadowUrl = "/leaflet/marker-shadow.png";

type MapLocation = LatLngLiteral & { id?: string };
type MapProps = {
  center: LatLngLiteral;
  location?: MapLocation;
};

export default function ContactMap({ center, location }: MapProps) {
  return (
    <div className="flex-1 h-[400px] md:h-[500px] rounded-xl overflow-hidden shadow-md border border-[#D9D9D9]">
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={false}
        className="h-full w-full"
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        />
        {location && <Marker position={location} />}
      </MapContainer>
    </div>
  );
}
