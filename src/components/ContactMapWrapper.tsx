"use client";

import dynamic from "next/dynamic";
import { LatLngLiteral } from "leaflet";

const ContactMap = dynamic(() => import("./ContactMap"), {
  ssr: false, // only load on the client
});

interface ContactMapWrapperProps {
  center: LatLngLiteral; // required
  location?: LatLngLiteral & { id?: string }; // optional
}

export default function ContactMapWrapper({
  center,
  location,
}: ContactMapWrapperProps) {
  return <ContactMap center={center} location={location} />;
}
