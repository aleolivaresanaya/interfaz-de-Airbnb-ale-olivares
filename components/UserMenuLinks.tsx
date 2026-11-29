import Link from "next/link";

interface UserMenuLinksProps {
  favoriteCount: number;
  onNavigate: () => void;
}

const UserMenuLinks = ({ favoriteCount, onNavigate }: UserMenuLinksProps) => (
  <>
    <Link role="menuitem" href="/login" onClick={onNavigate} className="block px-4 py-2.5 text-left text-sm font-semibold hover:bg-neutral-50">
      Iniciar sesión
    </Link>
    <Link role="menuitem" href="/registro" onClick={onNavigate} className="block px-4 py-2.5 text-left text-sm hover:bg-neutral-50">
      Registrarse
    </Link>
    <Link role="menuitem" href="/favoritos" onClick={onNavigate} className="block px-4 py-2.5 text-left text-sm font-semibold hover:bg-neutral-50">
      Mis favoritos{favoriteCount > 0 ? ` (${favoriteCount})` : ""}
    </Link>
    <div className="my-2 border-t border-neutral-200" />
    <Link role="menuitem" href="/centro-ayuda" onClick={onNavigate} className="block px-4 py-2.5 text-left text-sm hover:bg-neutral-50">
      Centro de ayuda
    </Link>
  </>
);

export default UserMenuLinks;
