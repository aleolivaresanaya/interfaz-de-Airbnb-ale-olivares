const CategoryIcon = ({ icon }: { icon: string }) => {
  const common = "h-6 w-6";
  if (icon === "beach") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}><path d="M3 17c3-2 6-2 9 0s6 2 9 0M8 15l8-10" /></svg>;
  }
  if (icon === "pool") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}><path d="M3 16c2-2 4-2 6 0s4 2 6 0 4-2 6 0M7 14V8m0 0a3 3 0 1 1 6 0v6" /></svg>;
  }
  if (icon === "house" || icon === "cabin") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}><path d="M3 11 12 4l9 7M5 10v10h14V10M9 20v-6h6v6" /></svg>;
  }
  if (icon === "lake") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}><path d="M3 18c3-2 6-2 9 0s6 2 9 0M12 5v12M7 10l5-5 5 5" /></svg>;
  }
  if (icon === "city") {
    return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}><path d="M3 21V9l6-3v15m0-12 6-3v15m0-9 6-3v12" /></svg>;
  }
  return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={common}><rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" /><rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" /></svg>;
};

export default CategoryIcon;
