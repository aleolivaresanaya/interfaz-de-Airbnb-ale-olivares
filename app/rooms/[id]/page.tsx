import RoomDetailClient from "@/components/RoomDetailClient";
import { properties } from "@/app/data/properties";

export function generateStaticParams() {
  return properties.map((property) => ({ id: String(property.id) }));
}

export default async function RoomDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  return <RoomDetailClient id={id} />;
}
