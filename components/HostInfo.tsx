import type { Host } from "@/types/property";

interface HostInfoProps {
  host: Host;
  demoDetails: boolean;
}

const HostInfo = ({ host, demoDetails }: HostInfoProps) => (
  <div className="mt-6 border-t border-neutral-200 pt-6">
    <p className="text-sm text-neutral-500">Anfitrión</p>
    <p className="mt-1 font-bold">{host.name}</p>
    {demoDetails ? (
      <p className="mt-1 text-sm text-neutral-500">
        Años como anfitrión: demostrativos
      </p>
    ) : (
      <p className="mt-1 text-sm text-neutral-500">
        {host.yearsHosting} años como anfitrión
      </p>
    )}
  </div>
);

export default HostInfo;
