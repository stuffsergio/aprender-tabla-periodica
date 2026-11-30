import { NavLink } from "react-router";
import { useTranslation } from "react-i18next";
import { GearIcon, LearnIcon, TableIcon } from "./Icons";

const ITEMS = [
  { to: "/", key: "nav.learn", Icon: LearnIcon },
  { to: "/table", key: "nav.table", Icon: TableIcon },
  { to: "/settings", key: "nav.settings", Icon: GearIcon },
];

export function BottomNav() {
  const { t } = useTranslation();
  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 border-t-2 border-line bg-surface/95 backdrop-blur">
      <ul className="mx-auto flex max-w-md justify-around px-2 py-1.5">
        {ITEMS.map(({ to, key, Icon }) => (
          <li key={to}>
            <NavLink
              to={to}
              end
              className={({ isActive }) =>
                `flex flex-col items-center gap-0.5 rounded-xl px-5 py-1.5 text-xs font-extrabold ${
                  isActive ? "bg-sky-50 text-sky-600" : "text-muted"
                }`
              }
            >
              <Icon />
              {t(key)}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
